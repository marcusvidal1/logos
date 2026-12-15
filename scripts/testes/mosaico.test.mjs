// Meias-luas do resultado: que metade pintar, qual círculo destacar e o rótulo para leitores de tela.
import { test } from "node:test";
import assert from "node:assert/strict";
import { metadeDe, montarMosaico } from "../../src/lib/mosaico.ts";

test("metade pelo sinal, com faixa do meio", () => {
  assert.equal(metadeDe(-1), "esq");
  assert.equal(metadeDe(-0.375), "esq");
  assert.equal(metadeDe(0.75), "dir");
  assert.equal(metadeDe(0.375), "dir");
  assert.equal(metadeDe(0), "meio");
  assert.equal(metadeDe(0.125), "meio");
  assert.equal(metadeDe(-0.125), "meio");
  assert.equal(metadeDe(null), "vazia");
});

test("destaque: o de maior valor absoluto entre os firmes, o primeiro na ordem", () => {
  const t = (id, valor, firme) => ({ id, nome: id, p0: "A", p100: "B", valor, firme });
  const m = montarMosaico([
    { frente: "F1", temas: [t("a", 0.75, true), t("b", -1, true)] },
    { frente: "F2", temas: [t("c", 1, true), t("d", 1, false)] },
  ]);
  assert.deepEqual(m.flatMap((f) => f.circulos.filter((c) => c.destaque).map((c) => c.id)), ["b"]);
});

test("sem resposta firme, nenhum destaque; sem resposta, nunca firme nem destaque", () => {
  const m = montarMosaico([
    {
      frente: "F",
      temas: [
        { id: "a", nome: "A", p0: "x", p100: "y", valor: null, firme: true },
        { id: "b", nome: "B", p0: "x", p100: "y", valor: 0.5, firme: false },
      ],
    },
  ]);
  assert.equal(m[0].circulos.some((c) => c.destaque), false);
  assert.equal(m[0].circulos[0].firme, false);
});

test("rótulo para leitor de tela", () => {
  const c = (valor, firme) =>
    montarMosaico([{ frente: "F", temas: [{ id: "a", nome: "Agência livre", p0: "Não somos livres.", p100: "Somos livres.", valor, firme }] }])[0]
      .circulos[0].rotulo;
  assert.equal(c(-0.75, false), "Agência livre. Você ficou mais perto de: Não somos livres.");
  assert.equal(c(1, true), "Agência livre. Você ficou mais perto de: Somos livres. Resposta firme.");
  assert.equal(c(0, false), "Agência livre. Você ficou no meio.");
  assert.equal(c(null, false), "Agência livre. Sem resposta neste tema.");
});

test("guarda a frente e a ordem dos temas", () => {
  const t = (id) => ({ id, nome: id, p0: "A", p100: "B", valor: 0.75, firme: false });
  const m = montarMosaico([{ frente: "Mente", temas: [t("E07"), t("E08")] }, { frente: "Ética", temas: [t("E21")] }]);
  assert.deepEqual(m.map((f) => [f.frente, f.circulos.map((c) => c.id)]), [["Mente", ["E07", "E08"]], ["Ética", ["E21"]]]);
});
