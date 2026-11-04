// Funções que devolvem HTML: usadas tanto no build (exemplo da home)
// quanto no navegador (página de resultado).
import { AXES, THEMES, DIM_BY_ID, type Dimension, type DimId } from "../data/axes";
import { PHILOSOPHERS, PHILOSOPHER_BY_ID, type Philosopher, type Status } from "../data/philosophers";
import { SCHOOL_BY_ID } from "../data/schools";
import type { Example, DocumentedExample, Question } from "../data/questions";
import { compare, nearTies, opposite, rankPhilosophers, rankSchools, stanceLabel, type Match, type Profile } from "./score";

export function initials(name: string): string {
  const parts = name.replace(/^(Santo|São)\s+/, "").split(/\s+/).filter((w) => !/^(de|da|do|dos|das)$/i.test(w));
  const first = parts[0]?.[0] ?? "";
  const last = parts.length > 1 ? parts[parts.length - 1][0] : (parts[0]?.[1] ?? "");
  return (first + last).toUpperCase();
}

export function avatar(name: string, size = 44): string {
  return `<span class="avatar" style="--size:${size}px" aria-hidden="true">${initials(name)}</span>`;
}

// Régua de concordância: o tracejado do meio é o equilíbrio. Recebe a sua
// posição e, se houver, a de um filósofo, para comparar na mesma linha.
export function scale(you: number | null, them?: { name: string; value: number | null }): string {
  const at = (v: number) => `${(((v + 1) / 2) * 100).toFixed(1)}%`;
  const label = [`Você: ${stanceLabel(you)}`, them ? `${them.name}: ${stanceLabel(them.value)}` : ""].filter(Boolean).join("; ");
  // Sozinha (sem filósofo), a régua pinta do meio até você: azul se discorda, ouro se concorda
  const fill =
    !them && you !== null && you !== 0
      ? `<span class="scale-fill ${sideOf(you)}" style="left:${at(Math.min(you, 0))};right:${(100 - parseFloat(at(Math.max(you, 0)))).toFixed(1)}%"></span>`
      : "";
  return `
  <div class="scale" role="img" aria-label="${label}">
    ${fill}
    <span class="scale-mid"></span>
    ${them && them.value !== null ? `<span class="scale-dot is-them" style="left:${at(them.value)}"></span>` : ""}
    ${you !== null ? `<span class="scale-dot${them ? "" : ` ${sideOf(you)}`}" style="left:${at(you)}"></span>` : ""}
  </div>
  <div class="axis-row-poles"><span>Discorda</span><span>Concorda</span></div>`;
}

const sideOf = (v: number | null) => (v === null || v === 0 ? "is-mid" : v < 0 ? "is-against" : "is-for");

export function axisRow(dim: Dimension, value: number | null): string {
  return `
  <div class="axis-row">
    <div class="axis-row-head">
      <strong>${dim.name}</strong>
      <span class="${sideOf(value)}">${stanceLabel(value)}</span>
    </div>
    ${scale(value)}
  </div>`;
}

// Filósofos mais próximos de uma posição num único tema
export function closestOnAxis(dim: Dimension, value: number | null, profile: Profile, n = 3): Philosopher[] {
  if (value === null) return [];
  return PHILOSOPHERS.filter((p) => {
    const position = p.position[dim.id];
    // Com pouca cobertura, o autor mais próximo ainda pode estar no extremo
    // oposto. Não o apresente como alguém "do seu lado".
    return position !== null && (value === 0 ? position === 0 : position * value > 0);
  })
    .sort((a, b) => {
      const d = Math.abs(a.position[dim.id]! - value) - Math.abs(b.position[dim.id]! - value);
      return d !== 0 ? d : compare(profile, b.position).match - compare(profile, a.position).match;
    })
    .slice(0, n);
}

