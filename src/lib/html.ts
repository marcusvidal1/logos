// Pequenas peças de HTML do Cartaz

// Indicação para rolar: texto à mão e uma seta para baixo
export function desce(texto: string): string {
  return `<div class="desce" aria-hidden="true"><span>${texto}</span><svg viewBox="0 0 22 36"><path d="M11 2 C9 12 13 22 11 32"/><path d="M4 24 L11 33 L18 24"/></svg></div>`;
}

// Faixa grega abaixo da capa (pedido do autor, 01/11/2026), na largura toda
export function faixaGrega(): string {
  const larg = 1200;
  const passo = 20;
  let d = "M0 18";
  for (let x = 0; x + passo <= larg; x += passo) d += ` L${x} 18 L${x} 2 L${x + 15} 2 L${x + 15} 12 L${x + 6} 12 L${x + 6} 7 L${x + 10} 7`;
  return `<svg class="faixa-grega" viewBox="-1 0 ${larg + 2} 20" preserveAspectRatio="xMinYMid slice" aria-hidden="true"><path d="${d} M0 18 L${larg} 18"/></svg>`;
}
