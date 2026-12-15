// Pequenas peças de HTML usadas no teste e no resultado

export function initials(name: string): string {
  const parts = name.replace(/^(Santo|São)\s+/, "").split(/\s+/).filter((w) => !/^(de|da|do|dos|das)$/i.test(w));
  const first = parts[0]?.[0] ?? "";
  const last = parts.length > 1 ? parts[parts.length - 1][0] : (parts[0]?.[1] ?? "");
  return (first + last).toUpperCase();
}

// Círculo com as iniciais do filósofo
export function avatar(name: string, size = 44): string {
  return `<span class="avatar" style="--size:${size}px" aria-hidden="true">${initials(name)}</span>`;
}

// Faixa grega (meandro), usada como divisória
export function meandro(width = 180, repeats = 12): string {
  const w = repeats * 12;
  let d = "M0 10";
  for (let x = 0; x < w; x += 12) d += ` L${x} 10 L${x} 2 L${x + 8} 2 L${x + 8} 7 L${x + 4} 7 L${x + 4} 5`;
  d += ` L${w} 10`;
  return `<svg class="meandro" viewBox="-1 0 ${w + 2} 12" width="${width}" aria-hidden="true"><path d="${d}"/></svg>`;
}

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
