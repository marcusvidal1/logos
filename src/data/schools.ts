import { AXES, type AxisId } from "./axes";
import { PHILOSOPHERS, type Philosopher } from "./philosophers";

export interface School {
  id: string;
  name: string;
  era: string;
  description: string;
}

export interface SchoolWithProfile extends School {
  members: Philosopher[];
  // Membro que representa a escola na mini-rosa: o que tem mais afirmações
  // documentadas (no empate, o primeiro do catálogo), salvo as exceções em LEAD.
  // Não é uma média: a média pode não corresponder a nenhum filósofo real.
  lead: Philosopher;
  position: Record<AxisId, number | null>;
}

const SCHOOLS: School[] = [
  { id: "platonismo", name: "Platonismo", era: "Grécia Antiga", description: "Por trás do mundo que muda existe uma realidade de ideias perfeitas e eternas. A razão, e não os sentidos, é o caminho até o Bem, a Justiça e a Verdade." },
  { id: "aristotelismo", name: "Aristotelismo", era: "Grécia Antiga", description: "Cada coisa tem uma natureza e uma finalidade. A felicidade vem de desenvolver bem a nossa: viver em comunidade, com virtude e buscando o meio-termo." },
  { id: "estoicismo", name: "Estoicismo", era: "Grécia e Roma", description: "Separe o que depende de você do que não depende. Viver bem é viver de acordo com a razão e a natureza, aceitando o destino com serenidade e fazendo o seu dever." },
  { id: "epicurismo", name: "Epicurismo", era: "Grécia Antiga", description: "Tudo é feito de átomos e não há nada a temer depois da morte. A vida boa é a do prazer tranquilo: amigos, conversa, coisas simples e ausência de dor." },
  { id: "cinismo", name: "Cinismo", era: "Grécia Antiga", description: "As convenções sociais são uma prisão. Riqueza, fama e boas maneiras não valem nada: a virtude está em viver de forma simples, livre e de acordo com a natureza." },
  { id: "ceticismo", name: "Ceticismo", era: "Antiguidade ao Renascimento", description: "Para cada argumento existe outro de mesmo peso. Em vez de cravar certezas, o cético suspende o juízo, desconfia do dogmatismo e encontra nisso a tranquilidade." },
  { id: "filosofia-crista", name: "Filosofia cristã", era: "Antiguidade tardia e Idade Média", description: "Fé e razão caminham juntas. O mundo foi criado por Deus, tem uma ordem moral e a vida humana tem uma finalidade: conhecer e amar aquilo que a criou." },
  { id: "realismo-politico", name: "Realismo político", era: "Renascimento e Modernidade", description: "Olhe o poder como ele é, não como deveria ser. Sem ordem e autoridade, a vida vira conflito; a política exige pensar em consequências, não em boas intenções." },
  { id: "racionalismo", name: "Racionalismo", era: "Século XVII", description: "A razão alcança verdades certas e universais, como as da matemática, sem depender dos sentidos. O mundo tem uma estrutura lógica que o pensamento pode decifrar." },
  { id: "empirismo", name: "Empirismo", era: "Séculos XVII e XVIII", description: "Tudo o que sabemos vem da experiência, e ela nunca dá certeza total. Em Hume, até a causalidade, o eu e a moral passam a ser explicados pelo hábito e pelo sentimento, não pela razão pura." },
  { id: "liberalismo", name: "Liberalismo", era: "Séculos XVII a XX", description: "Cada pessoa tem direitos que nenhum governo pode tirar. A sociedade justa é a que protege a liberdade de todos e só se legitima pelo consentimento dos governados." },
  { id: "republicanismo", name: "Republicanismo", era: "Séculos XVIII a XX", description: "A liberdade não é estar sozinho, é participar. Uma vida plena exige uma comunidade política ativa, cidadãos engajados e um espaço público onde todos tenham voz." },
  { id: "idealismo", name: "Idealismo alemão", era: "Séculos XVIII e XIX", description: "A mente não só recebe o mundo: ela o organiza. A razão é o fundamento do conhecimento e da moral, e a liberdade é agir segundo princípios que a própria razão dá." },
  { id: "conservadorismo", name: "Conservadorismo", era: "Século XVIII em diante", description: "As instituições que duraram séculos guardam uma sabedoria que nenhum indivíduo sozinho tem. Mudanças devem ser graduais, prudentes e respeitar o que já funciona." },
  { id: "utilitarismo", name: "Utilitarismo", era: "Séculos XVIII ao XXI", description: "A ação certa é a que produz mais bem-estar e menos sofrimento para todos os afetados. Cada um conta como um, seja quem for, e a moral deve ser racional e prática." },
  { id: "pessimismo", name: "Pessimismo", era: "Século XIX", description: "O mundo é movido por uma vontade cega que nunca se satisfaz, e por isso a vida é sobretudo sofrimento. A saída está na arte, na compaixão e na renúncia ao desejo." },
  { id: "existencialismo", name: "Existencialismo", era: "Séculos XIX e XX", description: "A existência precede a essência: não nascemos com um propósito pronto. Somos livres, estamos sozinhos diante das escolhas e somos responsáveis pelo que fazemos de nós." },
  { id: "marxismo", name: "Marxismo", era: "Século XIX", description: "A história é a história da luta de classes. Ideias, leis e moral refletem as condições materiais, e a filosofia só vale se ajudar a transformar a sociedade." },
  { id: "pragmatismo", name: "Pragmatismo", era: "Séculos XIX e XX", description: "Uma ideia vale pelas diferenças práticas que faz. Verdade é o que funciona e se confirma na experiência, e as grandes disputas filosóficas devem ser testadas na vida real." },
  { id: "perspectivismo", name: "Perspectivismo", era: "Século XIX", description: "Não há fatos, só interpretações. Com o fim dos valores tradicionais, cabe a cada um criar os próprios, afirmar a vida e não se contentar com a moral do rebanho." },
  { id: "analitica", name: "Filosofia analítica", era: "Século XX", description: "Clareza acima de tudo. Problemas filosóficos se resolvem com lógica, análise da linguagem e diálogo com a ciência, que é o modelo de conhecimento confiável." },
  { id: "absurdismo", name: "Absurdismo", era: "Século XX", description: "Buscamos sentido num universo que não responde. A saída não é a esperança nem o desespero, mas a revolta: viver com lucidez, intensidade e solidariedade mesmo assim." },
  { id: "objetivismo", name: "Objetivismo", era: "Século XX", description: "A realidade é objetiva, a razão é o único guia e cada pessoa é um fim em si mesma. Buscar o próprio interesse de forma racional é uma virtude, não um vício." },
  { id: "pos-estruturalismo", name: "Pós-estruturalismo", era: "Século XX", description: "O que chamamos de verdade, normal ou natural foi produzido por relações de poder ao longo da história. Pensar é desconfiar dessas evidências e abrir espaço para outras formas de vida." },
  { id: "confucionismo", name: "Confucionismo", era: "China Antiga", description: "Uma boa sociedade nasce de pessoas virtuosas e relações bem cuidadas. O respeito aos ritos, à família e à tradição forma o caráter e mantém a harmonia." },
  { id: "taoismo", name: "Taoísmo", era: "China Antiga", description: "Existe um caminho natural das coisas, e forçá-lo só traz conflito. Simplicidade, humildade e agir sem forçar são mais fortes do que ambição e controle." },
  { id: "budismo", name: "Budismo", era: "Índia Antiga", description: "Tudo é impermanente e o apego é a raiz do sofrimento. Com atenção, ética e meditação, a mente pode se libertar das ilusões, inclusive a de um eu fixo." },
];

