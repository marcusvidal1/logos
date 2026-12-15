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
