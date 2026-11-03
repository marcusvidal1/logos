// Gera src/data/dossies.json e src/data/perguntas.json a partir dos documentos
// de conteúdo (conteudo/dossies.md e conteudo/perguntas.md). Os documentos são a fonte:
// quando um deles mudar, rode `npm run dados` de novo.
import { readFileSync, writeFileSync } from "node:fs";

const root = new URL("..", import.meta.url);
const read = (p) => readFileSync(new URL(p, root), "utf8").replace(/\r\n/g, "\n");
const problems = [];

// Raio n (1–12) e temas fora da rosa (os 6 do Diálogo e os 12 que o Ensaio acrescenta)
const RAIOS = ["fisico", "livre", "razao", "verdade", "certeza", "divino", "moral", "resultado", "prazer", "individuo", "sentido", "mudanca"];
const TEMAS = {
  "desigualdades devem favorecer os menos favorecidos": "pior",
  "há providência divina sobre a vida humana": "pessoal",
  "o passado fixa todas as decisões": "causa",
  "a pessoa acompanha a consciência": "copia",
  "teorias descrevem entidades inobserváveis": "eletrons",
  "a raiva deve ser superada": "paixoes",
  "fins políticos podem justificar matar inocentes": "meios",
  "tudo tem uma causa": "causa",
  "priorizar quem está pior": "pior",
  "a cópia do teletransporte seria você": "copia",
  "a cópia seria você": "copia",
  "elétrons existem (realismo científico)": "eletrons",
  "elétrons existem": "eletrons",
  "gosto se discute": "gosto",
  "sentir dor basta para contar moralmente": "dor",
  "sentir dor basta": "dor",
  "crer exige evidência": "evidencia",
  "o divino se importa conosco": "pessoal",
  "algo continua após a morte": "depois",
  "números e formas existem por si": "formas",
  "agir bem é questão de caráter": "carater",
  "emoções fortes devem ser eliminadas": "paixoes",
  "devemos mais a quem é próximo": "proximos",
  "obedecer à lei mesmo injusta": "obedecer",
  "o que foi ganho com justiça é seu": "propriedade",
  "ser livre é não depender de ninguém": "dependencia",
  "grandes fins justificam meios violentos": "meios",
  "a natureza tem valor por si": "natureza",
};
const N_DIMS = RAIOS.length + new Set(Object.values(TEMAS)).size;

function dimFromLabel(label) {
  const raio = label.match(/^(\d+)[.·\s]/);
  if (raio) return RAIOS[Number(raio[1]) - 1];
  const tema = label.replace(/^Tema\s*[:·]\s*/i, "").trim().toLowerCase();
  return TEMAS[tema];
}

// Markdown em linha → HTML (só o que os documentos usam)
function inline(md) {
  return md
    .trim()
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\bSEP `([^`]+)`/g, (_, e) => `SEP <a href="https://plato.stanford.edu/entries/${e}/">${e}</a>`)
    .replace(/\bIEP `([^`]+)`/g, (_, e) => `IEP <a href="https://iep.utm.edu/${e}/">${e}</a>`)
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\*([^*]+)\*/g, "<em>$1</em>")
    .replace(/`([^`]+)`/g, "<code>$1</code>");
}

// Num "SEP `a`, `b`", os verbetes depois do primeiro também viram links
function refs(md) {
  return inline(
    md.replace(/\b(SEP|IEP) ((?:`[^`]+`(?:, )?)+)/g, (_, src, list) =>
      list
        .split(/, /)
        .filter(Boolean)
        .map((e) => `${src} ${e}`)
        .join(", "),
    ),
  );
}

