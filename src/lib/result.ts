// Página de resultado: o filósofo mais parecido, por que ele, os próximos, livros, quem mais discorda
// e o perfil por tema. O desenho vem de result.css e das regras em resultado.astro.
import { PHILOSOPHERS } from "../data/philosophers";
import obras from "../data/obras.json";
import correntes from "../data/correntes.json";
import ideias from "../data/ideias.json";
import { avatar, meandro } from "./html";
import {
  THESIS,
  THEMES_BY_BRANCH,
  positionOf,
  stanceOf,
  themeGaps,
  type RankedMatch as Match,
  type Profile,
  themeWeight,
  type ThemeGap,
} from "./score";

const CORRENTES = correntes as Record<string, { grupo: "escola" | "fundador" | "sem-escola"; nome: string | null; texto: string; defende: string[] | null; fontes: { titulo: string; url: string }[] }>;
const OBRAS = obras as Record<string, { titulo: string; autor: string; porque: string; editora: string; ano: string | number; url: string }>;
const esc = (s: string | number) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
// O número mostrado: em quantos dos temas com posição firme dele vocês estão do mesmo lado.
// A ordem continua vindo da calibração (z), que não aparece na tela.
const share = (m: { same: number; firm: number }) => (m.firm ? Math.round((100 * m.same) / m.firm) : 0);
const at = (v: number) => `${(((v + 1) / 2) * 100).toFixed(1)}%`;
const short = (branch: string) => branch.split(",")[0].split(" e ")[0];

// Régua de um tema: à esquerda a tese do polo 0, à direita a do polo 100
function themeScale(theme: string, you: number | null, them?: { name: string; value: number | null }): string {
  const t = THESIS[theme];
  const fill =
    !them && you !== null && Math.abs(you) > 0.01
      ? `<span class="scale-fill ${you < 0 ? "is-against" : "is-for"}" style="left:${at(Math.min(you, 0))};right:${(100 - parseFloat(at(Math.max(you, 0)))).toFixed(1)}%"></span>`
      : "";
  return `
    <div class="scale" role="img" aria-label="${esc(`${t.name}. Esquerda: ${t.p0} Direita: ${t.p100}`)}">
      ${fill}
      <span class="scale-mid"></span>
      ${them && them.value !== null ? `<span class="scale-dot is-them" style="left:${at(them.value)}"></span>` : ""}
      ${you !== null ? `<span class="scale-dot" style="left:${at(you)}"></span>` : ""}
    </div>
    <div class="bres-poles"><span>${esc(t.p0)}</span><span>${esc(t.p100)}</span></div>`;
}

const sourceLine = (g: ThemeGap) => {
  const f = g.stance.fonte;
  const title = f.url ? `<a href="${esc(f.url)}" target="_blank" rel="noopener noreferrer">${esc(f.titulo)}</a>` : esc(f.titulo);
  const kind = g.stance.s ? "suspende o juízo" : g.stance.pessoal ? "leitura debatida" : g.stance.tipo === "explicita" ? "posição explícita" : "leitura reconstruída";
  return `${title}${f.local ? `, ${esc(f.local.split(";")[0])}` : ""} · ${kind}`;
};

// Adendo das leituras debatidas que o logos escolheu (decisão do autor, 10/11/2026). Abre ao tocar, sem JS
export const personalNote = (name: string) =>
  `<details class="pessoal"><summary><i aria-hidden="true">i</i>Interpretação do logos</summary><p>Os estudiosos discordam sobre o que ${esc(name)} pensava aqui, e nenhuma leitura é a mais aceita. Mostramos a que nos parece mais sensata.</p></details>`;

// Um tema lado a lado, com a justificativa da pesquisa
function gapCard(g: ThemeGap, name: string, apart = false): string {
  return `
  <li class="card${apart ? " res-why-apart" : ""}">
    ${apart ? `<span class="eyebrow">Onde vocês se afastam</span>` : ""}
    <p class="res-axis-q">${esc(THESIS[g.theme].name)}</p>
    ${themeScale(g.theme, g.you, { name, value: g.them })}
    <div class="bres-keys"><span><i class="key"></i>Você</span><span><i class="key is-them"></i>${esc(name)}</span></div>
    ${g.stance.porque ? `<p class="res-source">${esc(g.stance.porque)} <span>${sourceLine(g)}</span></p>` : ""}
    ${g.stance.pessoal ? personalNote(name) : ""}
  </li>`;
}

