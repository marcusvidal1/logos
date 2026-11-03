// Verifica os contratos que precisam sobreviver a uma revisão de perguntas.
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { createServer } from "vite";

const root = fileURLToPath(new URL("..", import.meta.url));
const server = await createServer({ root, configFile: false, server: { middlewareMode: true, hmr: false }, appType: "custom" });
try {
  const S = await server.ssrLoadModule("/src/lib/score.ts");
  const { MODES, QUESTIONS } = await server.ssrLoadModule("/src/data/questions.ts");
  const { DIMENSIONS, DIM_BY_ID } = await server.ssrLoadModule("/src/data/axes.ts");
  const { PHILOSOPHER_BY_ID } = await server.ssrLoadModule("/src/data/philosophers.ts");
  const R = await server.ssrLoadModule("/src/lib/render.ts");

  assert.equal(S.decodeAnswers(`v=2&r=${"3".repeat(30)}`), "antigo");
  assert.notEqual(S.answerStorageKey("dialogo"), S.answerStorageKey("ensaio"));
  assert.ok(S.answerStorageKey("dialogo").includes(`v${S.VERSION}`));

  for (const mode of MODES) {
    for (const skip of [0, S.UNCLEAR]) {
      const answers = mode.questions.map(() => skip);
      assert.deepEqual(S.decodeAnswers(S.encodeAnswers(answers)), answers);
      const profile = S.profileFromAnswers(answers);
      assert.ok(Object.values(profile).every((v) => v === null));
      assert.ok(S.rankPhilosophers(profile).every((m) => !m.eligible));
    }
    // Concordar com uma tese nas duas formulações precisa ter o mesmo sentido.
    const positive = mode.questions.map((q) => q.dir === 1 ? 5 : 1);
    const negative = positive.map((v) => 6 - v);
    for (const [answers, expected] of [[positive, 1], [negative, -1]]) {
      assert.deepEqual(S.decodeAnswers(S.encodeAnswers(answers)), answers);
      const profile = S.profileFromAnswers(answers);
      for (const dim of S.askedDims(answers)) assert.equal(profile[dim], expected, `${mode.id}/${dim}`);
      const ranked = S.rankPhilosophers(profile);
      assert.ok(ranked.some((m) => m.eligible));
      assert.ok(ranked.every((m) => Number.isFinite(m.match) && m.match >= 0 && m.match <= 100));
      const html = R.resultPage(profile, S.askedDims(answers));
      assert.ok(!/NaN|undefined/.test(html));
    }
  }

  const altIndex = QUESTIONS.findIndex((q) => q.options);
  for (const v of [2, 4]) {
    const answers = QUESTIONS.map(() => 3);
    answers[altIndex] = v;
    assert.equal(S.decodeAnswers(S.encodeAnswers(answers)), null, "alternativa que a interface não oferece");
  }
  assert.equal(S.decodeAnswers(`v=${S.VERSION}&r=${"3".repeat(31)}`), null);

  // Falta de documentação não pode contar como neutralidade ou oposição.
  const empty = Object.fromEntries(DIMENSIONS.map((d) => [d.id, null]));
  const p = { ...empty, copia: -1 };
  const author = { ...empty, moral: 1 };
  assert.deepEqual(S.compare(p, author), S.compare({ ...p, copia: 1 }, author));

  // Cobertura pequena não autoriza mostrar um autor de posição oposta "do seu lado".
  assert.ok(R.closestOnAxis(DIM_BY_ID.copia, -1, p).every((a) => a.position.copia < 0));
  assert.ok(!R.closestOnAxis(DIM_BY_ID.copia, -1, p).some((a) => a.id === "locke"));
  assert.ok(R.closestOnAxis(DIM_BY_ID.copia, 1, { ...p, copia: 1 }).includes(PHILOSOPHER_BY_ID.locke));
  console.log("Modelo verificado: modos, orientação, respostas omitidas, versões, alternativas, cobertura e resultado.");
} finally {
  await server.close();
}
