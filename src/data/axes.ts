// O teste mede concordância com afirmações: -1 discorda totalmente, +1 concorda
// totalmente, 0 dividido. São 12 afirmações na rosa e 6 temas fora dela
// (conteudo/dossies.md). A área agrupa temas do mesmo campo da filosofia e serve
// para os pesos da pontuação.
export type AxisId =
  | "fisico"
  | "livre"
  | "divino"
  | "razao"
  | "verdade"
  | "certeza"
  | "moral"
  | "resultado"
  | "prazer"
  | "individuo"
  | "mudanca"
  | "sentido";

export type ThemeId = "causa" | "pior" | "copia" | "eletrons" | "gosto" | "dor";

export type DimId = AxisId | ThemeId;

export interface Dimension {
  id: DimId;
  // A afirmação, como aparece no perfil
  name: string;
  area: string;
  question: string;
  description: string;
}

export interface Axis extends Dimension {
  id: AxisId;
  // Rótulo curto na ponta da rosa (para fora = concorda)
  short: string;
  branch: "Metafísica" | "Conhecimento" | "Ética" | "Sociedade e sentido";
}

export interface Theme extends Dimension {
  id: ThemeId;
}

// Na ordem da rosa, agrupados por ramo
export const AXES: Axis[] = [
  {
    id: "fisico",
    name: "Tudo é físico",
    short: "Matéria",
    branch: "Metafísica",
    area: "A01",
    question: "Do que o mundo é feito?",
    description: "Se tudo o que existe, inclusive a mente, se resume ao que a física descreve, ou se há algo além, como ideias, almas ou espírito.",
  },
  {
    id: "livre",
    name: "Nossas escolhas são livres",
    short: "Liberdade",
    branch: "Metafísica",
    area: "A02",
    question: "Você é o autor das suas escolhas?",
    description: "Se existe liberdade de verdade nas nossas decisões, ou se a sensação de escolher é uma ilusão. Quem acha que tudo tem causa pode concordar mesmo assim.",
  },
  {
    id: "divino",
    name: "Existe uma realidade divina",
    short: "Divino",
    branch: "Metafísica",
    area: "A09",
    question: "Existe algo além do mundo natural?",
    description: "Se há boas razões para acreditar em Deus ou num princípio divino, ou se o mundo se explica sem eles.",
  },
  {
    id: "razao",
    name: "Dá para saber coisas só pensando",
    short: "Razão",
    branch: "Conhecimento",
    area: "A03",
    question: "De onde vem o que sabemos?",
    description: "Se algumas verdades, como as da matemática, podem ser conhecidas só pelo raciocínio, ou se todo conhecimento vem da experiência.",
  },
  {
    id: "verdade",
    name: "A verdade não depende de nós",
    short: "Verdade objetiva",
    branch: "Conhecimento",
    area: "A03",
    question: "A verdade existe independente de nós?",
    description: "Se o que é verdadeiro continua verdadeiro mesmo que todos pensem o contrário, ou se depende de linguagem, cultura, utilidade ou poder.",
  },
  {
    id: "certeza",
    name: "É possível ter certeza",
    short: "Certeza",
    branch: "Conhecimento",
    area: "A03",
    question: "Dá para ter certeza de alguma coisa?",
    description: "Se podemos ter certeza de pelo menos algumas coisas, ou se sempre podemos estar enganados.",
  },
  {
    id: "moral",
    name: "Há certo e errado para todos",
    short: "Moral universal",
    branch: "Ética",
    area: "A06",
    question: "A moral vale para todos?",
    description: "Se algumas coisas são erradas em qualquer época e cultura, ou se a moral é uma criação humana que varia.",
  },
  {
    id: "resultado",
    name: "O que importa é o resultado",
    short: "Resultado",
    branch: "Ética",
    area: "A07",
    question: "O que torna uma ação certa?",
    description: "Se o certo é o que produz as melhores consequências, ou se há coisas que não devemos fazer mesmo por um resultado melhor.",
  },
  {
    id: "prazer",
    name: "Prazer é o centro da vida boa",
    short: "Prazer",
    branch: "Ética",
    area: "A07",
    question: "O que é uma vida boa?",
    description: "Se uma vida boa é, acima de tudo, uma vida com mais prazer e menos sofrimento, ou se importam outras coisas, como caráter, virtude e viver de verdade.",
  },
  {
    id: "individuo",
    name: "O indivíduo vem antes do grupo",
    short: "Indivíduo",
    branch: "Sociedade e sentido",
    area: "A08",
    question: "Quem vem primeiro?",
    description: "Se a liberdade de cada pessoa só pode ser limitada para proteger os outros, ou se somos formados pela comunidade e devemos algo a ela.",
  },
  {
    id: "mudanca",
    name: "As instituições precisam mudar",
    short: "Mudança",
    branch: "Sociedade e sentido",
    area: "A08",
    question: "Conservar ou transformar?",
    description: "Se é preciso transformar as instituições que produzem injustiça, ou se as que duraram séculos guardam uma sabedoria a preservar.",
  },
  {
    id: "sentido",
    name: "O sentido da vida é criado por nós",
    short: "Sentido criado",
    branch: "Sociedade e sentido",
    area: "A11",
    question: "A vida já vem com um propósito?",
    description: "Se cada um precisa inventar o sentido da própria vida, ou se existe uma natureza e um propósito humano a descobrir.",
  },
];

export const THEMES: Theme[] = [
  {
    id: "causa",
    name: "Tudo tem uma causa",
    area: "A02",
    question: "Suas decisões foram fixadas por causas anteriores?",
    description: "O determinismo: se todo evento, inclusive a escolha, tem causas anteriores que o fixam. Junto com a afirmação sobre a liberdade, mostra se você é compatibilista.",
  },
  {
    id: "pior",
    name: "Priorizar quem está pior",
    area: "A08",
    question: "O que é uma distribuição justa?",
    description: "Se uma sociedade justa protege primeiro quem está na pior situação.",
  },
  {
    id: "copia",
    name: "A cópia do teletransporte seria você",
    area: "A02",
    question: "O que faz você continuar sendo você?",
    description: "Se a pessoa sobrevive quando a memória e o caráter continuam, mesmo sem o mesmo corpo.",
  },
  {
    id: "eletrons",
    name: "Elétrons existem de verdade",
    area: "A05",
    question: "As teorias científicas descrevem o que existe?",
    description: "O realismo científico: se as entidades que não vemos, mas que as melhores teorias descrevem, existem de fato.",
  },
  {
    id: "gosto",
    name: "Gosto se discute",
    area: "A10",
    question: "Beleza tem razões?",
    description: "Se, numa discussão sobre beleza, uma pessoa pode ter razões melhores do que a outra.",
  },
  {
    id: "dor",
    name: "Sentir dor basta para contar moralmente",
    area: "A12",
    question: "O que faz um ser merecer consideração?",
    description: "Se a capacidade de sofrer basta para que o sofrimento de um ser importe por si mesmo.",
  },
];

export const DIMENSIONS: Dimension[] = [...AXES, ...THEMES];

export const AXIS_BY_ID = Object.fromEntries(AXES.map((a) => [a.id, a])) as Record<AxisId, Axis>;
export const DIM_BY_ID = Object.fromEntries(DIMENSIONS.map((d) => [d.id, d])) as Record<DimId, Dimension>;

export const isAxis = (id: DimId): id is AxisId => id in AXIS_BY_ID;
