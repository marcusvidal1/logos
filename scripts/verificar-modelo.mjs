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

  for (const oldVersion of ["2", "3"]) assert.equal(S.decodeAnswers(`v=${oldVersion}&r=${"3".repeat(30)}`), "antigo");
  assert.notEqual(S.answerStorageKey("dialogo"), S.answerStorageKey("ensaio"));
  assert.ok(S.answerStorageKey("dialogo").includes(`v${S.VERSION}`));

  for (const mode of MODES) {
    const mixed = mode.questions.map((q, i) => q.options ? q.options[i % q.options.length].value : i % 7);
    assert.deepEqual(S.decodeAnswers(S.encodeAnswers(mixed)), mixed);
    const neutral = mode.questions.map((q) => q.options && !q.options.some((o) => o.value === 3) ? 0 : 3);
    assert.deepEqual(S.decodeAnswers(S.encodeAnswers(neutral)), neutral);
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

  for (const [i, q] of QUESTIONS.entries()) if (q.options) {
    for (const v of [1, 2, 3, 4, 5].filter((v) => !q.options.some((o) => o.value === v))) {
      const answers = QUESTIONS.map((q) => q.options?.[0].value ?? 3);
      answers[i] = v;
      assert.equal(S.decodeAnswers(S.encodeAnswers(answers)), null, "alternativa que a interface não oferece");
    }
  }
  // Não deixar um lado vazio nem transformar o argumento anônimo em um autor.
  for (const q of QUESTIONS) for (const side of q.sides) {
    assert.equal(side.label, side.agree ? "Quem (talvez) concordaria" : "Quem (talvez) não concordaria");
    if (!side.people.length && !side.explanation) {
      assert.ok(q.documentedSides.some((s) => s.agree === side.agree), "lado esvaziado só porque a manifestação foi separada");
      continue;
    }
    const html = R.exampleSide(side);
    assert.ok(html.length > 10);
    if (!side.people.length) {
      assert.ok(side.explanation);
      assert.ok(html.includes(side.explanation));
      assert.ok(!html.includes('class="avatar"'));
    }
  }
  for (const q of QUESTIONS) for (const side of q.documentedSides) for (const p of side.people) {
    assert.ok(p.evidence.title && p.evidence.locator && p.evidence.url.startsWith("https://"));
    assert.ok(!q.sides.some((s) => s.people.some((other) => (p.id ?? p.name) === (other.id ?? other.name))), "manifestação não se repete como hipótese");
    assert.ok(R.exampleItem(p).includes(p.evidence.url.replace(/&/g, "&amp;")));
  }
  assert.ok(QUESTIONS.find((q) => q.id === "criton").documentedSides.some((s) => s.people.some((p) => p.id === "socrates")), "Críton documenta o personagem, sem deduzir uma posição geral");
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
