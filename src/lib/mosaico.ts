// "Seu mosaico" no resultado: cada tema é um círculo, cada fileira uma frente.
// A metade pintada é o lado de que a pessoa ficou mais perto (esquerda: frase p0; direita: p100);
// no meio, um risco; sem resposta, o círculo fica vazio. A resposta mais firme ganha destaque.
// Sem importações, para os testes rodarem direto no Node (scripts/testes/mosaico.test.mjs).

export type Metade = "esq" | "dir" | "meio" | "vazia";

// O mesmo limite de "Você ficou no meio." do perfil completo (result.ts)
export const MEIO = 0.15;

export function metadeDe(v: number | null): Metade {
  if (v === null) return "vazia";
  if (Math.abs(v) < MEIO) return "meio";
  return v < 0 ? "esq" : "dir";
}

export interface TemaMosaico {
  id: string;
  nome: string;
  p0: string;
  p100: string;
  valor: number | null;
  firme: boolean;
}

export interface Circulo extends TemaMosaico {
  metade: Metade;
  destaque: boolean;
  rotulo: string;
}

function rotuloDe(t: TemaMosaico, metade: Metade, firme: boolean): string {
  const lado =
    metade === "vazia"
      ? "Sem resposta neste tema."
      : metade === "meio"
        ? "Você ficou no meio."
        : `Você ficou mais perto de: ${metade === "esq" ? t.p0 : t.p100}`;
  return `${t.nome}. ${lado}${firme ? " Resposta firme." : ""}`;
}

export function montarMosaico(frentes: { frente: string; temas: TemaMosaico[] }[]): { frente: string; circulos: Circulo[] }[] {
  // Destaque: entre as respostas firmes, a de maior valor absoluto; no empate, a primeira na ordem
  let destaque: string | null = null;
  let maior = -1;
  for (const f of frentes)
    for (const t of f.temas)
      if (t.valor !== null && t.firme && Math.abs(t.valor) > maior) {
        maior = Math.abs(t.valor);
        destaque = t.id;
      }
  return frentes.map((f) => ({
    frente: f.frente,
    circulos: f.temas.map((t) => {
      const metade = metadeDe(t.valor);
      const firme = t.valor !== null && t.firme;
      return { ...t, firme, metade, destaque: t.id === destaque, rotulo: rotuloDe(t, metade, firme) };
    }),
  }));
}
