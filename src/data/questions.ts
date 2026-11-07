// As perguntas do teste, geradas a partir da pesquisa (perguntas.json).
// Primeira volta: uma ideia geral por tema; segunda volta: um caso concreto por tema.
import perguntas from "./perguntas.json";

export interface Question {
  id: string;
  // Muda quando o texto da pergunta muda
  version: string;
  // Tema (E01…E41) e de que lado da régua a frase está: 1 = polo 100, -1 = polo 0
  dim: string;
  dir: 1 | -1;
  branchName: string;
  themeName: string;
  // Cena do caso concreto (vazia nas ideias gerais), frase e explicação, já em HTML
  scene: string;
  text: string;
  understand: string;
}

const questions = perguntas as Question[];

// Muda sempre que alguma pergunta muda de versão: o link do resultado diz qual versão a pessoa respondeu
const version = [...questions.map((q) => q.version).join("|")].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7).toString(36);

// Ideias e casos: as 54 perguntas
export const IDEIAS = { id: "ideias" as const, name: "Ideias e casos", questions, version };
// Onde começa a segunda volta (os casos)
export const CASES_FROM = questions.findIndex((q) => q.scene);
// Ideias (teste de 27): só a primeira volta, uma ideia geral por tema
export const CURTO = { id: "curto" as const, name: "Ideias", questions: questions.slice(0, CASES_FROM), version };
// Casos: só a segunda volta, um caso concreto por tema (o teste de 27 até 07/11/2026; vale para links antigos)
export const CASOS = { id: "casos" as const, name: "Casos", questions: questions.slice(CASES_FROM), version };
