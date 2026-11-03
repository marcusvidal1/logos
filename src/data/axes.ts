// O teste mede concordância com afirmações: -1 discorda totalmente, +1 concorda
// totalmente, 0 dividido. São 12 afirmações na rosa e 18 temas fora dela (12 deles
// só o Ensaio pergunta)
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

export type ThemeId =
  | "causa"
  | "pior"
  | "copia"
  | "eletrons"
  | "gosto"
  | "dor"
  | "evidencia"
  | "pessoal"
  | "depois"
  | "formas"
  | "carater"
  | "paixoes"
  | "proximos"
  | "obedecer"
  | "propriedade"
  | "dependencia"
  | "meios"
  | "natureza";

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
    name: "O passado fixa todas as decisões",
    area: "A02",
    question: "Suas decisões foram fixadas por causas anteriores?",
    description: "Se condições anteriores e leis exatamente iguais fixariam a mesma decisão. Ter causas não basta para ser determinado; o debate sobre a liberdade é separado.",
  },
  {
    id: "pior",
    name: "Desigualdades devem favorecer os menos favorecidos",
    area: "A08",
    question: "O que é uma distribuição justa?",
    description: "Se a estrutura econômica deve oferecer as melhores perspectivas possíveis aos menos favorecidos, respeitando liberdades, oportunidades justas e gerações futuras. Não é uma comparação de ganhos individuais de felicidade.",
  },
  {
    id: "copia",
    name: "A pessoa acompanha a consciência",
    area: "A02",
    question: "O que faz você continuar sendo você?",
    description: "Se a mesma consciência da vida passada manteria a pessoa em outro corpo, numa hipótese sem duplicação. Não resolve o caso de cópias simultâneas.",
  },
  {
    id: "eletrons",
    name: "Teorias descrevem entidades inobserváveis",
    area: "A05",
    question: "As teorias científicas descrevem o que existe?",
    description: "Se aceitar uma teoria científica envolve acreditar em suas principais entidades inobserváveis, ou se basta confiar em sua adequação ao que observamos.",
  },
  {
    id: "gosto",
    name: "Gosto se discute",
    area: "A10",
    question: "Beleza tem razões?",
    description: "Se razões e comparações podem fundamentar melhor uma avaliação de beleza. Isso não exige demonstrar beleza por conceitos nem negar sua relação com o sentimento.",
  },
  {
    id: "dor",
    name: "Sentir dor basta para contar moralmente",
    area: "A12",
    question: "O que faz um ser merecer consideração?",
    description: "Se poder sofrer já dá uma razão moral direta para evitar um dano. Ser considerado moralmente não exige compreender deveres nem receber os mesmos direitos de todos os outros seres.",
  },
  // Só o Ensaio pergunta
  {
    id: "evidencia",
    name: "Crer exige evidência",
    area: "A09",
    question: "Dá para crer sem provas?",
    description: "Se acreditar além do que a evidência sustenta é um erro, mesmo na religião e mesmo quando a crença faz bem.",
  },
  {
    id: "pessoal",
    name: "Há providência divina sobre a vida humana",
    area: "A09",
    question: "Existe cuidado ou orientação divina na vida humana?",
    description: "Se existe uma providência divina que inclui a vida humana. É uma posição efetiva, não a descrição de um deus hipotético; não exige pensar que orações mudam a vontade divina.",
  },
  {
    id: "depois",
    name: "Algo continua após a morte",
    area: "A11",
    question: "A morte é o fim da pessoa?",
    description: "Se a pessoa, ou algo dela, sobrevive à morte do corpo.",
  },
  {
    id: "formas",
    name: "Números e formas existem por si",
    area: "A01",
    question: "Do que fala a matemática?",
    description: "Se números, formas e ideias como a justiça existem por si, ou se são nomes e conceitos que tiramos das coisas.",
  },
  {
    id: "carater",
    name: "Agir bem é questão de caráter",
    area: "A07",
    question: "O que vem primeiro na moral?",
    description: "Se a avaliação moral começa pelo caráter e pela sabedoria de quem age, e não por regras ou resultados.",
  },
  {
    id: "paixoes",
    name: "A raiva deve ser superada",
    area: "A11",
    question: "É melhor superar a raiva ou senti-la na medida certa?",
    description: "Se o ideal é agir com firmeza sem raiva, ou se uma raiva proporcional pode ser boa. Não pergunta pela eliminação de todos os sentimentos.",
  },
  {
    id: "proximos",
    name: "Devemos mais a quem é próximo",
    area: "A07",
    question: "A família vem antes dos desconhecidos?",
    description: "Se família, amigos e concidadãos têm prioridade moral sobre pessoas distantes.",
  },
  {
    id: "obedecer",
    name: "Obedecer à lei mesmo injusta",
    area: "A08",
    question: "E quando a lei é injusta?",
    description: "Se a obrigação de obedecer às leis vale mesmo quando elas são injustas.",
  },
  {
    id: "propriedade",
    name: "O que foi ganho com justiça é seu",
    area: "A08",
    question: "Redistribuir é justo?",
    description: "Se o que alguém adquiriu sem fraude nem dano pode ser redistribuído em impostos sem injustiça.",
  },
  {
    id: "dependencia",
    name: "Ser livre é não depender de ninguém",
    area: "A08",
    question: "O que é ser livre?",
    description: "Se a liberdade exige não estar à mercê da vontade de outro, ou se basta que ninguém interfira.",
  },
  {
    id: "meios",
    name: "Fins políticos podem justificar matar inocentes",
    area: "A07",
    question: "Há um limite mesmo para salvar mais vidas?",
    description: "Se matar deliberadamente uma pessoa inocente como instrumento político pode ser justificado por um bem maior. Não trata de toda resistência violenta ou de dano acidental.",
  },
  {
    id: "natureza",
    name: "A natureza tem valor por si",
    area: "A12",
    question: "A natureza importa por si mesma?",
    description: "Se plantas e ecossistemas importam por si mesmos, além dos benefícios a humanos e outros seres sencientes. Não confunde valor próprio com proteção de habitats por causa dos animais.",
  },
];

export const DIMENSIONS: Dimension[] = [...AXES, ...THEMES];

export const AXIS_BY_ID = Object.fromEntries(AXES.map((a) => [a.id, a])) as Record<AxisId, Axis>;
export const DIM_BY_ID = Object.fromEntries(DIMENSIONS.map((d) => [d.id, d])) as Record<DimId, Dimension>;

export const isAxis = (id: DimId): id is AxisId => id in AXIS_BY_ID;
