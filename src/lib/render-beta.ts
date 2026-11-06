// Página de resultado do beta: mesmo desenho do resultado antigo (render.ts, result.css),
// com os dados da pesquisa nova (27 temas, posições com fonte, uma obra por filósofo).
// Ainda sem escolas: elas vêm da etapa 7 da pesquisa.
import { PHILOSOPHERS } from "../data/philosophers";
import obras from "../data/beta-obras.json";
import { avatar, meandro } from "./render";
import {
  THESIS,
  THEMES_BY_BRANCH,
  positionOf,
  stanceOf,
  themeGaps,
  type BetaMatch,
  type BetaProfile,
  type ThemeGap,
} from "./score-beta";

const OBRAS = obras as Record<string, { titulo: string; autor: string; porque: string; editora: string; ano: string | number; url: string }>;
const esc = (s: string | number) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const pct = (m: { match: number }) => Math.round(m.match);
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
  const kind = g.stance.s ? "suspende o juízo" : g.stance.tipo === "explicita" ? "posição explícita" : "leitura reconstruída";
  return `${title}${f.local ? `, ${esc(f.local.split(";")[0])}` : ""} · ${kind}`;
};

// Um tema lado a lado, com a justificativa da pesquisa
function gapCard(g: ThemeGap, name: string, apart = false): string {
  return `
  <li class="card${apart ? " res-why-apart" : ""}">
    ${apart ? `<span class="eyebrow">Onde vocês se afastam</span>` : ""}
    <p class="res-axis-q">${esc(THESIS[g.theme].name)}</p>
    ${themeScale(g.theme, g.you, { name, value: g.them })}
    <div class="bres-keys"><span><i class="key"></i>Você</span><span><i class="key is-them"></i>${esc(name)}</span></div>
    ${g.stance.porque ? `<p class="res-source">${esc(g.stance.porque)} <span>${sourceLine(g)}</span></p>` : ""}
  </li>`;
}

// Rosa das 8 frentes: a ponta de cada raio é a afinidade com o filósofo naquela frente
// (só temas em que você respondeu e há posição dele). Frente sem comparação fica no
// tracejado, com um anel vazio, para não inventar concordância.
function rosaFronts(profile: BetaProfile, id: string, name: string): string {
  const R = 150;
  const fronts = THEMES_BY_BRANCH.map((b) => {
    const gs = themeGaps(profile, id).filter((g) => THESIS[g.theme].branch === b.branch);
    return { label: short(b.branch), v: gs.length ? 1 - gs.reduce((s, g) => s + g.gap / 2, 0) / gs.length : null, n: gs.length };
  });
  const n = fronts.length;
  const ang = (i: number) => (i / n) * Math.PI * 2 - Math.PI / 2;
  const pt = (i: number, r: number) => [Math.cos(ang(i)) * r, Math.sin(ang(i)) * r].map((x) => +x.toFixed(1));
  const rad = (v: number | null) => R * (0.12 + 0.88 * (v ?? 0.5));
  const spokes = fronts.map((_, i) => `<line class="rosa-spoke" x1="0" y1="0" x2="${pt(i, R)[0]}" y2="${pt(i, R)[1]}"/>`).join("");
  const labels = fronts
    .map((f, i) => {
      const [x, y] = pt(i, R + 24);
      const anchor = Math.abs(x) < 4 ? "middle" : x > 0 ? "start" : "end";
      return `<text class="rosa-label${f.v === null ? " is-empty" : ""}" x="${x}" y="${y}" text-anchor="${anchor}" dominant-baseline="middle">${esc(f.label)}</text>`;
    })
    .join("");
  const points = fronts.map((f, i) => pt(i, rad(f.v)).join(",")).join(" ");
  const dots = fronts
    .map((f, i) => {
      const [x, y] = pt(i, rad(f.v));
      return `<circle class="rosa-dot${f.v === null ? " is-empty" : ""}" cx="${x}" cy="${y}" r="${f.v === null ? 5 : 4.5}"><title>${esc(f.label)}: ${f.v === null ? "sem posição documentada" : `${Math.round(100 * f.v)}% (${f.n} ${f.n === 1 ? "tema" : "temas"})`}</title></circle>`;
    })
    .join("");
  const caption = `Cada ponta é uma frente. Quanto mais longe do centro, mais você concorda com ${name} ali. Anel vazio: frente sem posição documentada de ${name}.`;
  return `
  <figure class="rosa">
    <svg viewBox="-268 -200 536 400" role="img" aria-label="${esc(caption)}">
      ${labels}<circle class="rosa-ring" r="${R}"/><circle class="rosa-mid" r="${rad(0.5)}"/>${spokes}
      <g class="rosa-data"><polygon class="rosa-shape" points="${points}"/>${dots}</g>
    </svg>
    <figcaption><span class="rosa-tag">Você e ${esc(name)}, frente por frente</span><span>${esc(caption)}</span></figcaption>
  </figure>`;
}