// ---------- filósofos do catálogo (para ligar nomes a ids) ----------
const philSrc = read("src/data/philosophers.ts");
const catalog = [...philSrc.matchAll(/id: "([^"]+)",\s*\n\s*name: "([^"]+)"/g)].map(([, id, name]) => ({ id, name }));
const byName = new Map();
for (const { id, name } of catalog) {
  byName.set(name, id);
  byName.set(name.split(" ").at(-1), id);
}
for (const [alias, id] of Object.entries({
  Agostinho: "agostinho",
  Aquino: "aquino",
  "Tomás de Aquino": "aquino",
  Sexto: "sexto",
  "Marco Aurélio": "marco-aurelio",
  Rand: "rand",
  "Ayn Rand": "rand",
  James: "james",
  "William James": "james",
  Mill: "mill",
  "Stuart Mill": "mill",
  Beauvoir: "beauvoir",
  Hegel: "hegel",
  "Lao-Tsé": "laotse",
  Buda: "buda",
  Confúcio: "confucio",
}))
  byName.set(alias, id);

// ---------- dossiês ----------
const STATUS = {
  explícita: "explicita",
  reconstruída: "reconstruida",
  disputada: "disputada",
  "não documentada": "nao-documentada",
  "não aplicável": "nao-aplicavel",
};