// Constelação: uma estrela por tema, as da mesma frente ligadas. Para fora, mais perto da
// tese da direita do tema (polo 100); no anel do meio, você ficou no meio ou disse "não sei".
function constellation(profile: Profile): string {
  const R = 150;
  // Cada frente ocupa 1/8 do círculo, seja qual for o número de temas; os temas se espalham dentro dela
  const F = THEMES_BY_BRANCH.length;
  const slice = (Math.PI * 2) / F;
  const start = -Math.PI / 2 - slice / 2;
  // Um pequeno deslocamento fixo por tema, para as estrelas não ficarem alinhadas (sempre o mesmo para o mesmo tema)
  const hash = (s: string) => {
    let h = 2166136261;
    for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
    h = Math.imul(h ^ (h >>> 13), 0x5bd1e995);
    return ((h ^ (h >>> 15)) >>> 0) / 4294967296;
  };
  const angOf = (f: number, j: number, m: number, t: string) =>
    start + f * slice + slice * (m === 1 ? 0.5 : 0.12 + (0.76 * j) / (m - 1)) + (hash(t) - 0.5) * slice * 0.1;
  const pt = (a: number, r: number) => [Math.cos(a) * r, Math.sin(a) * r].map((x) => +x.toFixed(1));
  // As estrelas ficam na faixa do meio do céu (de 34% a 84% do raio): "concordo" e "discordo" não grudam na borda
  const rad = (v: number, t: string) => R * (0.34 + 0.5 * ((v + 1) / 2) + (hash(t + "r") - 0.5) * 0.08);
  // Tamanho: maior onde a pessoa respondeu "totalmente", menor onde ficou no meio; o tema mais forte é dourado
  const size = (t: string, v: number) => (themeWeight(profile, t) > 1 ? 4 : Math.abs(v) < 0.2 ? 2.2 : 3);
  const strongest = THEMES_BY_BRANCH.flatMap((b) => b.themes)
    .filter((t) => profile[t] !== null && themeWeight(profile, t) > 1)
    .sort((a, b) => Math.abs(profile[b]!) - Math.abs(profile[a]!))[0];
  // Céu de fundo: estrelinhas menores e mais apagadas, só dentro do círculo, sempre nas mesmas posições (não dependem das respostas)
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  let faint = "";
  for (let i = 0; i < 46; i++) {
    const [x, y] = pt(rnd() * Math.PI * 2, Math.sqrt(rnd()) * (R - 6));
    faint += `<circle class="bres-faint" cx="${x}" cy="${y}" r="${(0.6 + rnd()).toFixed(1)}" style="opacity:${(0.3 + rnd() * 0.3).toFixed(2)}"/>`;
  }
  const rings = [0.5, 1].map((k) => `<circle class="bres-ring${k === 1 ? " is-outer" : ""}" r="${R * k}"/>`).join("");
  let lines = "", stars = "", labels = "";
  THEMES_BY_BRANCH.forEach((b, f) => {
    const m = b.themes.length;
    const pts = b.themes.map((t, j) => ({ t, a: angOf(f, j, m, t), v: profile[t] })).filter((p) => p.v !== null).map((p) => ({ ...p, xy: pt(p.a, rad(p.v!, p.t)) }));
    if (pts.length > 1) lines += `<polyline class="bres-link" points="${pts.map((p) => p.xy.join(",")).join(" ")}"/>`;
    stars += pts.map((p) => { const s = size(p.t, p.v!); return `<g class="bres-star${p.t === strongest ? " is-gold" : ""}"><circle class="bres-glow" cx="${p.xy[0]}" cy="${p.xy[1]}" r="${(s * 2.4).toFixed(1)}"/><circle cx="${p.xy[0]}" cy="${p.xy[1]}" r="${s}"/><title>${esc(THESIS[p.t].name)}</title></g>`; }).join("");
    const [x, y] = pt(start + (f + 0.5) * slice, R + 22);
    const anchor = Math.abs(x) < 10 ? "middle" : x > 0 ? "start" : "end";
    labels += `<text class="rosa-label" x="${x}" y="${y}" text-anchor="${anchor}" dominant-baseline="middle">${esc(short(b.branch))}</text>`;
  });
  const caption = "Cada estrela é um tema; as da mesma frente se ligam. Para fora: mais perto da frase da direita.";
  return `
  <figure class="rosa bres-sky">
    <svg viewBox="-262 -196 524 392" role="img" aria-label="Sua constelação nos 27 temas. ${esc(caption)}">
      ${labels}<g class="bres-faint-sky" aria-hidden="true">${faint}</g>${rings}<g class="rosa-data">${lines}${stars}</g>
    </svg>
    <figcaption><span class="rosa-tag">Sua constelação</span><span>${esc(caption)}</span></figcaption>
  </figure>`;
}

