import { IDEIAS } from "../data/questions";
import { PHILOSOPHERS, type Philosopher } from "../data/philosophers";
import posicoes from "../data/posicoes.json";
import teses from "../data/teses.json";

// Resposta: 1 (discordo totalmente) a 5 (concordo totalmente); 0 = não sei (conta como meio);
// UNCLEAR = pulou / não entendeu a pergunta (fica fora da conta)
export const UNCLEAR = 6;

// Versão do formato das respostas no link e na memória do navegador (v5: 20 temas / 40 perguntas, 40 filósofos)
export const VERSION = "5";
export const answerStorageKey = (mode: string) => `logos-respostas-v${VERSION}-${mode}`;
export const encodeAnswers = (answers: number[]) => `v=${VERSION}&r=${answers.map((v) => String(v || 0)).join("")}`;

// Regularização do alinhamento direcional: funciona como k=5 temas neutros na base da fração.
// Quem tem poucos temas precisa de concordância mais forte para alcançar o topo, sem banir nenhum filósofo
// e sem precisar de calibração opaca por sorteios aleatórios.
const PRIOR_K = 5;

// Mínimo de temas firmes em comum com a pessoa para entrar no ranking
export const MIN_THEMES = 5;

interface Stance {
  v?: number;
  s?: "suspensao" | "recusa";
  tipo: string;
  c: string;
  central?: boolean;
  pessoal?: boolean;
  fonte: { titulo: string; local: string; url: string };
  porque: string;
}
const POS = posicoes as Record<string, Record<string, Stance>>;

// Temas com posição firme (sem contar suspensão e recusa) de cada filósofo
export const documentedCount = (id: string) => Object.values(POS[id] ?? {}).filter((x) => typeof x.v === "number").length;
export const PHILOSOPHER_COUNT = Object.keys(POS).length;

// Tema → frente, e as duas teses de cada tema
const BRANCH: Record<string, string> = {};
for (const q of IDEIAS.questions) BRANCH[q.dim] = q.branchName;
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

// Os temas na ordem das frentes, para o perfil e a constelação
export const THEMES_BY_BRANCH = [...new Set(THEMES.map((t) => THESIS[t].branchId))].sort().map((id) => {
  const themes = THEMES.filter((t) => THESIS[t].branchId === id).sort();
  return { branch: THESIS[themes[0]].branch, themes };
});

// -1..+1 por tema; 0 também quando a pessoa só disse "não sei" ou "depende"; null = não respondeu
export type Profile = Record<string, number | null>;

// "Concordo" e "discordo" já são uma opinião quase completa (3/4 do caminho);
// "Totalmente" leva até a ponta e dá peso 1,5 ao tema na comparação.
const SCALE: Record<number, number> = { 1: -1, 2: -0.75, 3: 0, 4: 0.75, 5: 1 };
export const STRONG_WEIGHT = 1.5;
const WEIGHTS = new WeakMap<Profile, Record<string, number>>();
export const themeWeight = (profile: Profile, theme: string) => WEIGHTS.get(profile)?.[theme] ?? 1;

