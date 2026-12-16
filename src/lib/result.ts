// Página de resultado no Cartaz: uma sequência de telas (<section class="sala">), sem cor;
// resultado.astro alterna coral e azul a partir da primeira (alternarCores, em telas.ts).
// Ordem: o filósofo, as ideias centrais, onde pensam parecido, onde se afastam, a corrente, o mosaico,
// os próximos, os livros, quem mais discorda e o perfil completo.
import { PHILOSOPHERS } from "../data/philosophers";
import obras from "../data/obras.json";
import correntes from "../data/correntes.json";
import ideias from "../data/ideias.json";
import { nomeCurto, generoDe } from "../data/nomes";
import { porQue, seuFilosofo, fechaFrase } from "./textos";
import { montarMosaico } from "./mosaico";
import { desce } from "./html";
import {
  PHILOSOPHER_COUNT,
  THESIS,
  THEMES,
  THEMES_BY_BRANCH,
  positionOf,
  stanceOf,
  themeGaps,
  type RankedMatch as Match,
  type Profile,
  themeWeight,
  type ThemeGap,
} from "./score";

interface CorrenteEntry {
  grupo: "escola" | "fundador" | "sem-escola";
  nome: string | null;
  texto: string;
  defende: string[] | null;
  fontes: { titulo: string; url: string }[];
}

const CORRENTES = correntes as Record<string, CorrenteEntry>;
const OBRAS = obras as Record<string, { titulo: string; autor: string; porque: string; editora: string; ano: string | number; url: string }>;
const esc = (s: string | number) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
// Posição de -1..+1 na régua, de 0 a 100
const pct = (v: number) => ((v + 1) / 2) * 100;
const short = (branch: string) => branch.split(",")[0].split(" e ")[0];

// Régua de um tema: à esquerda a tese do polo 0, à direita a do polo 100. "você" em cima, o filósofo embaixo
function themeScale(theme: string, you: number | null, them?: { name: string; value: number | null }): string {
  const t = THESIS[theme];
  const ponta = (v: number) => (v < 10 ? ' class="a-esq"' : v > 90 ? ' class="a-dir"' : "");
  const ponto = (classe: string, v: number, rotulo: string) =>
    `<span class="pt ${classe}" style="left:${v.toFixed(1)}%"><i${ponta(v)}>${esc(rotulo)}</i></span>`;
  return `
    <div class="regua" role="img" aria-label="${esc(`${t.name}. Esquerda: ${t.p0} Direita: ${t.p100}`)}">
      <div class="linha"><span class="meio"></span>${them && them.value !== null ? ponto("ele", pct(them.value), them.name) : ""}${you !== null ? ponto("voce", pct(you), "você") : ""}</div>
      <div class="polos"><span>${esc(t.p0)}</span><span>${esc(t.p100)}</span></div>
    </div>`;
}

const sourceLine = (g: ThemeGap) => {
  const f = g.stance.fonte;
  const title = f.url ? `<a href="${esc(f.url)}" target="_blank" rel="noopener noreferrer">${esc(f.titulo)}</a>` : esc(f.titulo);
  const kind = g.stance.s ? "Suspende o juízo" : g.stance.pessoal ? "Leitura debatida" : g.stance.tipo === "explicita" ? "Posição explícita" : "Leitura reconstruída";
  return `${fechaFrase(title + (f.local ? `, ${esc(f.local.split(";")[0])}` : ""))} ${kind}.`;
};

// Adendo das leituras debatidas que o logos escolheu
export const personalNote = (name: string) =>
  `<details class="pessoal"><summary><i aria-hidden="true">i</i>Interpretação do logos</summary><p>Os estudiosos discordam sobre o que ${esc(name)} pensava aqui, e nenhuma leitura é a mais aceita. Mostramos a que nos parece mais sensata.</p></details>`;

// A justificativa da pesquisa e a fonte, embaixo de uma régua
const porqueEFonte = (g: ThemeGap, name: string) =>
  `${g.stance.porque ? `<p class="porque">${esc(g.stance.porque)}</p><p class="fonte">${sourceLine(g)}</p>` : ""}${g.stance.pessoal ? personalNote(name) : ""}`;