// Ideias centrais: a frase famosa e as três ideias pelas quais o filósofo é mais lembrado, com a obra.
// Não dependem dos temas do teste (decisão do autor, 09/11/2026): a comparação com a pessoa fica nas
// seções de baixo. Texto do site em data/ideias.json.
const IDEIAS = ideias as Record<string, { ideia: string; fonte: string }[]>;

function ideasBox(p: { id: string; idea: string; ideaNote?: string; ideaParaphrase?: boolean }): string {
  const central = IDEIAS[p.id] ?? [];
  const quote = `${p.idea}${p.ideaNote ? `<small>${p.ideaNote}</small>` : ""}`;
  if (!central.length) return `<p class="res-idea"><span>${p.ideaParaphrase ? "Ideia central, em paráfrase" : "Ideia central"}</span>${quote}</p>`;
  return `
  <div class="res-idea bres-ideas">
    <span>Ideias centrais</span>
    <p class="bres-quote">${quote}</p>
    <ul>${central.map((c) => `<li>${esc(c.ideia)}<small>${esc(c.fonte)}</small></li>`).join("")}</ul>
  </div>`;
}

function hero(m: Match, tie: Match | undefined, profile: Profile): string {
  const p = m.philosopher;
  return `
  <section class="res-hero">
    <div class="res-hero-text">
      <span class="eyebrow">Suas respostas se aproximam de</span>
      <h1>${esc(p.name)}</h1>
      <p class="res-match">Vocês concordam em <b>${m.same} de ${m.firm} temas</b> · ${esc(p.dates)} · ${esc(p.origin)}</p>
      ${tie ? `<p class="res-ties">Empatado com <strong>${esc(tie.philosopher.name)}</strong>. Os dois pensam parecido com você na mesma medida.</p>` : ""}
      <p class="lead">${esc(p.bio)}</p>
      ${p.intro ? `<p class="res-intro">${p.intro}</p>` : ""}
      ${ideasBox(p)}
    </div>
    <div class="res-hero-rosa">${constellation(profile)}</div>
  </section>`;
}

const divider = `<div class="res-divider">${meandro()}</div>`;

