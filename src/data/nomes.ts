// Nome curto (o título enorme do resultado) e gênero de cada filósofo, por id.
// Ficam fora de philosophers.ts para não misturar com a edição dos dados da pesquisa.
// Só importa um tipo, para os testes rodarem direto no Node (scripts/testes/textos.test.mjs).
import type { Genero } from "../lib/textos";

// Só quem é conhecido por um nome mais curto; os outros aparecem com o nome inteiro
export const NOME_CURTO: Record<string, string> = {
  agostinho: "Agostinho",
  hobbes: "Hobbes",
  descartes: "Descartes",
  espinosa: "Espinosa",
  locke: "Locke",
  leibniz: "Leibniz",
  berkeley: "Berkeley",
  hume: "Hume",
  rousseau: "Rousseau",
  kant: "Kant",
  burke: "Burke",
  bentham: "Bentham",
  wollstonecraft: "Wollstonecraft",
  hegel: "Hegel",
  schopenhauer: "Schopenhauer",
  mill: "Mill",
  kierkegaard: "Kierkegaard",
  marx: "Marx",
  nietzsche: "Nietzsche",
  russell: "Russell",
  sartre: "Sartre",
  beauvoir: "Beauvoir",
  arendt: "Arendt",
  camus: "Camus",
  rawls: "Rawls",
  foucault: "Foucault",
  singer: "Singer",
};

// Todos os filósofos, inclusive os que a pesquisa está acrescentando (Epicteto, Leibniz, Berkeley)
export const GENERO: Record<string, Genero> = {
  socrates: "m",
  platao: "m",
  aristoteles: "m",
  epicuro: "m",
  diogenes: "m",
  sexto: "m",
  seneca: "m",
  epicteto: "m",
  "marco-aurelio": "m",
  agostinho: "m",
  aquino: "m",
  maquiavel: "m",
  montaigne: "m",
  hobbes: "m",
  descartes: "m",
  espinosa: "m",
  locke: "m",
  leibniz: "m",
  berkeley: "m",
  hume: "m",
  rousseau: "m",
  kant: "m",
  burke: "m",
  bentham: "m",
  wollstonecraft: "f",
  hegel: "m",
  schopenhauer: "m",
  mill: "m",
  kierkegaard: "m",
  marx: "m",
  james: "m",
  nietzsche: "m",
  russell: "m",
  sartre: "m",
  beauvoir: "f",
  arendt: "f",
  camus: "m",
  rand: "f",
  rawls: "m",
  foucault: "m",
  singer: "m",
  confucio: "m",
  laotse: "m",
  buda: "m",
};

export const nomeCurto = (p: { id: string; name: string }) => NOME_CURTO[p.id] ?? p.name;

// O teste garante o gênero de todo filósofo com posições; o "m" é só uma rede de segurança
export const generoDe = (p: { id: string }): Genero => GENERO[p.id] ?? "m";
