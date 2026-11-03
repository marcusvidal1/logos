import { DIMENSIONS, DIM_BY_ID, type DimId } from "../data/axes";
import { PHILOSOPHERS, type Philosopher } from "../data/philosophers";
import { SCHOOLS_WITH_PROFILE, type SchoolWithProfile } from "../data/schools";
import { QUESTIONS, modeOfLength } from "../data/questions";

// Resposta: 1 (discordo totalmente) a 5 (concordo totalmente); 0 = não sei;
// UNCLEAR = não entendi a pergunta. As duas últimas ficam fora da conta.
export type Answers = number[];
export const UNCLEAR = 6;

// -1..+1 por afirmação ou tema; null = nenhuma resposta utilizável
export type Profile = Record<DimId, number | null>;
export type Position = Record<DimId, number | null>;

// As respostas cobrem o começo da lista de perguntas: 30 no Diálogo, 60 no Ensaio.
// Os temas que o formato não pergunta ficam null, como os sem resposta.
export function profileFromAnswers(answers: Answers): Profile {
  const sums = Object.fromEntries(DIMENSIONS.map((d) => [d.id, { total: 0, count: 0 }])) as Record<DimId, { total: number; count: number }>;
  QUESTIONS.slice(0, answers.length).forEach((q, i) => {
    const v = answers[i];
    if (!v || v === UNCLEAR) return;
    // 1..5 → -1..+1, orientado pelo sentido da pergunta
    sums[q.dim].total += ((v - 3) / 2) * q.dir;
    sums[q.dim].count += 1;
  });
  return Object.fromEntries(
    DIMENSIONS.map((d) => [d.id, sums[d.id].count ? sums[d.id].total / sums[d.id].count : null]),
  ) as Profile;
}

// Regra de comparação (explicada em docs/metodologia.md):
// só entram os temas em que a pessoa respondeu e o dossiê tem posição. Cada área do
// catálogo comparada pesa o mesmo, dividida entre os seus temas, para que uma área
// com mais perguntas não domine só pela quantidade. Os valores mínimos
// estão logo abaixo.
export const MIN_DIMS = 6;
export const MIN_AREAS = 3;
// Ajuste pela cobertura: como a nota de um produto
// com poucas avaliações, a afinidade é puxada para uma referência heurística, como se
// houvesse mais PRIOR_DIMS temas neutros na conta. Quem tem muitos temas quase não muda;
// isso reduz o efeito da cobertura pequena, sem eliminá-lo.
export const PRIOR_DIMS = 3;
// Modelo idealizado: distância média entre dois pontos uniformes contínuos em
// -1..+1 é 2/3. Não é a média garantida das respostas discretas contra este catálogo.
export const PRIOR_MATCH = 100 * (2 / 3);
// Empate só quando a afinidade mostrada (arredondada) é a mesma
const shown = (m: Match<Philosopher>) => Math.round(m.match);

export interface Comparison {
  match: number; // 0–100, sem arredondar, já com o ajuste pela cobertura
  raw: number; // só a distância nos temas comparados, sem o ajuste
  compared: DimId[];
  areas: number;
  eligible: boolean;
}

export function compare(profile: Profile, position: Position): Comparison {
  const compared = DIMENSIONS.map((d) => d.id).filter((id) => profile[id] !== null && position[id] !== null);
  const perArea = new Map<string, number>();
  for (const id of compared) perArea.set(DIM_BY_ID[id].area, (perArea.get(DIM_BY_ID[id].area) ?? 0) + 1);
  let dist = 0;
  for (const id of compared) dist += Math.abs(profile[id]! - position[id]!) / 2 / perArea.get(DIM_BY_ID[id].area)!;
  const raw = perArea.size ? 100 * (1 - dist / perArea.size) : 0;
  const n = compared.length;
  const match = n ? (n * raw + PRIOR_DIMS * PRIOR_MATCH) / (n + PRIOR_DIMS) : 0;
  return { match, raw, compared, areas: perArea.size, eligible: n >= MIN_DIMS && perArea.size >= MIN_AREAS };
}