// Um tema lado a lado: o nome, a régua com você e o filósofo, e a justificativa
function gapCard(g: ThemeGap, p: { id: string; name: string }): string {
  return `<li><h3>${esc(THESIS[g.theme].name)}</h3>${themeScale(g.theme, g.you, { name: nomeCurto(p), value: g.them })}${porqueEFonte(g, p.name)}</li>`;
}

const IDEIAS = ideias as Record<string, { ideia: string; fonte: string }[]>;

// Ideias centrais de um filósofo (a frase famosa fica na primeira tela)
const ideiasCentrais = (id: string) => {
  const central = IDEIAS[id] ?? [];
  return central.length
    ? `<span class="mao">ideias centrais</span><ul class="ideias">${central.map((c) => `<li>${esc(c.ideia)}<small>${esc(c.fonte)}</small></li>`).join("")}</ul>`
    : "";
};

// A frase famosa: entre aspas, ou sem aspas quando é paráfrase
const fraseFamosa = (p: { idea: string; ideaNote?: string; ideaParaphrase?: boolean }) =>
  `<p class="frase">${p.ideaParaphrase ? p.idea : `“${p.idea}”`}</p>${p.ideaNote ? `<p class="frase-nota">${p.ideaNote}</p>` : ""}`;

// 1. O seu filósofo: o nome curto enorme, a frase famosa, a afinidade e o retrato
function telaFilosofo(m: Match, tie: Match | undefined, retrato: string | undefined): string {
  const p = m.philosopher;
  const curto = nomeCurto(p);
  const g = generoDe(p);
  // O tamanho da letra acompanha a palavra mais longa do nome, para nenhuma passar da tela nem quebrar no meio
  const letras = Math.max(...curto.split(" ").map((w) => w.length));
  return `
  <section class="sala primeira r1">
    <div class="wrap">
      <div class="sobre">
        <p class="pre">Suas respostas se aproximam de</p>
        <h1 style="--letras:${letras}">${esc(curto)}</h1>
        ${fraseFamosa(p)}
        <p class="meta"><strong>${m.match}% de afinidade.</strong> Concordam em ${m.same} de ${m.firm} temas.<span>${esc(p.name)}, ${esc(p.dates)}, ${esc(p.origin)}</span></p>
        ${tie ? `<p class="res-ties">Praticamente empatado com <strong>${esc(tie.philosopher.name)}</strong> (${tie.match}%). Os dois pensam parecido com você na mesma medida.</p>` : ""}
        ${m.rupture ? `<p class="res-rupture"><strong>Ponto de atenção:</strong> vocês se separam em <em>${esc(m.rupture)}</em>, um tema central na obra de ${esc(p.name)}.</p>` : ""}
      </div>
    </div>
    ${
      retrato
        ? `<figure class="fig">
      <span class="nota" style="left:-60px; top:300px; width:150px">${seuFilosofo(g)}</span>
      <svg class="seta" viewBox="0 0 80 60" style="left:24px; top:240px; width:80px; height:60px" aria-hidden="true"><path d="M6 56 C18 30 40 14 74 8"/><path d="M60 1 L75 8 L62 18"/></svg>
      <img class="retrato" src="${esc(retrato)}" width="1024" height="559" alt="Retrato de ${esc(p.name)} em traço de tinta">
    </figure>`
        : ""
    }
    ${desce(porQue(g))}
  </section>`;
}

// 2. Quem é ele: a bio, a apresentação e as ideias centrais
function telaIdeias(p: { id: string; bio: string; intro?: string }): string {
  return `
  <section class="sala rv">
    <div class="wrap">
      <p class="bio">${esc(p.bio)}</p>
      ${p.intro ? `<p class="intro">${p.intro}</p>` : ""}
      ${ideiasCentrais(p.id)}
    </div>
  </section>`;
}

// 3. Onde pensam parecido
function telaParecido(together: ThemeGap[], p: { id: string; name: string }): string {
  if (!together.length) return "";
  return `
  <section class="sala rv">
    <div class="wrap">
      <span class="mao">por que ${esc(nomeCurto(p))}</span>
      <h2>Onde vocês pensam parecido</h2>
      <ul class="reguas">${together.map((g) => gapCard(g, p)).join("")}</ul>
    </div>
  </section>`;
}