// Onde o critério de mais afirmações documentadas escolheria um nome pouco
// associado à escola: Sexto Empírico é a principal fonte do ceticismo pirrônico,
// e Sartre, o nome mais ligado ao existencialismo.
const LEAD: Record<string, string> = { ceticismo: "sexto", existencialismo: "sartre" };

export const SCHOOLS_WITH_PROFILE: SchoolWithProfile[] = SCHOOLS.map((s) => {
  const members = PHILOSOPHERS.filter((p) => p.school === s.id);
  const documented = (p: Philosopher) => AXES.filter((a) => p.position[a.id] !== null).length;
  const lead = members.find((m) => m.id === LEAD[s.id]) ?? members.reduce((best, m) => (documented(m) > documented(best) ? m : best));
  const position = Object.fromEntries(AXES.map((a) => [a.id, lead.position[a.id]])) as Record<AxisId, number | null>;
  return { ...s, members, lead, position };
});

export const SCHOOL_BY_ID = Object.fromEntries(SCHOOLS_WITH_PROFILE.map((s) => [s.id, s])) as Record<string, SchoolWithProfile>;

// Linha do tempo da capa: cada escola aparece numa época
export const PERIODS: { name: string; ids: string[] }[] = [
  { name: "Antiguidade", ids: ["platonismo", "aristotelismo", "estoicismo", "epicurismo", "cinismo", "ceticismo"] },
  { name: "Idade Média e Renascimento", ids: ["filosofia-crista", "realismo-politico"] },
  { name: "Modernidade", ids: ["racionalismo", "empirismo", "liberalismo", "republicanismo", "conservadorismo", "idealismo"] },
  { name: "Século XIX", ids: ["utilitarismo", "pessimismo", "marxismo", "perspectivismo", "pragmatismo"] },
  { name: "Século XX", ids: ["existencialismo", "analitica", "absurdismo", "objetivismo", "pos-estruturalismo"] },
];

export const ORIENT = { name: "Oriente", ids: ["confucionismo", "taoismo", "budismo"] };
