import type { DimId } from "./axes";
import data from "./perguntas.json";

// Gerado de conteudo/perguntas.md por scripts/gerar-dados.mjs (npm run dados).
// Os textos já vêm em HTML (itálicos, links de verbetes).

// Quem defende um lado. `id` liga ao catálogo; quem está fora dele aparece só com o nome.
export interface Example {
  id?: string;
  name: string;
  note: string;
}

export interface Question {
  id: string;
  dim: DimId;
  // +1: concordar reforça a afirmação; -1: enfraquece.
  dir: 1 | -1;
  kind: "afirmacao" | "dilema";
  origin: string;
  // Três camadas: situação + enunciado, entenda, aprofunde
  scene: string;
  text: string;
  understand: string;
  // Só nas afirmações: um exemplo de cada lado, mostrado no Aprofunde
  examples: { pro: string; con: string } | null;
  terms: string;
  sides: { label: string; agree: boolean; people: Example[] }[];
  notes: string[];
  refs: string;
}

export const QUESTIONS = data as Question[];