// 4. Onde se afastam (só quando há um tema em que estão em lados opostos)
function telaAfastam(apart: ThemeGap | undefined, p: { id: string; name: string }): string {
  if (!apart) return "";
  return `
  <section class="sala rv">
    <div class="wrap">
      <span class="mao">onde vocês se afastam</span>
      <h2>${esc(THESIS[apart.theme].name)}</h2>
      <div class="regua-so">${themeScale(apart.theme, apart.you, { name: nomeCurto(p), value: apart.them })}</div>
      ${porqueEFonte(apart, p.name)}
    </div>
  </section>`;
}

// 5. Linhas de pensamento próximas: a corrente do 1º filósofo + até 3 outras correntes distintas entre os próximos
function currentsSection(top: Match, rest: Match[]): string {
  const id = top.philosopher.id;
  const name = top.philosopher.name;
  const c = CORRENTES[id];

  const seen = new Set<string>(c?.nome ? [c.nome] : []);
  const nearby: { nome: string; texto: string; defende: string[] | null; sample: string; match: number }[] = [];
  for (const m of rest) {
    if (m.match < 55 || nearby.length >= 3) break;
    const cm = CORRENTES[m.philosopher.id];
    if (!cm?.nome || seen.has(cm.nome)) continue;
    seen.add(cm.nome);
    nearby.push({ nome: cm.nome, texto: cm.texto, defende: cm.defende, sample: m.philosopher.name, match: m.match });
  }

  if (!c && !nearby.length) return "";

  const role = c?.grupo === "escola" ? `${name} fez parte desta corrente` : c?.grupo === "fundador" ? `Corrente que nasceu com ${name}` : "";
  const source = c ? c.fontes.map((f) => (f.url ? `<a href="${esc(f.url)}" target="_blank" rel="noopener noreferrer">${esc(f.titulo)}</a>` : esc(f.titulo))).join("; ") : "";

  return `
  <section class="sala rv corrente">
    <div class="wrap">
      <span class="mao">linhas de pensamento</span>
      <h2>${c?.nome ? esc(c.nome) : "Tradições próximas às suas respostas"}</h2>
      ${role ? `<p class="papel">${esc(role)}</p>` : ""}
      ${
        c
          ? `<p class="lead">${esc(c.texto)}</p>
      ${c.defende?.length ? `<h3>O que defende</h3><ul class="defende">${c.defende.map((d) => `<li>${esc(d)}</li>`).join("")}</ul>` : ""}
      <p class="fonte">${c.fontes.length > 1 ? "Fontes" : "Fonte"}: ${source}</p>`
          : ""
      }
      ${
        nearby.length
          ? `<h3>Outras linhas de pensamento parecidas com você</h3>
      <ul class="vizinhas">${nearby
        .map(
          (n) => `<li><div><strong>${esc(n.nome)}</strong><span class="via">Via ${esc(n.sample)}</span><p>${esc(n.defende?.[0] ?? n.texto)}</p></div><b>${n.match}%</b></li>`,
        )
        .join("")}</ul>`
          : ""
      }
    </div>
  </section>`;
}

// 6. Seu mosaico: cada tema é um círculo, cada fileira uma frente (decisão do autor, 14/12/2026)
function telaMosaico(profile: Profile): string {
  const frentes = montarMosaico(
    THEMES_BY_BRANCH.map((b) => ({
      frente: short(b.branch),
      temas: b.themes.map((t) => ({
        id: t,
        nome: THESIS[t].name,
        p0: THESIS[t].p0,
        p100: THESIS[t].p100,
        valor: profile[t],
        firme: themeWeight(profile, t) > 1,
      })),
    })),
  );
  let i = 0;
  const total = frentes.reduce((n, f) => n + f.circulos.length, 0);
  return `
  <section class="sala rv">
    <div class="wrap">
      <div class="mapa">
        <div>
          <h2>Seu mosaico</h2>
          <p class="lead">Cada círculo é um tema, e cada fileira é uma frente. A metade pintada é o lado de que você ficou mais perto: esquerda ou direita. Contorno grosso: resposta firme.</p>
        </div>
        <div class="quadro-meias" aria-label="Suas respostas nos ${total} temas, em círculos" role="group">
          ${frentes
            .map(
              (f) =>
                `<div class="fileira" role="group" aria-label="${esc(f.frente)}"><span aria-hidden="true">${esc(f.frente)}</span><div>${f.circulos
                  .map(
                    (c) =>
                      `<i class="meia ${c.metade}${c.firme ? " firme" : ""}${c.destaque ? " destaque" : ""}" style="--i:${i++}" role="img" aria-label="${esc(c.rotulo)}" title="${esc(c.nome)}"></i>`,
                  )
                  .join("")}</div></div>`,
            )
            .join("")}
        </div>
      </div>
    </div>
  </section>`;
}

