// Confere se os dados do teste batem entre si: perguntas, teses, posições, obras e filósofos.
// Uso: npm test
import fs from "fs";

const read = (f) => JSON.parse(fs.readFileSync(new URL(`../src/data/${f}`, import.meta.url), "utf8"));
const perguntas = read("perguntas.json");
const teses = read("teses.json");
const posicoes = read("posicoes.json");
const obras = read("obras.json");
const correntes = read("correntes.json");
const filosofos = fs.readFileSync(new URL("../src/data/philosophers.ts", import.meta.url), "utf8");
const ids = new Set([...filosofos.matchAll(/^\s+id: "([^"]+)"/gm)].map((m) => m[1]));

const erros = [];
const erro = (msg) => erros.push(msg);

// Perguntas: 27 ideias gerais e depois 27 casos, um de cada por tema, em lados opostos
const temas = Object.keys(teses);
if (perguntas.length !== temas.length * 2) erro(`esperava ${temas.length * 2} perguntas, há ${perguntas.length}`);
const inicioCasos = perguntas.findIndex((q) => q.scene);
if (inicioCasos !== temas.length) erro(`os casos deviam começar na pergunta ${temas.length + 1}`);
if (perguntas.slice(inicioCasos).some((q) => !q.scene)) erro("há pergunta sem cena entre os casos");
for (const t of temas) {
  const doTema = perguntas.filter((q) => q.dim === t);
  if (doTema.length !== 2) erro(`${t}: ${doTema.length} perguntas (esperava 2)`);
  else if (doTema[0].dir === doTema[1].dir) erro(`${t}: ideia e caso estão do mesmo lado`);
}
for (const q of perguntas) {
  if (!teses[q.dim]) erro(`${q.id}: tema ${q.dim} sem teses`);
  for (const k of ["text", "understand", "branchName", "themeName", "version"]) if (!q[k]) erro(`${q.id}: falta ${k}`);
  if (q.dir !== 1 && q.dir !== -1) erro(`${q.id}: dir deve ser 1 ou -1`);
}

// Posições: filósofo conhecido, tema conhecido, valor de 0 a 100 ou suspensão/recusa, com fonte
for (const [id, temasDele] of Object.entries(posicoes)) {
  if (!ids.has(id)) erro(`posições de ${id}, que não está em philosophers.ts`);
  for (const [t, p] of Object.entries(temasDele)) {
    if (!teses[t]) erro(`${id}: tema ${t} sem teses`);
    if (typeof p.v === "number" ? p.v < 0 || p.v > 100 : !p.s) erro(`${id}/${t}: sem valor nem suspensão`);
    if (!p.fonte?.titulo) erro(`${id}/${t}: sem fonte`);
  }
}

// Obras: uma por filósofo do teste
for (const id of Object.keys(obras)) if (!posicoes[id]) erro(`obra de ${id}, que não está no teste`);
for (const id of Object.keys(posicoes)) if (!obras[id]) erro(`${id} sem obra`);

// Correntes: uma por filósofo do teste; sem corrente, sem nome
for (const id of Object.keys(posicoes)) {
  const c = correntes[id];
  if (!c) erro(`${id} sem corrente`);
  else if ((c.grupo === "sem-escola") !== (c.nome === null) || !c.texto || !c.fontes?.[0]?.titulo) erro(`${id}: corrente incompleta`);
}

if (erros.length) {
  console.error(`${erros.length} problema(s):\n- ${erros.join("\n- ")}`);
  process.exit(1);
}
console.log(`Dados conferidos: ${perguntas.length} perguntas, ${temas.length} temas, ${Object.keys(posicoes).length} filósofos.`);
