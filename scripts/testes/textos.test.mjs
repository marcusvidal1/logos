// Textos que mudam com o gênero do filósofo, e o nome curto do título do resultado.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { porQue, seuFilosofo } from "../../src/lib/textos.ts";
import { nomeCurto, generoDe, GENERO } from "../../src/data/nomes.ts";

test("por que ele / por que ela", () => {
  assert.equal(porQue("m"), "por que ele");
  assert.equal(porQue("f"), "por que ela");
});

test("o seu filósofo / a sua filósofa", () => {
  assert.equal(seuFilosofo("m"), "o seu filósofo");
  assert.equal(seuFilosofo("f"), "a sua filósofa");
});

test("nome curto, ou o nome inteiro quando não há um", () => {
  assert.equal(nomeCurto({ id: "descartes", name: "René Descartes" }), "Descartes");
  assert.equal(nomeCurto({ id: "beauvoir", name: "Simone de Beauvoir" }), "Beauvoir");
  assert.equal(nomeCurto({ id: "james", name: "William James" }), "William James");
});

test("gênero das quatro filósofas", () => {
  for (const id of ["wollstonecraft", "beauvoir", "arendt", "rand"]) assert.equal(generoDe({ id }), "f", id);
  assert.equal(generoDe({ id: "descartes" }), "m");
});

test("todo filósofo com posições tem o gênero escrito", () => {
  const posicoes = JSON.parse(fs.readFileSync(new URL("../../src/data/posicoes.json", import.meta.url), "utf8"));
  const faltam = Object.keys(posicoes).filter((id) => GENERO[id] !== "m" && GENERO[id] !== "f");
  assert.deepEqual(faltam, []);
});
