// Guarda cada teste terminado, de forma anônima: só as respostas e o resultado.
// Não guarda nome, e-mail, endereço de IP, aparelho nem nada que identifique a pessoa.
import type { APIRoute } from "astro";
import { neon } from "@neondatabase/serverless";
import { IDEIAS, CURTO } from "../../data/questions";

export const prerender = false;

const TABLE = `
  create table if not exists resultados (
    id bigserial primary key,
    criado_em timestamptz not null default now(),
    teste text not null,
    versao text not null,
    respostas text not null,
    revisao text,
    filosofo text,
    proximos text[],
    concordam int,
    comparados int
  )`;
// Colunas acrescentadas depois da criação da tabela
const COLUMNS = `
  alter table resultados add column if not exists continuou boolean;
  alter table resultados add column if not exists sentido text;
`;

let ready: Promise<unknown> | null = null;

const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });

export const POST: APIRoute = async ({ request }) => {
  // Lida em tempo de execução (a chave fica só no servidor da Vercel)
  const url = (globalThis as { process?: { env: Record<string, string | undefined> } }).process?.env.DATABASE_URL;
  if (!url) return json(503, { ok: false });

  // Só aceita um envio pequeno, no formato que o próprio site manda
  const text = await request.text();
  if (text.length > 4000) return json(413, { ok: false });
  let d: Record<string, unknown>;
  try {
    d = JSON.parse(text);
  } catch {
    return json(400, { ok: false });
  }
  const teste = d.teste;
  const shortLen = CURTO.questions.length;
  const fullLen = IDEIAS.questions.length;
  const size = teste === "casos" || teste === "curto" ? shortLen : teste === "ideias" ? fullLen : 0;
  const respostas = typeof d.respostas === "string" ? d.respostas : "";
  const str = (v: unknown, max: number) => (typeof v === "string" && v.length <= max ? v : null);
  const int = (v: unknown) => (Number.isInteger(v) && (v as number) >= 0 && (v as number) <= 100 ? (v as number) : null);
  const proximos = Array.isArray(d.proximos) ? d.proximos.filter((p) => typeof p === "string" && p.length <= 40).slice(0, 6) : [];
  const sentido = d.sentido === "sim" || d.sentido === "mais-ou-menos" || d.sentido === "nao" ? d.sentido : null;
  if (!size || !new RegExp(`^[0-6]{${size}}$`).test(respostas)) return json(400, { ok: false });

  try {
    const sql = neon(url);
    ready ??= sql.query(TABLE).then(() => sql.query(COLUMNS));
    await ready;
    await sql`
      insert into resultados (teste, versao, respostas, revisao, filosofo, proximos, concordam, comparados, continuou, sentido)
      values (${teste}, ${str(d.versao, 40) ?? ""}, ${respostas}, ${str(d.revisao, 400)}, ${str(d.filosofo, 40)}, ${proximos}, ${int(d.concordam)}, ${int(d.comparados)}, ${d.continuou === true}, ${sentido})`;
    return json(200, { ok: true });
  } catch {
    ready = null;
    return json(500, { ok: false });
  }
};