export function resultPage(profile: Profile, ranked: Match[], reviewed: number): string {
  const eligible = ranked.filter((m) => m.eligible);
  const [top, ...rest] = eligible;
  const tie = rest[0] && Math.abs(rest[0].z - top.z) < 0.05 ? rest[0] : undefined;
  const name = top.philosopher.name;
  const gaps = themeGaps(profile, top.philosopher.id);
  const firm = gaps.filter((g) => !g.stance.s);
  const together = firm.filter((g) => g.gap / 2 <= 0.25).slice(0, 4);
  const apart = [...firm].reverse().find((g) => g.gap / 2 >= 0.5);
  const close = rest.slice(0, 6);
  const books = [top, ...rest.slice(0, 2)].filter((m) => OBRAS[m.philosopher.id]);
  // Filósofos com poucos temas documentados: não disputam o primeiro lugar, mas aparecem quando
  // concordam com a pessoa na maior parte do que têm (pelo menos 8 temas em comum)
  const alike = ranked
    .filter((m) => m.short && m.compared >= 8)
    .map((m) => ({ m, same: m.same, total: m.firm }))
    .filter((a) => a.total && a.same / a.total >= 0.6)
    .slice(0, 3);
  const nemesis = eligible.at(-1)!;
  const nemesisGaps = themeGaps(profile, nemesis.philosopher.id).filter((g) => !g.stance.s).reverse().slice(0, 2);
  const answered = THEMES_BY_BRANCH.flatMap((b) => b.themes).filter((t) => profile[t] !== null);
  const undocumented = answered.filter((t) => !stanceOf(top.philosopher.id, t)).map((t) => THESIS[t].name.toLowerCase());

  // Filósofos do mesmo lado da pessoa num tema, os mais próximos primeiro
  const sameSide = (t: string, v: number | null) => {
    if (v === null || Math.abs(v) < 0.15) return [];
    return PHILOSOPHERS.map((p) => ({ p, pos: positionOf(p.id, t) }))
      .filter(({ pos }) => pos !== null && pos * v > 0)
      .sort((a, b) => Math.abs(a.pos! - v) - Math.abs(b.pos! - v))
      .slice(0, 3)
      .map(({ p }) => p.name);
  };

  return `
  ${hero(top, tie, profile)}
  ${divider}

  <section class="res-section">
    <div class="section-head">
      <span class="eyebrow">Por que ${esc(name)}</span>
      <h2>Onde vocês pensam parecido</h2>
    </div>
    <ul class="res-why">
      ${together.map((g) => gapCard(g, name)).join("")}
      ${apart ? gapCard(apart, name, true) : ""}
    </ul>
  </section>

  ${currentSection(top.philosopher.id, name)}

  ${divider}

  <section class="res-section">
    <div class="section-head">
      <span class="eyebrow">Também pensam como você</span>
      <h2>Outros filósofos próximos</h2>
      <p class="muted">Em quantos dos temas comparados vocês estão do mesmo lado.</p>
    </div>
    <ul class="res-close">
      ${close
        .map(
          (c) => `
        <li class="card">
          ${avatar(c.philosopher.name, 48)}
          <div>
            <strong>${esc(c.philosopher.name)}</strong>
            <span class="muted">${esc(c.philosopher.dates)}</span>
            <div class="meter"><span style="width:${share(c)}%"></span></div>
          </div>
          <b>${c.same}/${c.firm}</b>
        </li>`,
        )
        .join("")}
    </ul>
  </section>
  ${
    alike.length
      ? `${divider}
  <section class="res-section">
    <div class="section-head">
      <span class="eyebrow">Com poucas opiniões registradas</span>
      <h2>Quem também pensaria como você</h2>
      <p class="muted">Estes filósofos têm posição documentada em poucos dos 27 temas. Com tão poucos temas a comparação fica instável, por isso eles não disputam o primeiro lugar. Mas, no que deixaram registrado, concordam com você na maior parte.</p>
    </div>
    <ul class="res-close">
      ${alike
        .map(
          ({ m, same, total }) => `
        <li class="card">
          ${avatar(m.philosopher.name, 48)}
          <div>
            <strong>${esc(m.philosopher.name)}</strong>
            <span class="muted">${esc(m.philosopher.dates)} · concordam em ${same} de ${total} temas</span>
            ${m.agree[0] ? `<span class="bres-alike">“${esc(m.agree[0].thesis)}”</span>` : ""}
          </div>
        </li>`,
        )
        .join("")}
    </ul>
  </section>`
      : ""
  }

  ${divider}

  <section class="res-section">
    <div class="section-head">
      <span class="eyebrow">Livros para começar</span>
      <h2>Uma obra de cada filósofo próximo</h2>
    </div>
    <div class="res-books">
      ${books
        .map((b) => {
          const o = OBRAS[b.philosopher.id];
          const ed = [o.editora, o.ano].filter(Boolean).join(", ");
          return `
        <article class="card book">
          <div class="book-spine"><span>${esc(o.titulo.split(":")[0])}</span></div>
          <div>
            <h3>${esc(o.titulo)}</h3>
            <p class="muted">${esc(o.autor)}${ed ? ` · ${o.url ? `<a href="${esc(o.url)}" target="_blank" rel="noopener noreferrer">${esc(ed)}</a>` : esc(ed)}` : ""}</p>
            <p>${esc(o.porque)}</p>
          </div>
        </article>`;
        })
        .join("")}
    </div>
  </section>

  ${divider}

  <section class="res-section">
    <div class="section-head">
      <span class="eyebrow">Seu oposto</span>
      <h2>Quem mais discorda de você nos temas comparados</h2>
    </div>
    <article class="card res-person res-nemesis">
      <div class="res-person-head">
        ${avatar(nemesis.philosopher.name, 72)}
        <div>
          <h3>${esc(nemesis.philosopher.name)}</h3>
          <p class="muted">${esc(nemesis.philosopher.dates)} · ${esc(nemesis.philosopher.origin)}</p>
          <p class="muted">Vocês discordam em <b>${nemesis.opposed} de ${nemesis.firm} temas</b></p>
        </div>
      </div>
      <p>${esc(nemesis.philosopher.bio)}</p>
      ${ideasBox(nemesis.philosopher)}
    </article>
    <ul class="res-why res-why-nemesis">
      ${nemesisGaps.map((g) => gapCard(g, nemesis.philosopher.name)).join("")}
    </ul>
  </section>

  ${divider}

  <section class="res-section">
    <div class="section-head">
      <span class="eyebrow">Seu perfil completo</span>
      <h2>Onde você está em cada tema</h2>
      <p class="lead">Em cada régua, a frase da esquerda e a da direita são os dois lados do tema. O ponto é você; embaixo, os filósofos mais próximos do seu lado.</p>
    </div>
    ${THEMES_BY_BRANCH.map(
      (b) => `
      <h3 class="res-branch">${esc(b.branch)}</h3>
      <div class="res-profile">
        ${b.themes
          .map((t) => {
            const v = profile[t];
            const side = sameSide(t, v);
            return `
          <article class="card res-axis">
            <p class="res-axis-q">${esc(THESIS[t].entry)}</p>
            ${v === null ? `<p class="muted">Sem resposta neste tema.</p>` : themeScale(t, v)}
            ${
              side.length
                ? `<div class="res-axis-side"><span>Do seu lado</span><ul>${side.map((n) => `<li>${avatar(n, 26)}${esc(n)}</li>`).join("")}</ul></div>`
                : v !== null && Math.abs(v) < 0.15
                  ? `<p class="muted">Você ficou no meio.</p>`
                  : v !== null
                    ? `<p class="muted">Nenhum dos 20 filósofos do teste tem posição documentada do seu lado neste tema.</p>`
                    : ""
            }
          </article>`;
          })
          .join("")}
      </div>`,
    ).join("")}
  </section>

  ${divider}

  <section class="res-section res-closing">
    <div class="section-head">
      <span class="eyebrow">Como chegamos a este resultado</span>
    </div>
    <div class="res-coverage">
      <p>Comparamos <strong>${top.compared} temas</strong>: só aqueles em que você respondeu e há uma posição de ${esc(name)} documentada na pesquisa, com obra e trecho. Concordar, aqui, quer dizer estar do mesmo lado do tema. A ordem dos filósofos não é só essa contagem: a conta também corrige a vantagem de quem tem poucos temas documentados, que por acaso concorda com mais gente. É um índice do site, não uma medida científica. A lista de filósofos cresce conforme a pesquisa avança; se você abrir este link no futuro, o resultado pode incluir nomes novos.</p>
      <p class="muted">Algumas posições são leituras debatidas entre os estudiosos. Nesses casos, o logos escolheu a interpretação que lhe parece mais sensata e a marcou como "Interpretação do logos".</p>
      ${
        undocumented.length
          ? `<details class="bres-more"><summary>Em ${undocumented.length} ${undocumented.length === 1 ? "tema" : "temas"} não há posição documentada de ${esc(name)}</summary><p class="muted">${esc(undocumented.join("; "))}.</p></details>`
          : ""
      }
      ${reviewed ? `<p class="muted">Nos ${reviewed === 1 ? "tema" : `${reviewed} temas`} em que você deu duas opiniões, a conta usou só a que você escolheu.</p>` : ""}
    </div>
  </section>`;
}

