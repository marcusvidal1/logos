import { BETA, CASES_FROM } from "../data/questions";
import { PHILOSOPHERS, type Philosopher } from "../data/philosophers";
import posicoes from "../data/beta-posicoes.json";
import teses from "../data/beta-teses.json";
import { UNCLEAR, PRIOR_DIMS, PRIOR_MATCH } from "./score";

// Conta do beta do teste curto: mesma base de score.ts (média por frente e ajuste pela cobertura),
// com duas mudanças:
// 1. Suspensão: "não sei" conta como uma resposta do meio (0), somada às outras do tema;
//    o filósofo que suspende ou recusa o tema também fica no meio. Assim, "não sei" contra
//    quem tem posição conta como distância 50, e não some da conta.
// 2. Quem disputa o primeiro lugar: filósofos com posição documentada em pelo menos 12 dos 27 temas
//    (decisão do autor, 06/11/2026, depois da simulação com pessoas comuns: com a linha em 8, perfis
//    curtos ganhavam por não perder ponto nos temas em que não têm posição) e 8 temas em comum com a
//    pessoa. Quem tem menos de 12 aparece à parte, como "também pensaria como você".
// 3. Quando a tese e o caso do mesmo tema apontam para lados opostos, a pessoa revisa antes do
//    resultado (página do beta) e só a escolha dela entra na conta (applyReview).
// "Pular" (UNCLEAR) fica fora da conta: a pessoa preferiu não responder aquela pergunta.
export const BETA_MIN_THEMES = 8;
export const BETA_MIN_DOCUMENTED = 12;

interface Stance {
  v?: number;
  s?: "suspensao" | "recusa";
  tipo: string;
  c: string;
  central?: boolean;
  fonte: { titulo: string; local: string; url: string };
  porque: string;
}
const POS = posicoes as Record<string, Record<string, Stance>>;
// Temas com posição (sem contar suspensão e recusa) de cada filósofo
export const documentedCount = (id: string) => Object.values(POS[id] ?? {}).filter((x) => typeof x.v === "number").length;

// Tema → frente, e as duas teses de cada tema (para mostrar a do lado do filósofo)
const BRANCH: Record<string, string> = {};
for (const q of BETA.questions) BRANCH[q.dim] = q.branchName;
export interface ThemeInfo {
  p100: string;
  p0: string;
  name: string;
  entry: string;
  branch: string;
  branchId: string;
}
export const THESIS = teses as Record<string, ThemeInfo>;
export const THEMES = Object.keys(BRANCH);
// Os temas na ordem das frentes (R01 a R08), para o perfil e a rosa
export const THEMES_BY_BRANCH = [...new Set(THEMES.map((t) => THESIS[t].branchId))].sort().map((id) => {
  const themes = THEMES.filter((t) => THESIS[t].branchId === id).sort();
  return { branch: THESIS[themes[0]].branch, themes };
});

// -1..+1 por tema; 0 também quando a pessoa só disse "não sei"; null = não respondeu
export type BetaProfile = Record<string, number | null>;

// A escala, como as pessoas a usam (decisão do autor, 06/11/2026): "concordo" e "discordo" já são
// uma opinião quase completa (3/4 do caminho); "totalmente" é raro e diz que o tema importa para a
// pessoa, então leva até a ponta e dá peso 1,5 ao tema na comparação. Simulação com pessoas que
// quase só usam concordo/discordo: acerto 89% (concordo = metade do caminho) → 95%.
const SCALE: Record<number, number> = { 1: -1, 2: -0.75, 3: 0, 4: 0.75, 5: 1 };
export const STRONG_WEIGHT = 1.5;
const WEIGHTS = new WeakMap<BetaProfile, Record<string, number>>();
export const themeWeight = (profile: BetaProfile, theme: string) => WEIGHTS.get(profile)?.[theme] ?? 1;

export function betaProfile(answers: number[]): BetaProfile {
  const acc: Record<string, { total: number; count: number; strong: boolean }> = {};
  for (const t of THEMES) acc[t] = { total: 0, count: 0, strong: false };
  BETA.questions.forEach((q, i) => {
    const v = answers[i];
    if (v === UNCLEAR || v == null || v < 0) return;
    // "Não sei" (0) entra como meio, igual a "depende"
    acc[q.dim].total += v === 0 ? 0 : (SCALE[v] ?? 0) * q.dir;
    acc[q.dim].count++;
    if (v === 1 || v === 5) acc[q.dim].strong = true;
  });
  const profile: BetaProfile = Object.fromEntries(THEMES.map((t) => [t, acc[t].count ? acc[t].total / acc[t].count : null]));
  WEIGHTS.set(profile, Object.fromEntries(THEMES.map((t) => [t, acc[t].strong ? STRONG_WEIGHT : 1])));
  return profile;
}