const dossiesMd = read("conteudo/dossies.md");
const dossies = {};
for (const part of dossiesMd.split(/\n<a id="/).slice(1)) {
  const id = part.slice(0, part.indexOf('"'));
  const recorte = part.match(/\*\*Recorte:\*\* (.+?)\. \*\*Fontes gerais/);
  const entry = { recorte: recorte ? inline(recorte[1]) : "", dims: {} };
  for (const line of part.split("\n")) {
    if (!/^\| (\d+\.|Tema:)/.test(line)) continue;
    const [, label, pos, status, fonte, why] = line.split("|").map((c) => c.trim());
    const dim = dimFromLabel(label);
    if (!dim) problems.push(`dossiê ${id}: linha sem tema conhecido: ${label}`);
    const st = STATUS[status];
    if (!st) problems.push(`dossiê ${id}: estado desconhecido: ${status}`);
    const value = pos === "—" ? null : Number(pos.replace(",", ".").replace(/[−–]/, "-"));
    if (value !== null && ![-1, -0.5, 0, 0.5, 1].includes(value)) problems.push(`dossiê ${id}/${dim}: posição fora da escala: ${pos}`);
    if ((value === null) !== (st === "nao-documentada" || st === "nao-aplicavel"))
      problems.push(`dossiê ${id}/${dim}: posição e estado não combinam (${pos}, ${status})`);
    entry.dims[dim] = { value, status: st, source: fonte === "—" ? "" : inline(fonte), why: inline(why) };
  }
  if (Object.keys(entry.dims).length !== N_DIMS) problems.push(`dossiê ${id}: ${Object.keys(entry.dims).length} linhas em vez de ${N_DIMS}`);
  dossies[id] = entry;
}
for (const { id } of catalog) if (!dossies[id]) problems.push(`filósofo sem dossiê: ${id}`);

// ---------- perguntas ----------
// O Diálogo são as 30 de perguntas.md; o Ensaio, essas mais as 30 de perguntas-ensaio.md
const DIALOGO = 30;
const perguntasMd = read("conteudo/perguntas.md") + "\n" + read("conteudo/perguntas-ensaio.md");
// Alternativas: cada opção vale um ponto da escala, na mesma codificação das respostas (5 = +1, 3 = 0, 1 = −1, 0 = não sei)
const OPTION_VALUE = { "+1": 5, "0": 3, "−1": 1, "não entra na conta": 0 };

// Tabela-resumo: número, id, raio ou tema, sentido e tipo
const summary = new Map();
for (const m of perguntasMd.matchAll(/^\| (\d+) \| `([^`]+)` \| ([^|]+) \| (.) \| ([^|]+) \|/gm)) {
  const [, n, id, where, sense, kind] = m;
  const dim = dimFromLabel(where.replace(/^Tema · /, "Tema: ").trim());
  if (!dim) problems.push(`pergunta ${id}: raio ou tema desconhecido: ${where}`);
  const k = kind.startsWith("dilema") ? "dilema" : kind.startsWith("alternativas") ? "alternativas" : "afirmacao";
  summary.set(id, { n: Number(n), dim, dir: sense === "+" ? 1 : -1, kind: k, origin: kind.trim() });
}

function people(body) {
  // "**Nome** (fora do catálogo): nota. **Outro**: nota."
  const parts = body.split(/\*\*([^*]+)\*\*( \(fora do catálogo\))?: /);
  const items = [];
  for (let i = 1; i < parts.length; i += 3) {
    const name = parts[i];
    const outside = Boolean(parts[i + 1]);
    const id = outside ? undefined : byName.get(name);
    if (!outside && !id) problems.push(`nome sem id e sem "(fora do catálogo)": ${name}`);
    items.push({ name, ...(id ? { id } : {}), note: inline(parts[i + 2].trim()) });
  }
  return items;
}

const questions = [];
// Uma manifestação sobre a ideia específica exige referência e contexto próprios.
// Ela não determina automaticamente a posição geral do autor na dimensão.
const manifestations = JSON.parse(read("conteudo/manifestacoes.json"));
for (const block of perguntasMd.split(/\n### /).slice(1)) {
  const head = block.match(/^\d+\. `([^`]+)`/);
  if (!head) continue;
  const id = head[1];
  const meta = summary.get(id);
  if (!meta) {
    problems.push(`pergunta ${id} fora da tabela-resumo`);
    continue;
  }
  const body = block.split(/\n## /)[0];
  const field = (name) => body.match(new RegExp(`\\*\\*${name}\\.\\*\\* ([^\\n]+)`))?.[1];
  const text = body.match(/^> \*\*(.+)\*\*$/m)?.[1];
  const deep = body.match(/\*\*Aprofunde\.\*\* ([^\n]*)\n((?:- [^\n]+\n?)+)/);
  if (!text || !field("Entenda") || !deep) problems.push(`pergunta ${id}: falta enunciado, entenda ou aprofunde`);
  // Só dilemas têm cena acima do enunciado; afirmações trazem um exemplo de cada lado no Entenda
  if (meta.kind === "dilema" && !field("Situação")) problems.push(`dilema ${id} sem situação`);
  if (meta.kind === "afirmacao" && field("Situação")) problems.push(`afirmação ${id} com texto acima do enunciado`);
  const ex = field("Exemplos")?.match(/^A favor: (.+) Contra: (.+)$/);
  if (meta.kind === "afirmacao" && !ex) problems.push(`afirmação ${id} sem exemplos a favor e contra`);

  const options = [...body.matchAll(/^> - (.+) \(([^)]+)\)$/gm)].map(([, label, v]) => {
    if (!(v in OPTION_VALUE)) problems.push(`pergunta ${id}: valor de alternativa desconhecido: ${v}`);
    return { label: inline(label), value: OPTION_VALUE[v] };
  });
  if ((meta.kind === "alternativas") !== options.length > 0) problems.push(`pergunta ${id}: alternativas só no tipo "alternativas"`);

  const q = {
    id,
    mode: meta.n <= DIALOGO ? "dialogo" : "ensaio",
    dim: meta.dim,
    dir: meta.dir,
    kind: meta.kind,
    origin: meta.origin,
    scene: inline(field("Situação") ?? ""),
    text: inline(text ?? ""),
    understand: inline(field("Entenda") ?? ""),
    examples: ex ? { pro: inline(ex[1]), con: inline(ex[2]) } : null,
    options: options.length ? options : null,
    terms: inline((deep?.[1] ?? "").replace(/^Termos?: /, "")),
    sides: [],
    documentedSides: [],
    notes: [],
    refs: "",
  };
  for (const line of (deep?.[2] ?? "").trim().split("\n")) {
    const item = line.replace(/^- /, "");
    const side = item.match(/^(Concordariam|Discordariam)( \([^)]+\))?: (.+)$/);
    if (side) {
      const examples = people(side[3]);
      if (!examples.length && !side[2]?.includes("sem atribuição verificada"))
        problems.push(`pergunta ${id}: lado sem autores precisa declarar a ausência de atribuição verificada`);
      q.sides.push({ label: side[1] === "Concordariam" ? "Quem (talvez) concordaria" : "Quem (talvez) não concordaria", agree: side[1] === "Concordariam", people: examples,
        ...(!examples.length ? { explanation: inline(side[3]) } : {}),
      });
    }
    else if (item.startsWith("Verbetes: ")) q.refs = refs(item.slice("Verbetes: ".length));
    else q.notes.push(refs(item));
  }
  if (q.sides.length !== 2) problems.push(`pergunta ${id}: ${q.sides.length} lados em vez de 2`);
  const documented = manifestations[id] ?? [];
  const names = new Set();
  for (const p of documented) {
    const key = p.id ?? p.name;
    if (names.has(key)) problems.push(`pergunta ${id}: manifestação repetida de ${key}`);
    names.add(key);
    if (p.id && !catalog.some((a) => a.id === p.id)) problems.push(`pergunta ${id}: autor documental desconhecido: ${p.id}`);
    if (typeof p.agree !== "boolean" || !["proponente", "defensor", "critico"].includes(p.role)) problems.push(`pergunta ${id}: manifestação sem lado ou papel válido`);
    if (![p.name, p.note, p.evidence?.title, p.evidence?.locator].every((v) => typeof v === "string" && v.trim())) problems.push(`pergunta ${id}: manifestação sem nome, contexto ou localização da fonte`);
    try {
      if (new URL(p.evidence.url).protocol !== "https:") throw new Error();
    } catch { problems.push(`pergunta ${id}: manifestação sem URL HTTPS válida`); }
  }
  for (const agree of [true, false]) {
    const entries = documented.filter((p) => p.agree === agree);
    if (entries.length) q.documentedSides.push({ agree, people: entries.map(({ agree: _, ...p }) => ({ ...p, note: inline(p.note) })) });
  }
  // A pessoa aparece uma vez: a manifestação documentada tem seu próprio grupo.
  for (const side of q.sides) side.people = side.people.filter((p) => !names.has(p.id ?? p.name));
  questions.push({ n: meta.n, q });
}
for (const id of Object.keys(manifestations)) if (!summary.has(id)) problems.push(`manifestação sem pergunta: ${id}`);
questions.sort((a, b) => a.n - b.n);
if (questions.length !== summary.size) problems.push(`${questions.length} perguntas lidas, ${summary.size} na tabela`);

