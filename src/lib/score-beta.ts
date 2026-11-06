import { BETA } from "../data/questions";
import { PHILOSOPHERS, type Philosopher } from "../data/philosophers";
import posicoes from "../data/beta-posicoes.json";
import { UNCLEAR, PRIOR_DIMS, PRIOR_MATCH } from "./score";

// Conta do beta do teste curto: mesma base de score.ts (média por frente e ajuste pela cobertura),
// com duas mudanças:
// 1. Suspensão: quem responde "não sei" em um tema, sem outra resposta nele, fica no meio (0);
//    o mesmo vale para o filósofo que suspende ou recusa o tema. Assim, "não sei" contra
//    quem tem posição conta como distância 50, e não some da conta.
// 2. Mínimo para disputar o primeiro lugar: 8 dos 27 temas em comum.
// "Não entendi a pergunta" continua fora da conta: é sobre a pergunta, não sobre o tema.
export const BETA_MIN_THEMES = 8;

interface Stance {
  v?: number;
  s?: "suspensao" | "recusa";
  tipo: string;
  c: string;
  fonte: { titulo: string; local: string; url: string };
  porque: string;
}
const POS = posicoes as Record<string, Record<string, Stance>>;

// Tema → frente, e as duas teses de cada tema (para mostrar a do lado do filósofo)
const BRANCH: Record<string, string> = {};
const THESIS: Record<string, { p100: string; p0: string; name: string }> = {};
for (const q of BETA.questions) {
  BRANCH[q.dim] = q.branchName;
  THESIS[q.dim] ??= { p100: "", p0: "", name: q.themeName };
  THESIS[q.dim][q.dir === 1 ? "p100" : "p0"] = q.text;
}
const THEMES = Object.keys(BRANCH);

// -1..+1 por tema; 0 também quando a pessoa só disse "não sei"; null = não respondeu
export type BetaProfile = Record<string, number | null>;

export function betaProfile(answers: number[]): BetaProfile {
  const acc: Record<string, { total: number; count: number; dunno: number }> = {};
  for (const t of THEMES) acc[t] = { total: 0, count: 0, dunno: 0 };
  BETA.questions.forEach((q, i) => {
    const v = answers[i];
    if (v === UNCLEAR || v == null) return;
    if (v === 0) acc[q.dim].dunno++;
    else {
      acc[q.dim].total += ((v - 3) / 2) * q.dir;
      acc[q.dim].count++;
    }
  });
  return Object.fromEntries(
    THEMES.map((t) => [t, acc[t].count ? acc[t].total / acc[t].count : acc[t].dunno ? 0 : null]),
  );
}

const stanceValue = (s: Stance) => (typeof s.v === "number" ? s.v / 50 - 1 : 0);

export interface Reason {
  theme: string;
  thesis: string;
  stance: Stance;
}

export interface BetaMatch {
  philosopher: Philosopher;
  match: number;
  compared: number;
  eligible: boolean;
  // Onde vocês combinam: posição firme dele, perto da sua
  agree: Reason[];
  // Onde vocês mais se afastam
  disagree: Reason[];
}

function compareOne(profile: BetaProfile, id: string): Omit<BetaMatch, "philosopher"> {
  const mine = POS[id] ?? {};
  const compared = THEMES.filter((t) => profile[t] !== null && mine[t]);
  const perBranch = new Map<string, number>();
  for (const t of compared) perBranch.set(BRANCH[t], (perBranch.get(BRANCH[t]) ?? 0) + 1);
  let dist = 0;
  const gaps: { t: string; gap: number }[] = [];
  for (const t of compared) {
    const gap = Math.abs(profile[t]! - stanceValue(mine[t])) / 2;
    gaps.push({ t, gap });
    dist += gap / perBranch.get(BRANCH[t])!;
  }
  const raw = perBranch.size ? 100 * (1 - dist / perBranch.size) : 0;
  const n = compared.length;
  const match = n ? (n * raw + PRIOR_DIMS * PRIOR_MATCH) / (n + PRIOR_DIMS) : 0;
  const reason = ({ t }: { t: string }): Reason => ({
    theme: THESIS[t].name,
    thesis: mine[t].v! >= 50 ? THESIS[t].p100 : THESIS[t].p0,
    stance: mine[t],
  });
  const firm = gaps.filter(({ t }) => typeof mine[t].v === "number");
  const conf = (t: string) => ({ alta: 0, media: 1, baixa: 2 })[mine[t].c as "alta"] ?? 3;
  const agree = firm.filter((g) => g.gap <= 0.25).sort((a, b) => a.gap - b.gap || conf(a.t) - conf(b.t)).slice(0, 3).map(reason);
  const disagree = firm.filter((g) => g.gap >= 0.75).sort((a, b) => b.gap - a.gap || conf(a.t) - conf(b.t)).slice(0, 2).map(reason);
  return { match, compared: n, eligible: n >= BETA_MIN_THEMES, agree, disagree };
}

export function rankBeta(profile: BetaProfile): BetaMatch[] {
  return PHILOSOPHERS.filter((p) => POS[p.id])
    .map((philosopher) => ({ philosopher, ...compareOne(profile, philosopher.id) }))
    .sort((x, y) => Number(y.eligible) - Number(x.eligible) || y.match - x.match || y.compared - x.compared);
}