const escapeText = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function exampleItem(ex: Example | DocumentedExample): string {
  const p = ex.id ? PHILOSOPHER_BY_ID[ex.id] : undefined;
  const name = p?.name ?? ex.name;
  const source = "evidence" in ex ? `<p><a href="${escapeText(ex.evidence.url)}" target="_blank" rel="noopener noreferrer">${escapeText(ex.evidence.title)} · ${escapeText(ex.evidence.locator)}</a></p>` : "";
  return `
  <li class="example">
    ${avatar(name, 34)}
    <div><strong>${name}</strong>${p || ex.character ? "" : ` <span class="muted">fora do catálogo</span>`}<p>${ex.note.charAt(0).toUpperCase() + ex.note.slice(1)}</p>${source}</div>
  </li>`;
}

// Um contra-argumento não exige inventar um filósofo que o defenda.
// A explicação vem do Markdown de conteúdo, já escapada pelo gerador.
export function exampleSide(side: Question["sides"][number]): string {
  return side.people.length ? side.people.map(exampleItem).join("") : `<li>${side.explanation ?? "Sem atribuição individual verificada neste lado."}</li>`;
}

// Rosa das 12 afirmações. O círculo tracejado é o equilíbrio: para fora, concorda com
// a afirmação (o rótulo da ponta); para dentro, discorda. Sem resposta fica no tracejado.
const rosaAngle = (i: number) => (i / AXES.length) * Math.PI * 2 - Math.PI / 2;
const rosaAt = (i: number, r: number) => [Math.cos(rosaAngle(i)) * r, Math.sin(rosaAngle(i)) * r].map((n) => +n.toFixed(1));
const rosaRadius = (R: number, v: number | null) => R * (0.12 + 0.88 * (((v ?? 0) + 1) / 2));

function rosaBase(position: Record<string, number | null>, R: number): string {
  const rings = `<circle class="rosa-ring" r="${R}"/><circle class="rosa-mid" r="${rosaRadius(R, 0)}"/>`;
  const spokes = AXES.map((_, i) => {
    const [x, y] = rosaAt(i, R);
    return `<line class="rosa-spoke" x1="0" y1="0" x2="${x}" y2="${y}"/>`;
  }).join("");
  const points = AXES.map((a, i) => rosaAt(i, rosaRadius(R, position[a.id])).join(",")).join(" ");
  return `${rings}${spokes}<g class="rosa-data"><polygon class="rosa-shape" points="${points}"/>`;
}

export function rosa(profile: Profile, tag: string, caption: string): string {
  const R = 150;
  const labels = AXES.map((a, i) => {
    const [x, y] = rosaAt(i, R + 24);
    const anchor = Math.abs(x) < 4 ? "middle" : x > 0 ? "start" : "end";
    return `<text class="rosa-label" x="${x}" y="${y}" text-anchor="${anchor}" dominant-baseline="middle">${a.short}</text>`;
  }).join("");
  const dots = AXES.map((a, i) => {
    const [x, y] = rosaAt(i, rosaRadius(R, profile[a.id]));
    return `<circle class="rosa-dot${profile[a.id] === null ? " is-empty" : ""}" cx="${x}" cy="${y}" r="4.5"/>`;
  }).join("");
  const label = `${tag}: ${caption.replace(/<[^>]+>/g, "")}`;
  return `
  <figure class="rosa">
    <svg viewBox="-268 -200 536 400" role="img" aria-label="${label}">
      ${labels}${rosaBase(profile, R)}${dots}</g>
    </svg>
    <figcaption><span class="rosa-tag">${tag}</span><span>${caption}</span></figcaption>
  </figure>`;
}

// Versão pequena, sem nomes, para comparar escolas lado a lado
export function rosaMini(position: Record<string, number | null>): string {
  return `<svg class="rosa-mini" viewBox="-44 -44 88 88" aria-hidden="true">${rosaBase(position, 40)}</g></svg>`;
}

// Faixa grega (meandro), usada como ornamento
export function meandro(width = 180, repeats = 12): string {
  const w = repeats * 12;
  let d = "M0 10";
  for (let x = 0; x < w; x += 12) d += ` L${x} 10 L${x} 2 L${x + 8} 2 L${x + 8} 7 L${x + 4} 7 L${x + 4} 5`;
  d += ` L${w} 10`;
  return `<svg class="meandro" viewBox="-1 0 ${w + 2} 12" width="${width}" aria-hidden="true"><path d="${d}"/></svg>`;
}