// Quem a pergunta cita de um lado precisa ter, no dossiê, posição explícita ou
// reconstruída do mesmo lado. Exceções em que o item mede um recorte da afirmação,
// explicadas no texto da pergunta:
const EXCECOES = new Set([
  "causa-primeira/kant", // rejeita esta prova, mas aceita Deus por razões morais
  "folha-branco/locke", // ideias vêm da experiência, mas a matemática se demonstra
]);
for (const { q } of questions)
  for (const side of q.sides)
    for (const p of side.people) {
      if (!p.id || EXCECOES.has(`${q.id}/${p.id}`)) continue;
      const d = dossies[p.id].dims[q.dim];
      const expected = (side.agree ? 1 : -1) * q.dir;
      if (!["explicita", "reconstruida"].includes(d.status) || d.value * expected <= 0)
        problems.push(`pergunta ${q.id}: ${p.id} está em "${side.label}", mas o dossiê diz ${d.value} (${d.status})`);
    }

if (problems.length) {
  console.error(problems.map((p) => `- ${p}`).join("\n"));
  process.exit(1);
}

writeFileSync(new URL("src/data/dossies.json", root), JSON.stringify(dossies, null, 1) + "\n");
writeFileSync(new URL("src/data/perguntas.json", root), JSON.stringify(questions.map((x) => x.q), null, 1) + "\n");
console.log(`${Object.keys(dossies).length} dossiês e ${questions.length} perguntas gerados.`);