export interface Match<T> extends Comparison {
  item: T;
}

// Quem pode disputar o destaque vem antes; o arredondamento não decide a ordem.
function rank<T extends { position: Position }>(profile: Profile, items: T[]): Match<T>[] {
  return items
    .map((item) => ({ item, ...compare(profile, item.position) }))
    .sort((x, y) => Number(y.eligible) - Number(x.eligible) || y.match - x.match || y.compared.length - x.compared.length);
}

export function rankPhilosophers(profile: Profile): Match<Philosopher>[] {
  return rank(profile, PHILOSOPHERS);
}

// Os autores com a mesma afinidade do primeiro
export function nearTies(ranked: Match<Philosopher>[]): Match<Philosopher>[] {
  const top = ranked[0];
  return ranked.slice(1, 3).filter((m) => m.eligible && shown(m) === shown(top));
}

// O oposto é o autor elegível mais distante: divergência em temas comparados,
// nunca falta de documentação.
export function opposite(ranked: Match<Philosopher>[]): Match<Philosopher> | undefined {
  return ranked.filter((m) => m.eligible).at(-1);
}

// A escola vale pelo seu membro elegível mais próximo de você.
export function rankSchools(profile: Profile): Match<SchoolWithProfile>[] {
  return SCHOOLS_WITH_PROFILE.map((item) => {
    const best = item.members
      .map((m) => compare(profile, m.position))
      .sort((x, y) => Number(y.eligible) - Number(x.eligible) || y.match - x.match)[0];
    return { item, ...best };
  }).sort((x, y) => Number(y.eligible) - Number(x.eligible) || y.match - x.match);
}

// Intensidade de uma posição, no estilo "Forte · concorda"
export function strength(value: number): string {
  const v = Math.abs(value);
  if (v < 0.15) return "Equilibrado";
  if (v < 0.4) return "Inclinado";
  if (v < 0.7) return "Forte";
  return "Muito forte";
}

export function stanceLabel(value: number | null): string {
  if (value === null) return "Sem resposta";
  if (Math.abs(value) < 0.15) return "Equilibrado";
  return `${strength(value)} · ${value > 0 ? "concorda" : "discorda"}`;
}

// Temas que o formato respondido pergunta (os outros não aparecem no resultado)
export function askedDims(answers: Answers): Set<DimId> {
  return new Set(QUESTIONS.slice(0, answers.length).map((q) => q.dim));
}

// Respostas viajam na URL como uma sequência de dígitos (0–6), uma por pergunta.
// A versão evita ler um link do teste antigo com o significado das perguntas novas.
// As revisões de conteúdo mudaram o sentido de respostas do Diálogo e do Ensaio.
// O tamanho da sequência continua indicando o formato, dentro da mesma versão.
export const VERSION = "4";

export function answerStorageKey(mode: string): string {
  return `logos-respostas-v${VERSION}${mode === "dialogo" ? "" : `-${mode}`}`;
}

export function encodeAnswers(answers: Answers): string {
  return `v=${VERSION}&r=${answers.map((v) => String(v || 0)).join("")}`;
}

export function decodeAnswers(hash: string): Answers | "antigo" | null {
  const params = new URLSearchParams(hash);
  const code = params.get("r") ?? "";
  if (params.get("v") !== VERSION) return code ? "antigo" : null;
  if (!new RegExp(`^[0-${UNCLEAR}]+$`).test(code) || !modeOfLength(code.length)) return null;
  const answers = code.split("").map(Number);
  // Uma pergunta de alternativas não aceita pontos da escala que não oferece.
  if (answers.some((v, i) => QUESTIONS[i].options && ![0, UNCLEAR, ...QUESTIONS[i].options!.map((o) => o.value)].includes(v))) return null;
  return answers;
}