export function profileOf(answers: number[]): Profile {
  const acc: Record<string, { total: number; count: number; strong: boolean }> = {};
  for (const t of THEMES) acc[t] = { total: 0, count: 0, strong: false };
  IDEIAS.questions.forEach((q, i) => {
    const v = answers[i];
    if (v === UNCLEAR || v == null || v < 0) return;
    acc[q.dim].total += v === 0 ? 0 : (SCALE[v] ?? 0) * q.dir;
    acc[q.dim].count++;
    if (v === 1 || v === 5) acc[q.dim].strong = true;
  });
  const profile: Profile = Object.fromEntries(THEMES.map((t) => [t, acc[t].count ? acc[t].total / acc[t].count : null]));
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
  IDEIAS.questions.forEach((q, i) => {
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
    const idx = IDEIAS.questions.map((q, i) => (q.dim === t ? i : -1)).filter((i) => i >= 0);
    const ti = idx.find((i) => !IDEIAS.questions[i].scene);
    const ci = idx.find((i) => IDEIAS.questions[i].scene);
    if (ti == null || ci == null) continue;
    const [vt, vc] = [answers[ti], answers[ci]];
    if (![1, 2, 4, 5].includes(vt) || ![1, 2, 4, 5].includes(vc)) continue;
    const side = (v: number, dir: number) => Math.sign(v - 3) * dir;
    if (side(vt, IDEIAS.questions[ti].dir) === side(vc, IDEIAS.questions[ci].dir)) continue;
    out.push({
      id: t,
      theme: THESIS[t].name,
      thesis: { text: IDEIAS.questions[ti].text, agreed: vt > 3 },
      case: { text: IDEIAS.questions[ci].text, agreed: vc > 3 },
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
export function themeGaps(profile: Profile, id: string): ThemeGap[] {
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
  // Afinidade regularizada de 0 a 100 (50 = neutro)
  match: number;
  // Alinhamento direcional regularizado em -1..+1 (decide a ordem)
  align: number;
  compared: number;
  eligible: boolean;
  agree: Reason[];
  disagree: Reason[];
  // Ponto de ruptura: tema central do filósofo em que a pessoa discordou com firmeza
  rupture: string | null;
  same: number;
  opposed: number;
  firm: number;
}

export type Part = "full" | "ideas" | "cases";
export type RankedMatch = BetaMatch;

function compareOne(profile: Profile, id: string): Omit<BetaMatch, "philosopher"> {
  const mine = POS[id] ?? {};
  const compared = THEMES.filter((t) => profile[t] !== null && mine[t]);
  const firmThemes = compared.filter((t) => typeof mine[t].v === "number");

  // Alinhamento direcional regularizado: concordar do mesmo lado soma, discordar subtrai,
  // e ficar no meio (0) ou suspender não dá pontos de graça contra respostas aleatórias.
  let dot = 0;
  let denom = 0;
  const gaps: { t: string; gap: number }[] = [];
  for (const t of firmThemes) {
    const u = profile[t]!;
    const v = stanceValue(mine[t]);
    const w = themeWeight(profile, t);
    dot += w * u * v;
    denom += w * Math.abs(v);
    gaps.push({ t, gap: Math.abs(u - v) / 2 });
  }

  const align = denom > 0 ? dot / (denom + PRIOR_K) : 0;
  const match = Math.round(50 + 50 * align);

  const reason = ({ t }: { t: string }): Reason => ({
    theme: THESIS[t].name,
    thesis: mine[t].v! >= 50 ? THESIS[t].p100 : THESIS[t].p0,
    stance: mine[t],
  });
  const conf = (t: string) => ({ alta: 0, media: 1, baixa: 2 })[mine[t].c as "alta"] ?? 3;
  const agree = gaps.filter((g) => g.gap <= 0.25).sort((a, b) => a.gap - b.gap || conf(a.t) - conf(b.t)).slice(0, 3).map(reason);
  const disagree = gaps.filter((g) => g.gap >= 0.75).sort((a, b) => b.gap - a.gap || conf(a.t) - conf(b.t)).slice(0, 2).map(reason);

  // Ponto de ruptura: discordância firme em um tema marcado como central para o filósofo
  const ruptureGap = gaps
    .filter((g) => mine[g.t].central && g.gap >= 0.75)
    .sort((a, b) => b.gap - a.gap)[0];
  const rupture = ruptureGap ? THESIS[ruptureGap.t].name : null;

  const same = gaps.filter((g) => g.gap <= 0.25).length;
  const opposed = gaps.filter((g) => g.gap > 0.5).length;

  return {
    match,
    align,
    compared: compared.length,
    eligible: firmThemes.length >= MIN_THEMES,
    agree,
    disagree,
    rupture,
    same,
    opposed,
    firm: firmThemes.length,
  };
}

export function rank(profile: Profile, _part: Part = "full"): RankedMatch[] {
  return PHILOSOPHERS.filter((p) => POS[p.id])
    .map((philosopher) => ({ philosopher, ...compareOne(profile, philosopher.id) }))
    .sort((x, y) => Number(y.eligible) - Number(x.eligible) || y.align - x.align || y.firm - x.firm);
}