// A corrente de pensamento do filósofo: o nome, a relação dele com ela e, quando a pesquisa trouxer,
// o que ela defende. Quem não tem corrente definida não ganha uma: o texto diz por quê.
function currentSection(id: string, name: string): string {
  const c = CORRENTES[id];
  if (!c) return "";
  const role = c.grupo === "escola" ? `${name} fez parte desta corrente` : c.grupo === "fundador" ? `Corrente que nasceu com ${name}` : "";
  const source = c.fontes.map((f) => (f.url ? `<a href="${esc(f.url)}" target="_blank" rel="noopener noreferrer">${esc(f.titulo)}</a>` : esc(f.titulo))).join("; ");
  return `
  ${divider}

  <section class="res-section">
    <div class="section-head">
      <span class="eyebrow">Corrente de pensamento</span>
      <h2>${c.nome ? esc(c.nome) : "Sem corrente definida"}</h2>
      ${role ? `<p class="muted">${esc(role)}</p>` : ""}
    </div>
    <div class="card bres-current">
      <p>${esc(c.texto)}</p>
      ${c.defende?.length ? `<h3>O que defende</h3><ul>${c.defende.map((d) => `<li>${esc(d)}</li>`).join("")}</ul>` : ""}
      <p class="muted bres-current-src">${c.fontes.length > 1 ? "Fontes" : "Fonte"}: ${source}</p>
    </div>
  </section>`;
}