const STATUS_LABEL: Record<Status, string> = {
  explicita: "posição explícita",
  reconstruida: "posição reconstruída",
  disputada: "leitura disputada",
  "nao-documentada": "não documentada",
  "nao-aplicavel": "não aplicável",
};

interface Gap {
  dim: Dimension;
  you: number;
  them: number;
  gap: number;
}

// Temas comparados com um filósofo, do mais parecido ao mais diferente
function gaps(profile: Profile, m: Match<Philosopher>): Gap[] {
  return m.compared
    .map((id) => ({ dim: DIM_BY_ID[id], you: profile[id]!, them: m.item.position[id]!, gap: Math.abs(profile[id]! - m.item.position[id]!) }))
    .sort((x, y) => x.gap - y.gap);
}

// Um tema lado a lado, com a justificativa do dossiê
function gapCard(g: Gap, p: Philosopher, apart = false): string {
  const s = p.stance[g.dim.id];
  return `
  <li class="card${apart ? " res-why-apart" : ""}">
    ${apart ? `<span class="eyebrow">Onde vocês se afastam</span>` : ""}
    <p class="res-axis-q">${g.dim.name}</p>
    ${scale(g.you, { name: p.name, value: g.them })}
    <p class="res-legend"><span class="key"></span><strong>Você:</strong> ${stanceLabel(g.you)}</p>
    <p class="res-legend"><span class="key is-them"></span><strong>${p.name}:</strong> ${stanceLabel(g.them)}</p>
    <p class="res-source">${s.why} <span>${s.source} · ${STATUS_LABEL[s.status]}</span></p>
  </li>`;
}

// Destaque de um filósofo no topo do resultado
function heroSlide(m: Match<Philosopher>, eyebrow = "Suas respostas se aproximam de"): string {
  return `
      <span class="eyebrow">${eyebrow}</span>
      <h1>${m.item.name}</h1>
      <p class="res-school-tag">${SCHOOL_BY_ID[m.item.school].name}</p>
      <p class="res-match"><b>${Math.round(m.match)}</b> de afinidade nos ${m.compared.length} temas comparados · ${m.item.dates} · ${m.item.origin}</p>
      <p class="lead">${m.item.bio}</p>
      ${m.item.intro ? `<p class="res-intro">${m.item.intro}</p>` : ""}
      ${ideaBox(m.item)}`;
}

export function ideaBox(p: Philosopher): string {
  const label = p.ideaParaphrase ? "Ideia central, em paráfrase" : "Ideia central";
  return `<p class="res-idea"><span>${label}</span>${p.idea}${p.ideaNote ? `<small>${p.ideaNote}</small>` : ""}</p>`;
}

// Empate: um filósofo por vez, lado a lado, passando com o dedo ou pelas setas.
// Os botões são ligados em resultado.astro; sem script, a rolagem lateral basta.
function heroTies(all: Match<Philosopher>[]): string {
  const n = all.length;
  return `
    <div class="res-hero-text res-tie" data-tie>
      <div class="res-tie-nav">
        <button class="res-tie-arrow" type="button" data-tie-prev aria-label="Filósofo anterior" disabled>‹</button>
        <span class="res-tie-count" aria-live="polite"><b data-tie-at>1</b> de ${n}</span>
        <button class="res-tie-arrow" type="button" data-tie-next aria-label="Próximo filósofo">›</button>
        <span class="res-tie-hint" data-tie-hint>Empate! Veja ${n === 2 ? "o outro" : "os outros"} →</span>
      </div>
      <div class="res-tie-track" data-tie-track tabindex="0" aria-label="Filósofos empatados">
        ${all.map((m, i) => `<article class="res-tie-slide" aria-label="${i + 1} de ${n}: ${m.item.name}">${heroSlide(m, i === 0 ? "Suas respostas se aproximam de" : "Suas respostas também se aproximam de")}</article>`).join("")}
      </div>
    </div>`;
}

const names = (ids: DimId[]) => ids.map((id) => DIM_BY_ID[id].name.toLowerCase()).join("; ");

