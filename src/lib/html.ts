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
