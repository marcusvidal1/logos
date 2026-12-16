// Retratos dos filósofos em traço de tinta (codigo/ESTILO-RETRATOS.md), um arquivo por id em src/assets/retratos.
// Basta pôr o arquivo do filósofo na pasta: o resultado passa a mostrá-lo, sem mudar código.
// Só roda no frontmatter das páginas (no build), nunca no navegador.
import { getImage } from "astro:assets";
import type { ImageMetadata } from "astro";

const arquivos = import.meta.glob<{ default: ImageMetadata }>("../assets/retratos/*.{svg,png}", { eager: true });

// De cada id de filósofo, o endereço do retrato (SVG vetorial direto; PNG sem perda para manter o traço fino nítido)
export async function urlsDosRetratos(): Promise<Record<string, string>> {
  const mapa: Record<string, string> = {};
  const entradas = Object.entries(arquivos).sort(([a], [b]) => (a.endsWith(".svg") ? 1 : 0) - (b.endsWith(".svg") ? 1 : 0));
  await Promise.all(
    entradas.map(async ([caminho, m]) => {
      const id = caminho.split("/").pop()!.replace(/\.(svg|png)$/, "");
      if (caminho.endsWith(".svg")) {
        mapa[id] = m.default.src;
      } else {
        const img = await getImage({ src: m.default, format: "png" });
        if (!mapa[id]) mapa[id] = img.src;
      }
    }),
  );
  return mapa;
}