// O "+" desenhado à mão dos <details> (o mesmo das perguntas frequentes)
const MAIS = `<svg class="mais" viewBox="0 0 22 22" aria-hidden="true"><path d="M11 3 L11.3 19 M3 11.2 L19 10.8"/></svg>`;

// 7. Outros filósofos próximos
function telaProximos(close: Match[]): string {
  if (!close.length) return "";
  return `
  <section class="sala rv">
    <div class="wrap">
      <span class="mao">também pensam como você</span>
      <h2>Outros filósofos próximos</h2>
      <p class="muted">Afinidade direcional nos temas em comum e quantas posições firmes estão do mesmo lado.</p>
      <ul class="proximos">
        ${close
          .map(
            (c) => `<li><div><strong>${esc(c.philosopher.name)}</strong><p class="muted">${esc(c.philosopher.dates)}. ${c.same} de ${c.firm} temas</p></div><b>${c.match}%</b></li>`,
          )
          .join("")}
      </ul>
    </div>
  </section>`;
}

// 8. Livros para começar: uma obra de cada filósofo próximo
function telaLivros(books: Match[]): string {
  if (!books.length) return "";
  return `
  <section class="sala rv">
    <div class="wrap">
      <span class="mao">livros para começar</span>
      <h2>Uma obra de cada filósofo próximo</h2>
      <ul class="livros">
        ${books
          .map((b) => {
            const o = OBRAS[b.philosopher.id];
            const ed = [o.editora, o.ano].filter(Boolean).join(", ");
            return `<li class="livro"><div class="capa-l" aria-hidden="true">${esc(o.titulo.split(":")[0])}</div><h3>${esc(o.titulo)}</h3><p class="muted">${esc(o.autor)}${ed ? `. ${o.url ? `<a href="${esc(o.url)}" target="_blank" rel="noopener noreferrer">${esc(ed)}</a>` : esc(ed)}` : ""}</p><p>${esc(o.porque)}</p></li>`;
          })
          .join("")}
      </ul>
    </div>
  </section>`;
}

// 9. Quem mais discorda: o nome, o retrato, a frase famosa, as ideias centrais e os temas de maior distância
function telaOposto(nemesis: Match, gaps: ThemeGap[], retrato: string | undefined): string {
  const p = nemesis.philosopher;
  return `
  <section class="sala rv oposto">
    <div class="wrap">
      <div class="oposto-topo">
        <div class="oposto-cabeca">
          <span class="mao">contraste</span>
          <h2>Quem mais discorda de você</h2>
          <p class="nome" style="--letras:${Math.max(...p.name.split(" ").map((w) => w.length))}">${esc(p.name)}</p>
          <p class="muted">${esc(p.dates)}, ${esc(p.origin)}. Vocês discordam em ${nemesis.opposed} de ${nemesis.firm} temas.</p>
          <p class="lead">${esc(p.bio)}</p>
          <blockquote>${p.ideaParaphrase ? p.idea : `“${p.idea}”`}</blockquote>
          ${p.ideaNote ? `<p class="frase-nota">${p.ideaNote}</p>` : ""}
        </div>
        ${
          retrato
            ? `<figure class="oposto-fig"><img class="retrato" src="${esc(retrato)}" width="1024" height="576" loading="lazy" alt="Retrato de ${esc(p.name)} em traço de tinta"></figure>`
            : ""
        }
      </div>
      ${ideiasCentrais(p.id)}
      ${gaps.length ? `<ul class="reguas">${gaps.map((g) => gapCard(g, p)).join("")}</ul>` : ""}
    </div>
  </section>`;
}


