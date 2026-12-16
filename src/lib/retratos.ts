// Retratos dos filósofos em traço de tinta (codigo/ESTILO-RETRATOS.md), um arquivo por id em src/assets/retratos.
// Basta pôr o arquivo do filósofo na pasta: o resultado passa a mostrá-lo, sem mudar código.
// Só roda no frontmatter das páginas (no build), nunca no navegador.
import { getImage } from "astro:assets";
import type { ImageMetadata } from "astro";

const arquivos = import.meta.glob<{ default: ImageMetadata }>("../assets/retratos/*.png", { eager: true });

// De cada id de filósofo, o endereço do retrato em PNG sem perda (mantém o traço fino nítido)
export async function urlsDosRetratos(): Promise<Record<string, string>> {
  const pares = await Promise.all(
    Object.entries(arquivos).map(async ([caminho, m]) => {
      const id = caminho.split("/").pop()!.replace(/\.png$/, "");
      const img = await getImage({ src: m.default, format: "png" });
      return [id, img.src] as const;
    }),
  );
  return Object.fromEntries(pares);
}
