// Textos do resultado que mudam com o gênero do filósofo (decisão do autor, 14/12/2026).
// Sem importações, para os testes rodarem direto no Node (scripts/testes/textos.test.mjs).

export type Genero = "m" | "f";

export const porQue = (g: Genero) => (g === "f" ? "por que ela" : "por que ele");

export const seuFilosofo = (g: Genero) => (g === "f" ? "a sua filósofa" : "o seu filósofo");