export function resultPage(profile: Profile, ranked: Match[], reviewed: number, retratos: Record<string, string> = {}): string {
  const eligible = ranked.filter((m) => m.eligible);
  const [top, ...rest] = eligible;
  const tie = rest[0] && Math.abs(rest[0].align - top.align) < 0.025 ? rest[0] : undefined;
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

  const sameSide = (t: string, v: number | null) => {
    if (v === null || Math.abs(v) < 0.15) return [];
    return PHILOSOPHERS.map((p) => ({ p, pos: positionOf(p.id, t) }))
      .filter(({ pos }) => pos !== null && pos * v > 0)
      .sort((a, b) => Math.abs(a.pos! - v) - Math.abs(b.pos! - v))
      .slice(0, 3)
      .map(({ p }) => nomeCurto(p));
  };

  return `
  ${telaFilosofo(top, tie, retratos[top.philosopher.id])}
  ${telaIdeias(top.philosopher)}
  ${telaParecido(together, top.philosopher)}
  ${telaAfastam(apart, top.philosopher)}
  ${currentsSection(top, rest)}
  ${telaMosaico(profile)}

  ${telaProximos(close)}
  ${telaLivros(books)}
  ${telaOposto(nemesis, nemesisGaps, retratos[nemesis.philosopher.id])}

  <section class="sala rv">
    <div class="wrap">
      <span class="mao">seu perfil completo</span>
      <h2>Onde você está em cada tema</h2>
      <p class="lead">Em cada régua, a frase da esquerda e a da direita são os dois lados do tema. O ponto é você; embaixo, os filósofos mais próximos do seu lado.</p>
      <div class="lista frentes">
        ${THEMES_BY_BRANCH.map(
          (b) => `
        <details>
          <summary>${esc(b.branch)}<span>${b.themes.length} ${b.themes.length === 1 ? "tema" : "temas"}</span>${MAIS}</summary>
          <div class="dentro">
            ${b.themes
              .map((t) => {
                const v = profile[t];
                const side = sameSide(t, v);
                return `
            <div>
              <h4>${esc(THESIS[t].entry)}</h4>
              ${v === null ? `<p class="muted">Sem resposta neste tema.</p>` : themeScale(t, v)}
              ${
                side.length
                  ? `<p class="lado-seu">Do seu lado: ${side.map(esc).join(", ")}</p>`
                  : v !== null && Math.abs(v) < 0.15
                    ? `<p class="lado-seu">Você ficou no meio.</p>`
                    : v !== null
                      ? `<p class="lado-seu">Nenhum dos ${PHILOSOPHER_COUNT} filósofos do teste tem posição documentada do seu lado neste tema.</p>`
                      : ""
              }
            </div>`;
              })
              .join("")}
          </div>
        </details>`,
        ).join("")}
      </div>
      <div class="como">
        <h3>Como chegamos a este resultado</h3>
        <p>Comparamos <strong>${top.firm} temas com posição firme</strong>: só aqueles em que você respondeu e há uma posição de ${esc(name)} documentada na pesquisa. A afinidade soma quando vocês apontam para o mesmo lado, subtrai quando apontam para lados opostos e aplica uma cautela para filósofos com menos temas documentados, mantendo todos os ${PHILOSOPHER_COUNT} filósofos na disputa de forma justa. É um convite à leitura, não uma medida científica.</p>
        <p class="muted">Algumas posições são leituras debatidas entre os estudiosos. Nesses casos, o logos escolheu a interpretação que lhe parece mais sensata e a marcou como "Interpretação do logos".</p>
        ${
          undocumented.length
            ? `<details class="sem-posicao"><summary>Em ${undocumented.length} ${undocumented.length === 1 ? "tema" : "temas"} não há posição documentada de ${esc(name)}</summary><p class="muted">${esc(undocumented.join("; "))}.</p></details>`
            : ""
        }
        ${reviewed ? `<p class="muted">Nos ${reviewed === 1 ? "tema" : `${reviewed} temas`} em que você deu duas opiniões, a conta usou só a que você escolheu.</p>` : ""}
      </div>
    </div>
  </section>`;
}
