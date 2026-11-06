import type { DimId } from "./axes";
import data from "./perguntas.json";
import beta from "./beta.json";

// Gerado de conteudo/perguntas.md e conteudo/perguntas-ensaio.md por
// scripts/gerar-dados.mjs (npm run dados).
// Os textos já vêm em HTML (itálicos, links de verbetes).

// Quem defende um lado. `id` liga ao catálogo; quem está fora dele aparece só com o nome.
export interface Example {
  id?: string;
  name: string;
  note: string;
  // Personagem de uma obra: não é um autor fora do catálogo
  character?: boolean;
}

export interface DocumentedExample extends Example {
  role: "proponente" | "defensor" | "critico";
  evidence: { title: string; locator: string; url: string };
}

export type ModeId = "dialogo" | "ensaio";

export interface Question {
  id: string;
  // Primeiro formato em que a pergunta aparece; o Ensaio inclui as do Diálogo
  mode: ModeId;
  dim: DimId;
  // +1: concordar reforça a afirmação; -1: enfraquece.
  dir: 1 | -1;
  kind: "afirmacao" | "dilema" | "alternativas";
  origin: string;
  // Três camadas: situação + enunciado, entenda, aprofunde
  scene: string;
  text: string;
  understand: string;
  // Só nas afirmações: um exemplo de cada lado, mostrado no Aprofunde
  examples: { pro: string; con: string } | null;
  // Só nas alternativas: cada opção já traz a resposta equivalente (5, 3, 1 ou 0)
  options: { label: string; value: number }[] | null;
  terms: string;
  sides: { label: string; agree: boolean; people: Example[]; explanation?: string }[];
  documentedSides: { agree: boolean; people: DocumentedExample[] }[];
  notes: string[];
  refs: string;
}

// Todas as perguntas, na ordem do teste: as 30 do Diálogo e depois as do Ensaio
export const QUESTIONS = data as Question[];

export interface Mode {
  id: ModeId;
  name: string;
  questions: Question[];
}

// Cada formato é um começo da lista: o Diálogo são as primeiras 30, o Ensaio todas
export const MODES: Mode[] = [
  { id: "dialogo", name: "Diálogo", questions: QUESTIONS.filter((q) => q.mode === "dialogo") },
  { id: "ensaio", name: "Ensaio", questions: QUESTIONS },
];
export const MODE_BY_ID = Object.fromEntries(MODES.map((m) => [m.id, m])) as Record<ModeId, Mode>;
export const modeOfLength = (n: number) => MODES.find((m) => m.questions.length === n);

// Beta do novo Diálogo: perguntas já fechadas na pesquisa, ainda sem pontuação.
// Fica fora de MODES: não gera resultado nem se confunde com o Diálogo pelo tamanho.
export interface BetaQuestion extends Omit<Question, "mode" | "dim"> {
  mode: "beta";
  dim: string;
  version: string;
  branchName: string;
  themeName: string;
}
const betaQuestions = beta as BetaQuestion[];
// Muda sempre que alguma pergunta do beta muda de versão: o link de retorno diz qual versão a pessoa respondeu
const betaVersion = [...betaQuestions.map((q) => q.version).join("|")].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7).toString(36);
export const BETA = { id: "beta" as const, name: "Ideias e casos", questions: betaQuestions, version: betaVersion };
// Modo curto: só os casos concretos, a segunda volta do teste de 54 (uma pergunta por tema)
export const CASES_FROM = betaQuestions.findIndex((q) => q.scene);
export const CASOS = { id: "casos" as const, name: "Casos", questions: betaQuestions.slice(CASES_FROM), version: betaVersion };