// Escolha da revisão por tema: "t" = a ideia geral, "c" = o caso, "m" = fico no meio
export type Review = Record<string, "t" | "c" | "m">;

export function encodeReview(r: Review): string {
  return Object.entries(r).map(([t, v]) => `${t}${v}`).join(".");
}

export function decodeReview(s: string | null): Review | null {
  if (s == null) return null;
  const out: Review = {};
  for (const part of s.split(".").filter(Boolean)) {
    const m = /^(E\d\d)([tcm])$/.exec(part);
    if (m && THEMES.includes(m[1])) out[m[1]] = m[2] as "t" | "c" | "m";
  }
  return out;
}

// Respostas usadas na conta depois da revisão: a resposta não escolhida sai da conta
export function applyReview(answers: number[], review: Review): number[] {
  const out = [...answers];
  BETA.questions.forEach((q, i) => {
    const r = review[q.dim];
    if (!r) return;
    if (r === "m") out[i] = 3;
    else if ((r === "t") === Boolean(q.scene)) out[i] = UNCLEAR;
  });
  return out;
}

// Teoria e prática: temas em que a resposta à tese e a resposta ao caso apontam para lados opostos
export interface Contradiction {
  id: string;
  theme: string;
  thesis: { text: string; agreed: boolean };
  case: { text: string; agreed: boolean };
}

export function contradictions(answers: number[]): Contradiction[] {
  const out: Contradiction[] = [];
  for (const t of THEMES) {
    const idx = BETA.questions.map((q, i) => (q.dim === t ? i : -1)).filter((i) => i >= 0);
    const ti = idx.find((i) => !BETA.questions[i].scene);
    const ci = idx.find((i) => BETA.questions[i].scene);
    if (ti == null || ci == null) continue;
    const [vt, vc] = [answers[ti], answers[ci]];
    // Só respostas com lado: concordo ou discordo (com ou sem "totalmente")
    if (![1, 2, 4, 5].includes(vt) || ![1, 2, 4, 5].includes(vc)) continue;
    const side = (v: number, dir: number) => Math.sign(v - 3) * dir;
    if (side(vt, BETA.questions[ti].dir) === side(vc, BETA.questions[ci].dir)) continue;
    out.push({
      id: t,
      theme: THESIS[t].name,
      thesis: { text: BETA.questions[ti].text, agreed: vt > 3 },
      case: { text: BETA.questions[ci].text, agreed: vc > 3 },
    });
  }
  return out;
}

const stanceValue = (s: Stance) => (typeof s.v === "number" ? s.v / 50 - 1 : 0);
export type { Stance };

// Posição de um filósofo num tema, de -1 a +1 (suspensão = 0); null = sem posição documentada
export function positionOf(id: string, theme: string): number | null {
  const s = POS[id]?.[theme];
  return s ? stanceValue(s) : null;
}
export const stanceOf = (id: string, theme: string): Stance | undefined => POS[id]?.[theme];

export interface ThemeGap {
  theme: string;
  you: number;
  them: number;
  gap: number;
  stance: Stance;
}

// Temas comparados com um filósofo, do mais parecido ao mais diferente
export function themeGaps(profile: BetaProfile, id: string): ThemeGap[] {
  return THEMES.filter((t) => profile[t] !== null && POS[id]?.[t])
    .map((t) => {
      const them = stanceValue(POS[id][t]);
      return { theme: t, you: profile[t]!, them, gap: Math.abs(profile[t]! - them), stance: POS[id][t] };
    })
    .sort((a, b) => a.gap - b.gap);
}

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
  // Tem posição em poucos temas: não disputa o primeiro lugar
  short: boolean;
  // Onde vocês combinam: posição firme dele, perto da sua
  agree: Reason[];
  // Onde vocês mais se afastam
  disagree: Reason[];
  // Contagem mostrada no resultado, só nos temas com posição firme dele: do mesmo lado que você
  // (distância de no máximo 1/4 da régua) e do lado oposto (mais de metade da régua)
  same: number;
  opposed: number;
  firm: number;
}