// Ideias centrais: a frase famosa e as posições que a pesquisa marcou como centrais nele
function ideasBox(p: { id: string; idea: string; ideaNote?: string; ideaParaphrase?: boolean }): string {
  const rank = (t: string) => {
    const s = stanceOf(p.id, t)!;
    return (s.tipo === "explicita" ? 0 : 2) + (s.c === "alta" ? 0 : 1);
  };
  const central = THEMES_BY_BRANCH.flatMap((b) => b.themes)
    .filter((t) => stanceOf(p.id, t)?.central && typeof stanceOf(p.id, t)?.v === "number")
    .sort((a, b) => rank(a) - rank(b))
    .slice(0, 3)
    .map((t) => (stanceOf(p.id, t)!.v! >= 50 ? THESIS[t].p100 : THESIS[t].p0));
  const quote = `${p.idea}${p.ideaNote ? `<small>${p.ideaNote}</small>` : ""}`;
  if (!central.length) return `<p class="res-idea"><span>${p.ideaParaphrase ? "Ideia central, em paráfrase" : "Ideia central"}</span>${quote}</p>`;
  return `
  <div class="res-idea bres-ideas">
    <span>Ideias centrais</span>
    <p class="bres-quote">${quote}</p>
    <ul>${central.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>
  </div>`;
}

function hero(m: BetaMatch, tie: BetaMatch | undefined, profile: BetaProfile): string {
  const p = m.philosopher;
  return `
  <section class="res-hero">
    <div class="res-hero-text">
      <span class="eyebrow">Suas respostas se aproximam de</span>
      <h1>${esc(p.name)}</h1>
      <p class="res-school-tag">Resultado provisório</p>
      <p class="res-match"><b>${pct(m)}%</b> de afinidade nos ${m.compared} temas comparados · ${esc(p.dates)} · ${esc(p.origin)}</p>
      ${tie ? `<p class="res-ties">Empatado com <strong>${esc(tie.philosopher.name)}</strong>, também com ${pct(tie)}%. Os dois pensam parecido com você na mesma medida.</p>` : ""}
      <p class="lead">${esc(p.bio)}</p>
      ${p.intro ? `<p class="res-intro">${p.intro}</p>` : ""}
      ${ideasBox(p)}
    </div>
    <div class="res-hero-rosa">${rosaFronts(profile, p.id, p.name)}</div>
  </section>`;
}

const divider = `<div class="res-divider">${meandro()}</div>`;

export function betaResultPage(profile: BetaProfile, ranked: BetaMatch[], reviewed: number): string {
  const eligible = ranked.filter((m) => m.eligible);
  const [top, ...rest] = eligible;
  const tie = rest[0] && pct(rest[0]) === pct(top) ? rest[0] : undefined;
  const name = top.philosopher.name;
  const gaps = themeGaps(profile, top.philosopher.id);
  const firm = gaps.filter((g) => !g.stance.s);
  const together = firm.filter((g) => g.gap / 2 <= 0.25).slice(0, 4);
  const apart = [...firm].reverse().find((g) => g.gap / 2 >= 0.5);
  const close = rest.slice(0, 6);
  const books = [top, ...rest.slice(0, 2)].filter((m) => OBRAS[m.philosopher.id]);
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
    <div class="res-coverage">
      <p>Comparamos <strong>${top.compared} temas</strong>: só aqueles em que você respondeu e há uma posição de ${esc(name)} documentada na pesquisa, com obra e trecho. A afinidade é um índice do site, não uma medida científica: ela resume a distância entre as suas respostas e essas posições.</p>
      ${
        undocumented.length
          ? `<details class="bres-more"><summary>Em ${undocumented.length} ${undocumented.length === 1 ? "tema" : "temas"} não há posição documentada de ${esc(name)}</summary><p class="muted">${esc(undocumented.join("; "))}.</p></details>`
          : ""
      }
      ${reviewed ? `<p class="muted">Nos ${reviewed === 1 ? "tema" : `${reviewed} temas`} em que você deu duas opiniões, a conta usou só a que você escolheu.</p>` : ""}
    </div>
  </section>

  ${divider}

  <section class="res-section">
    <div class="section-head">
      <span class="eyebrow">Também pensam como você</span>
      <h2>Outros filósofos próximos</h2>
    </div>
    <ul class="res-close">
      ${close
        .map(
          (c) => `
        <li class="card">
          ${avatar(c.philosopher.name, 48)}
          <div>
            <strong>${esc(c.philosopher.name)}</strong>
            <span class="muted">${esc(c.philosopher.dates)} · ${c.compared} temas comparados</span>
            <div class="meter"><span style="width:${pct(c)}%"></span></div>
          </div>
          <b>${pct(c)}%</b>
        </li>`,
        )
        .join("")}
    </ul>
  </section>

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
        </div>
        <span class="res-pct">${pct(nemesis)}%</span>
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
  </section>`;
}