// Página completa de resultado: o filósofo mais próximo é o destaque, e o resto
// (porquê, cobertura, escola, filósofos parecidos, livros, oposto, perfil) vem embaixo.
// `asked` são os temas que o formato respondido pergunta: o Diálogo não mostra os do Ensaio.
export function resultPage(profile: Profile, asked: Set<DimId>): string {
  const phil = rankPhilosophers(profile);
  const top = phil[0];
  const ties = nearTies(phil);
  const nemesis = opposite(phil);
  const close = phil.slice(1 + ties.length).filter((m) => m.eligible).slice(0, 6);
  const books = [top, ...ties, ...close].slice(0, 3);
  const branches = [...new Set(AXES.map((a) => a.branch))];
  const school = SCHOOL_BY_ID[top.item.school];
  const schoolmates = school.members.filter((m) => m.id !== top.item.id);
  const otherSchools = rankSchools(profile).filter((s) => s.item.id !== school.id).slice(0, 3);
  const tieSchools = ties.filter((t) => t.item.school !== school.id);

  const compared = gaps(profile, top);
  const close3 = compared.filter((c) => c.gap <= 0.4).slice(0, 3);
  const together = close3.length ? close3 : compared.slice(0, 2);
  const apart = compared[compared.length - 1];

  const dims = (Object.keys(profile) as DimId[]).filter((id) => asked.has(id));
  const unanswered = dims.filter((id) => profile[id] === null);
  const undocumented = dims.filter((id) => profile[id] !== null && top.item.position[id] === null);

  const nemesisGaps = nemesis ? gaps(profile, nemesis).reverse().slice(0, 2) : [];
  const groups = [
    ...branches.map((br) => ({ title: br, dims: AXES.filter((a) => a.branch === br) as Dimension[] })),
    { title: "Outros temas", dims: THEMES.filter((t) => asked.has(t.id)) as Dimension[] },
  ];

  return `
  <section class="res-hero">
    ${ties.length ? heroTies([top, ...ties]) : `<div class="res-hero-text">${heroSlide(top)}</div>`}
    <div class="res-hero-rosa">${rosa(profile, "Seu perfil nas 12 afirmações", "Fora do círculo tracejado, você concorda com a afirmação da ponta. Dentro, discorda.")}</div>
  </section>

  <div class="res-divider">${meandro()}</div>

  <section class="res-section">
    <div class="section-head">
      <span class="eyebrow">Por que ${top.item.name}</span>
      <h2>Onde vocês pensam parecido</h2>
    </div>
    <ul class="res-why">
      ${together.map((g) => gapCard(g, top.item)).join("")}
      ${apart && apart.gap >= 0.5 ? gapCard(apart, top.item, true) : ""}
    </ul>
    <div class="res-coverage">
      <p>Comparamos <strong>${top.compared.length} temas, em ${top.areas} áreas</strong>: só aqueles em que você respondeu e há uma posição documentada de ${top.item.name} (recorte: ${top.item.recorte}). A afinidade é um índice do site, não uma porcentagem da obra. O ajuste de cobertura reduz a influência de comparações com poucos temas, mas não elimina as limitações da documentação nem torna a afinidade uma medida científica.</p>
      ${undocumented.length ? `<p class="muted">Sem posição documentada de ${top.item.name}: ${names(undocumented)}.</p>` : ""}
      ${unanswered.length ? `<p class="muted">Ficaram sem resposta ("não sei" ou "não entendi"): ${names(unanswered)}.</p>` : ""}
    </div>
    ${
      ties.length
        ? `
    <h3 class="res-branch">O que você tem em comum com ${ties.map((t) => t.item.name).join(" e ")}</h3>
    <ul class="res-why">
      ${ties.map((t) => gapCard(gaps(profile, t)[0], t.item)).join("")}
    </ul>`
        : ""
    }
  </section>

  <div class="res-divider">${meandro()}</div>

  <section class="res-section">
    <div class="section-head">
      <span class="eyebrow">Escola e linha de pensamento</span>
      <h2>${school.name}</h2>
      <p class="muted">${school.era}</p>
    </div>
    <div class="res-school">
      <p class="lead">${school.description}</p>
      ${
        schoolmates.length
          ? `<p class="res-members">Também nessa escola: ${schoolmates.map((m) => `<strong>${m.name}</strong>`).join(", ")}</p>`
          : ""
      }
      ${
        tieSchools.length
          ? `<p class="res-members">Empatado com ${top.item.name}: ${tieSchools.map((t) => `<strong>${t.item.name}</strong>, ${SCHOOL_BY_ID[t.item.school].name.toLowerCase()}`).join("; ")}.</p>`
          : ""
      }
    </div>
    <h3 class="res-branch">Outras linhas de pensamento próximas</h3>
    <ul class="res-schools">
      ${otherSchools
        .map(
          (s) => `
        <li class="card">
          <div class="res-schools-head"><strong>${s.item.name}</strong><b>${Math.round(s.match)}</b></div>
          <p class="muted">${s.item.description}</p>
        </li>`,
        )
        .join("")}
    </ul>
  </section>

  <div class="res-divider">${meandro()}</div>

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
          ${avatar(c.item.name, 48)}
          <div>
            <strong>${c.item.name}</strong>
            <span class="muted">${SCHOOL_BY_ID[c.item.school].name} · ${c.compared.length} temas comparados</span>
            <div class="meter"><span style="width:${Math.round(c.match)}%"></span></div>
          </div>
          <b>${Math.round(c.match)}</b>
        </li>`,
        )
        .join("")}
    </ul>
  </section>

  <div class="res-divider">${meandro()}</div>

  <section class="res-section">
    <div class="section-head">
      <span class="eyebrow">Livros recomendados</span>
      <h2>Uma obra de cada filósofo compatível</h2>
    </div>
    <div class="res-books">
      ${books
        .map(
          (b) => `
        <article class="card book">
          <div class="book-spine"><span>${b.item.book.title}</span></div>
          <div>
            <h3>${b.item.book.title}</h3>
            <p class="muted">${b.item.book.author ?? b.item.name} · ${b.item.book.year}</p>
            <p>${b.item.book.note}</p>
          </div>
        </article>`,
        )
        .join("")}
    </div>
  </section>
  ${
    nemesis
      ? `
  <div class="res-divider">${meandro()}</div>

  <section class="res-section">
    <div class="section-head">
      <span class="eyebrow">Seu oposto</span>
      <h2>Quem mais discorda de você nos temas comparados</h2>
    </div>
    <article class="card res-person res-nemesis">
      <div class="res-person-head">
        ${avatar(nemesis.item.name, 72)}
        <div>
          <h3>${nemesis.item.name}</h3>
          <p class="muted">${nemesis.item.dates} · ${nemesis.item.origin}</p>
        </div>
        <span class="res-pct">${Math.round(nemesis.match)}</span>
      </div>
      <p>${nemesis.item.bio}</p>
      ${ideaBox(nemesis.item)}
    </article>
    <ul class="res-why res-why-nemesis">
      ${nemesisGaps.map((g) => gapCard(g, nemesis.item)).join("")}
    </ul>
  </section>`
      : ""
  }

  <div class="res-divider">${meandro()}</div>

  <section class="res-section">
    <div class="section-head">
      <span class="eyebrow">Seu perfil completo</span>
      <h2>Onde você está em cada afirmação</h2>
      <p class="lead">Para cada uma, os filósofos documentados mais próximos que estão no mesmo sentido da sua resposta.</p>
    </div>
    ${groups
      .map(
        (group) => `
      <h3 class="res-branch">${group.title}</h3>
      <div class="res-profile">
        ${group.dims
          .map((d) => {
            const side = closestOnAxis(d, profile[d.id], profile);
            return `
          <article class="card res-axis ${sideOf(profile[d.id])}">
            <p class="res-axis-q">${d.question}</p>
            ${axisRow(d, profile[d.id])}
            ${
              side.length
                ? `
            <div class="res-axis-side">
              <span>Do seu lado</span>
              <ul>${side.map((p) => `<li>${avatar(p.name, 26)}${p.name}</li>`).join("")}</ul>
            </div>`
                : ""
            }
          </article>`;
          })
          .join("")}
      </div>`,
      )
      .join("")}
  </section>`;
}