function compareOne(profile: BetaProfile, id: string): Omit<BetaMatch, "philosopher"> {
  const mine = POS[id] ?? {};
  const compared = THEMES.filter((t) => profile[t] !== null && mine[t]);
  // Dentro de cada frente, o tema em que a pessoa respondeu "totalmente" pesa mais
  const perBranch = new Map<string, number>();
  for (const t of compared) perBranch.set(BRANCH[t], (perBranch.get(BRANCH[t]) ?? 0) + themeWeight(profile, t));
  let dist = 0;
  const gaps: { t: string; gap: number }[] = [];
  for (const t of compared) {
    const gap = Math.abs(profile[t]! - stanceValue(mine[t])) / 2;
    gaps.push({ t, gap });
    dist += (themeWeight(profile, t) * gap) / perBranch.get(BRANCH[t])!;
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
  const short = documentedCount(id) < BETA_MIN_DOCUMENTED;
  const same = firm.filter((g) => g.gap <= 0.25).length;
  const opposed = firm.filter((g) => g.gap > 0.5).length;
  return { match, compared: n, eligible: n >= BETA_MIN_THEMES && !short, short, agree, disagree, same, opposed, firm: firm.length };
}

// Calibração: filósofos com poucos temas documentados variam mais de pessoa para pessoa e, só por
// isso, saem em primeiro mais vezes. Para cada filósofo, a conta sorteia respostas ao acaso
// (sempre as mesmas, com semente fixa) e guarda as afinidades que elas dão. A ordem do resultado
// vem de quanto a sua afinidade fica acima da média dessas respostas, em desvios (z); o número
// mostrado é a fração dessas respostas que fica abaixo da sua. Simulação (codigo/, 06/11/2026):
// ao acaso, Beauvoir caía de 12% para menos de 10% dos primeiros lugares; acerto 97% → 99%.
// Recalcula sozinha quando as posições da pesquisa mudam.
const CAL_RUNS = 1500;
type Calibration = Record<string, { mean: number; sd: number; sorted: number[] }>;
// Uma régua para cada modo: no de 27 (só casos), as respostas ao acaso também são só nos casos
const CAL: Partial<Record<"full" | "cases", Calibration>> = {};

function rng(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function calibration(cases: boolean) {
  const key = cases ? "cases" : "full";
  if (CAL[key]) return CAL[key]!;
  const rand = rng(20261106);
  const ids = PHILOSOPHERS.filter((p) => POS[p.id]).map((p) => p.id);
  const runs: Record<string, number[]> = Object.fromEntries(ids.map((id) => [id, []]));
  for (let i = 0; i < CAL_RUNS; i++) {
    const answers = BETA.questions.map((_, j) => (cases && j < CASES_FROM ? UNCLEAR : 1 + Math.floor(rand() * 5)));
    const profile = betaProfile(answers);
    for (const id of ids) runs[id].push(compareOne(profile, id).match);
  }
  CAL[key] = Object.fromEntries(
    ids.map((id) => {
      const xs = runs[id];
      const mean = xs.reduce((s, x) => s + x, 0) / xs.length;
      const sd = Math.sqrt(xs.reduce((s, x) => s + (x - mean) ** 2, 0) / xs.length) || 1;
      return [id, { mean, sd, sorted: [...xs].sort((a, b) => a - b) }];
    }),
  );
  return CAL[key]!;
}

export interface RankedMatch extends BetaMatch {
  // Quanto acima das respostas ao acaso, em desvios: decide a ordem
  z: number;
  // De 0 a 100: quantas em cada 100 respostas ao acaso ficam abaixo da sua
  pct: number;
}

export function rankBeta(profile: BetaProfile, cases = false): RankedMatch[] {
  const cal = calibration(cases);
  return PHILOSOPHERS.filter((p) => POS[p.id])
    .map((philosopher) => {
      const m = compareOne(profile, philosopher.id);
      const c = cal[philosopher.id];
      let below = 0;
      while (below < c.sorted.length && c.sorted[below] < m.match) below++;
      return { philosopher, ...m, z: (m.match - c.mean) / c.sd, pct: (100 * below) / c.sorted.length };
    })
    .sort((x, y) => Number(y.eligible) - Number(x.eligible) || y.z - x.z || y.compared - x.compared);
}
