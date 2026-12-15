// Telas do Cartaz: a entrada de cada tela (uma vez) e as cores que se alternam ao rolar.

// Marca com .vista, uma vez, cada tela que entra na tela. Sem IntersectionObserver
// ou com movimento reduzido, marca todas na hora, para nada ficar escondido.
export function revelar(raiz: ParentNode = document): void {
  const telas = [...raiz.querySelectorAll<HTMLElement>(".sala:not(.vista)")];
  if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) {
    telas.forEach((t) => t.classList.add("vista"));
    return;
  }
  // Dispara quando o topo da tela passa de 85% da altura da janela; serve para telas mais altas que a janela
  const io = new IntersectionObserver(
    (entradas) =>
      entradas.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("vista");
        io.unobserve(e.target);
      }),
    { rootMargin: "0px 0px -15% 0px" },
  );
  telas.forEach((t) => io.observe(t));
}

// Põe coral ou azul em cada tela, alternando a partir de `primeira`. O cabeçalho fica da cor da primeira tela.
export function alternarCores(telas: HTMLElement[], primeira: "coral" | "azul", cabecalho?: HTMLElement | null): void {
  const outra = primeira === "coral" ? "azul" : "coral";
  telas.forEach((t, i) => {
    t.classList.remove("coral", "azul");
    t.classList.add(i % 2 ? outra : primeira);
  });
  if (cabecalho && telas.length) {
    cabecalho.classList.remove("coral", "azul");
    cabecalho.classList.add(primeira);
  }
}

// "a sua resposta mais firme": anotação à mão e seta apontando para o círculo em destaque do mosaico
// (a anotaMeias do mockup). Só no computador; até 860px ela some. Refaz ao redimensionar.
const f1 = (n: number) => n.toFixed(1);
function desenharAnotacao(raiz: ParentNode): void {
  raiz.querySelectorAll<HTMLElement>(".quadro-meias").forEach((q) => {
    q.querySelectorAll(":scope > .nota, :scope > .seta").forEach((e) => e.remove());
    const alvo = q.querySelector<HTMLElement>(".meia.destaque");
    if (!alvo || !q.offsetParent || innerWidth <= 860) return;
    const b = q.getBoundingClientRect();
    const t = alvo.getBoundingClientRect();
    const tx = t.left + t.width / 2 - b.left;
    const ty = t.top + t.height / 2 - b.top;
    q.insertAdjacentHTML(
      "beforeend",
      `<span class="nota" aria-hidden="true" style="left:${f1(tx + 60)}px; top:${f1(ty - 110)}px; width:150px">a sua resposta mais firme</span>`,
    );
    const n = q.querySelector<HTMLElement>(":scope > .nota")!.getBoundingClientRect();
    const sx = n.left - b.left + 30;
    const sy = n.bottom - b.top + 6;
    const dx = tx - sx;
    const dy = ty - sy;
    const d = Math.hypot(dx, dy);
    const pare = alvo.offsetWidth / 2 + 10;
    const ex = sx + (dx * (d - pare)) / d;
    const ey = sy + (dy * (d - pare)) / d;
    const cx = (sx + ex) / 2 + dy * 0.25;
    const cy = (sy + ey) / 2 - dx * 0.25;
    const ang = Math.atan2(ey - cy, ex - cx);
    const k = 11;
    const p1 = [ex - k * Math.cos(ang - 0.5), ey - k * Math.sin(ang - 0.5)];
    const p2 = [ex - k * Math.cos(ang + 0.5), ey - k * Math.sin(ang + 0.5)];
    q.insertAdjacentHTML(
      "beforeend",
      `<svg class="seta" aria-hidden="true" style="left:0; top:0; width:100%; height:100%"><path d="M${f1(sx)} ${f1(sy)} Q${f1(cx)} ${f1(cy)} ${f1(ex)} ${f1(ey)}"/><path d="M${p1.map(f1).join(" ")} L${f1(ex)} ${f1(ey)} L${p2.map(f1).join(" ")}"/></svg>`,
    );
  });
}

export function anotarMosaico(raiz: ParentNode): void {
  // Depois das fontes: a anotação mede o próprio tamanho, que depende da Kalam
  document.fonts.ready.then(() => desenharAnotacao(raiz));
  let espera: ReturnType<typeof setTimeout>;
  addEventListener("resize", () => {
    clearTimeout(espera);
    espera = setTimeout(() => desenharAnotacao(raiz), 150);
  });
}
