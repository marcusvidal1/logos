import type { DimId } from "./axes";
import dossies from "./dossies.json";

export interface Book {
  title: string;
  year: string;
  // Quando não é só o filósofo (ex.: escrito com outro autor)
  author?: string;
  note: string;
}

export type Status = "explicita" | "reconstruida" | "disputada" | "nao-documentada" | "nao-aplicavel";

export interface Stance {
  value: number | null;
  status: Status;
  source: string;
  why: string;
}

export interface Philosopher {
  id: string;
  name: string;
  dates: string;
  origin: string;
  school: string;
  idea: string;
  // Paráfrase em português, não tradução literal; a nota explica o termo ou a origem
  ideaParaphrase?: boolean;
  ideaNote?: string;
  bio: string;
  // Apresentação mais longa, mostrada quando o filósofo é o destaque do resultado
  intro?: string;
  book: Book;
  // Do dossiê (conteudo/dossies.md). null = não documentada ou não aplicável:
  // fica fora da comparação, não conta como discordância.
  position: Record<DimId, number | null>;
  stance: Record<DimId, Stance>;
  recorte: string;
}

type Base = Omit<Philosopher, "position" | "stance" | "recorte">;

const BASE: Base[] = [
  {
    id: "socrates",
    name: "Sócrates",
    dates: "c. 470–399 a.C.",
    origin: "Atenas",
    school: "platonismo",
    idea: "Uma vida sem exame não vale a pena ser vivida.",
    bio: "Não deixou escritos. Nos relatos de Platão e Xenofonte, questionava quem julgava saber. Foi condenado à morte em Atenas, sob acusações de impiedade e de corromper os jovens; distinguir o Sócrates histórico do personagem dos diálogos exige cuidado.",
    book: { title: "Apologia de Sócrates", year: "séc. IV a.C.", note: "Platão apresenta a defesa de Sócrates no julgamento de 399 a.C.; não é uma transcrição nem um livro escrito por Sócrates." },
  },
  {
    id: "platao",
    name: "Platão",
    dates: "c. 428–348 a.C.",
    origin: "Atenas",
    school: "platonismo",
    idea: "O mundo que vemos é sombra de um mundo de ideias perfeitas.",
    bio: "Discípulo de Sócrates e fundador da Academia. Para ele, a razão alcança Formas eternas, como o Bem e a Justiça, que os sentidos só mostram de modo imperfeito.",
    book: { title: "A República", year: "c. 375 a.C.", note: "O diálogo sobre a justiça e a cidade ideal, onde está a alegoria da caverna." },
  },
  {
    id: "aristoteles",
    name: "Aristóteles",
    dates: "384–322 a.C.",
    origin: "Estagira",
    school: "aristotelismo",
    idea: "A felicidade é a atividade da alma de acordo com a virtude.",
    bio: "Aluno de Platão e professor de Alexandre, o Grande. Trouxe as Formas de volta para as coisas, estudou de lógica a biologia e definiu o ser humano como animal político.",
    book: { title: "Ética a Nicômaco", year: "séc. IV a.C.", note: "O tratado sobre a felicidade como resultado de hábitos virtuosos e do meio-termo." },
  },
  {
    id: "epicuro",
    name: "Epicuro",
    dates: "341–270 a.C.",
    origin: "Samos",
    school: "epicurismo",
    idea: "A morte não é nada para nós: quando ela está, nós não estamos.",
    bio: "Fundou uma comunidade num jardim em Atenas. Defendia que tudo é feito de átomos, que os deuses não se ocupam de nós e que o objetivo da vida é o prazer tranquilo.",
    book: { title: "Carta sobre a Felicidade", year: "séc. III a.C.", note: "A carta a Meneceu: um resumo curto de como viver sem medo da morte e dos deuses." },
  },
  {
    id: "diogenes",
    name: "Diógenes",
    dates: "c. 412–323 a.C.",
    origin: "Sinope",
    school: "cinismo",
    idea: "Saia da frente do meu sol.",
    bio: "Relatos posteriores o apresentam vivendo num grande jarro de barro e procurando um ser humano com uma lanterna acesa. Essas histórias, em que vida e lenda se misturam, ilustram sua defesa da simplicidade e da natureza contra as convenções.",
    book: { title: "Vidas e Doutrinas dos Filósofos Ilustres", year: "séc. III d.C.", note: "De Diógenes Laércio. Nada de Diógenes sobreviveu; suas histórias estão aqui." },
    // Os cínicos deixavam de lado a lógica e a física (Diógenes Laércio VI.103)
  },
  {
    id: "sexto",
    name: "Sexto Empírico",
    dates: "séc. II–III",
    origin: "Império Romano",
    school: "ceticismo",
    idea: "Suspender o juízo traz a tranquilidade.",
    bio: "Médico e uma das principais fontes do ceticismo pirrônico. Contrapõe argumentos e aparências para chegar à suspensão do juízo e à tranquilidade, mantendo a investigação em vez de afirmar que conhecer é impossível.",
    book: { title: "Hipotiposes Pirrônicas", year: "séc. II–III (datação incerta)", note: "Uma exposição do ceticismo pirrônico e de seus modos de suspender o juízo." },
  },
  {
    id: "seneca",
    name: "Sêneca",
    dates: "c. 4 a.C.–65 d.C.",
    origin: "Córdoba",
    school: "estoicismo",
    idea: "Sofremos mais na imaginação do que na realidade.",
    bio: "Escritor, conselheiro de Nero e um dos grandes estoicos romanos. Escreveu sobre a raiva, a brevidade da vida e o medo da morte, ensinando a viver de acordo com a razão.",
    book: { title: "Cartas a Lucílio", year: "c. 62–65", note: "Cartas curtas sobre tempo, amizade, morte e como manter a calma." },
  },
  {
    id: "marco-aurelio",
    name: "Marco Aurélio",
    dates: "121–180",
    origin: "Roma",
    school: "estoicismo",
    idea: "O universo é mudança; a vida é opinião.",
    bio: "Imperador romano que escreveu notas para si mesmo sobre dever, mudança e autocontrole. Ao menos parte delas foi escrita durante suas campanhas militares; o texto tem o caráter de um exercício pessoal de filosofia estoica.",
    book: { title: "Meditações", year: "c. 170–180", note: "Anotações e exercícios de um imperador que buscava praticar a filosofia estoica." },
  },
  {
    id: "agostinho",
    name: "Santo Agostinho",
    dates: "354–430",
    origin: "Tagaste (Argélia)",
    school: "filosofia-crista",
    idea: "Nosso coração vive inquieto até descansar em Deus.",
    bio: "Bispo de Hipona que reelaborou ideias neoplatônicas no pensamento cristão. Pensou o tempo, a memória, o mal e a vontade. Suas Confissões influenciaram profundamente a tradição autobiográfica.",
    book: { title: "Confissões", year: "c. 400", note: "Uma autobiografia em forma de oração, da juventude inquieta à conversão." },
  },
  {
    id: "aquino",
    name: "Tomás de Aquino",
    dates: "1225–1274",
    origin: "Roccasecca (Itália)",
    school: "filosofia-crista",
    idea: "A graça não destrói a natureza, mas a aperfeiçoa.",
    bio: "Frade dominicano que uniu Aristóteles ao cristianismo. Defendia que fé e razão não se contradizem e propôs cinco vias para demonstrar a existência de Deus.",
    book: { title: "Suma Teológica", year: "década de 1260–1273", note: "Uma síntese da teologia cristã em perguntas, objeções e respostas. Aquino deixou a obra inacabada." },
  },
  {
    id: "maquiavel",
    name: "Maquiavel",
    dates: "1469–1527",
    origin: "Florença",
    school: "realismo-politico",
    idea: "Se não for possível ser amado e temido, é mais seguro ser temido — evitando o ódio.",
    bio: "Diplomata florentino que separou a política da moral cristã. Descreveu o poder como ele funciona de fato, não como deveria funcionar.",
    book: { title: "O Príncipe", year: "1513", note: "Escrito em 1513 e dedicado a Lourenço de Médici; só foi publicado em 1532." },
  },
  {
    id: "montaigne",
    name: "Montaigne",
    dates: "1533–1592",
    origin: "Périgord (França)",
    school: "ceticismo",
    idea: "Que sei eu?",
    bio: "Nobre francês que se recolheu à biblioteca da sua torre para escrever sobre si mesmo. Inventou o ensaio como gênero e usou a dúvida para desconfiar de toda arrogância intelectual.",
    book: { title: "Ensaios", year: "1580", note: "Textos curtos e pessoais sobre amizade, morte, canibais, educação e o próprio autor." },
  },
  {
    id: "hobbes",
    name: "Thomas Hobbes",
    dates: "1588–1679",
    origin: "Inglaterra",
    school: "realismo-politico",
    idea: "Sem um poder comum, a vida do homem é solitária, pobre, sórdida, brutal e curta.",
    bio: "Viveu a guerra civil inglesa e concluiu que, sem um Estado forte, seria a guerra de todos contra todos. Era materialista: até o pensamento seria movimento da matéria.",
    book: { title: "Leviatã", year: "1651", note: "O argumento de que trocamos parte da liberdade por segurança num contrato social." },
  },
  {
    id: "descartes",
    name: "René Descartes",
    dates: "1596–1650",
    origin: "França",
    school: "racionalismo",
    idea: "Penso, logo existo.",
    bio: "Matemático que decidiu duvidar de tudo até encontrar algo indubitável: o próprio pensamento. Separou mente e corpo como duas substâncias diferentes.",
    book: { title: "Discurso do Método", year: "1637", note: "Um texto curto e autobiográfico sobre como conduzir a razão para chegar à verdade." },
  },
  {
    id: "espinosa",
    name: "Baruch Espinosa",
    dates: "1632–1677",
    origin: "Amsterdã",
    school: "racionalismo",
    idea: "Deus, ou seja, a Natureza.",
    bio: "Expulso da comunidade judaica, polia lentes para viver. Para ele, Deus e a natureza são a mesma coisa, tudo acontece por necessidade e a liberdade é entender essa necessidade.",
    book: { title: "Ética", year: "1677", note: "Uma ética escrita como geometria: definições, axiomas e demonstrações." },
  },
  {
    id: "locke",
    name: "John Locke",
    dates: "1632–1704",
    origin: "Inglaterra",
    school: "liberalismo",
    idea: "A mente é uma folha em branco.",
    bio: "Pai do liberalismo político e um dos fundadores do empirismo. Defendeu direitos naturais à vida, à liberdade e à propriedade, e o direito de resistir a governos tirânicos.",
    book: { title: "Segundo Tratado sobre o Governo", year: "1689", note: "A base dos direitos individuais e do governo pelo consentimento." },
  },
  {
    id: "hume",
    name: "David Hume",
    dates: "1711–1776",
    origin: "Edimburgo",
    school: "empirismo",
    idea: "A razão é, e deve ser, escrava das paixões.",
    bio: "Levou o empirismo até o fim: não vemos causas, só hábitos de associação. Criticou os argumentos para a existência de Deus e baseou a moral nos sentimentos.",
    book: { title: "Investigação sobre o Entendimento Humano", year: "1748", note: "A versão mais acessível do seu ceticismo sobre causa, indução e milagres." },
  },
  {
    id: "rousseau",
    name: "Jean-Jacques Rousseau",
    dates: "1712–1778",
    origin: "Genebra",
    school: "republicanismo",
    idea: "O homem nasce livre, e por toda parte está acorrentado.",
    bio: "Acreditava que o ser humano é bom por natureza e é corrompido pela sociedade. Sua ideia de vontade geral inspirou a Revolução Francesa.",
    book: { title: "O Contrato Social", year: "1762", note: "Como uma comunidade pode governar a si mesma sem que ninguém perca a liberdade." },
  },
  {
    id: "kant",
    name: "Immanuel Kant",
    dates: "1724–1804",
    origin: "Königsberg",
    school: "idealismo",
    idea: "Aja apenas segundo uma máxima que você possa querer, ao mesmo tempo, que se torne lei universal.",
    bio: "Passou quase a vida inteira em Königsberg e mudou toda a filosofia. Mostrou que a mente organiza a experiência e fundou uma ética do dever, válida para qualquer ser racional.",
    book: { title: "Fundamentação da Metafísica dos Costumes", year: "1785", note: "A porta de entrada para o imperativo categórico e a ideia de dignidade." },
  },
  {
    id: "burke",
    name: "Edmund Burke",
    dates: "1729–1797",
    origin: "Dublin",
    school: "conservadorismo",
    idea: "A sociedade é um contrato entre os mortos, os vivos e os que vão nascer.",
    bio: "Irlandês, deputado no Parlamento britânico, viu na Revolução Francesa o perigo de destruir instituições em nome de ideias abstratas. É considerado o pai do conservadorismo moderno.",
    book: { title: "Reflexões sobre a Revolução na França", year: "1790", note: "A defesa da tradição e da reforma gradual contra a ruptura revolucionária." },
  },
  {
    id: "bentham",
    name: "Jeremy Bentham",
    dates: "1748–1832",
    origin: "Londres",
    school: "utilitarismo",
    idea: "A maior felicidade para o maior número é a medida do certo e do errado.",
    bio: "Reformador que queria uma moral calculável: somar prazeres e dores de todos os afetados. Criticou a punição de relações sexuais consentidas e defendeu os animais: a questão não é se podem raciocinar, mas se podem sofrer.",
    book: { title: "Uma Introdução aos Princípios da Moral e da Legislação", year: "1789", note: "Impresso em 1780 e publicado em 1789: o texto fundador do utilitarismo e do cálculo de felicidade." },
  },
  {
    id: "hegel",
    name: "G. W. F. Hegel",
    dates: "1770–1831",
    origin: "Stuttgart",
    school: "idealismo",
    idea: "O que é racional é efetivo, e o que é efetivo é racional.",
    ideaParaphrase: true,
    ideaNote: "Efetivo é um conceito do sistema de Hegel. A frase exige distinguir efetividade de algo que simplesmente existe; não justifica automaticamente qualquer governo ou costume.",
    bio: "Hegel desenvolveu uma filosofia sistemática na qual liberdade, história e instituições se relacionam. Na filosofia do direito, a vida ética envolve família, sociedade civil e Estado. Seu conceito de liberdade vai além de fazer simplesmente o que se deseja.",
    intro: "Para Hegel, compreender a liberdade envolve examinar como ela se realiza na vida social e nas instituições. Sua análise das ações considera intenção e consequências; sua vida ética articula formação do caráter, deveres e direitos. O reconhecimento dos interesses individuais participa dessa relação com a vida coletiva.",
    book: { title: "Fenomenologia do Espírito", year: "1807", author: "G. W. F. Hegel", note: "Um percurso por diferentes formas de consciência, que inclui a análise do reconhecimento e da relação entre senhor e servo." },
    // Ficha conferida na pesquisa (03/11/2026); as posições continuam as do dossiê
  },
  {
    id: "schopenhauer",
    name: "Arthur Schopenhauer",
    dates: "1788–1860",
    origin: "Danzig",
    school: "pessimismo",
    idea: "A vida oscila como um pêndulo entre a dor e o tédio.",
    bio: "Por trás do mundo há uma vontade cega e insaciável que nos faz sofrer. A saída está na arte, na compaixão e na renúncia, ideias que aproximou do budismo.",
    book: { title: "Aforismos para a Sabedoria de Vida", year: "1851", note: "Conselhos práticos e irônicos sobre felicidade, reputação e solidão." },
  },
  {
    id: "mill",
    name: "John Stuart Mill",
    dates: "1806–1873",
    origin: "Londres",
    school: "utilitarismo",
    idea: "É melhor ser um Sócrates insatisfeito do que um tolo satisfeito.",
    bio: "Educado pelo pai num regime intenso (grego aos três anos), refinou o utilitarismo com a ideia de prazeres superiores e escreveu a defesa clássica da liberdade individual e do voto feminino.",
    book: { title: "Sobre a Liberdade", year: "1859", note: "O princípio do dano: o Estado só pode limitar alguém para proteger os outros." },
  },
  {
    id: "kierkegaard",
    name: "Søren Kierkegaard",
    dates: "1813–1855",
    origin: "Copenhague",
    school: "existencialismo",
    idea: "A vida só pode ser compreendida olhando para trás, mas deve ser vivida olhando para frente.",
    bio: "Considerado o primeiro existencialista. Falou da angústia de escolher, da fé como um salto que a razão não justifica e do indivíduo diante de Deus.",
    book: { title: "Temor e Tremor", year: "1843", note: "Sobre Abraão, a fé e o que significa acreditar contra toda razão." },
  },
  {
    id: "marx",
    name: "Karl Marx",
    dates: "1818–1883",
    origin: "Tréveris (Trier)",
    school: "marxismo",
    idea: "Os filósofos só interpretaram o mundo; o que importa é transformá-lo.",
    ideaParaphrase: true,
    ideaNote: "Paráfrase da tese XI sobre Feuerbach, escrita em 1845. A articulação entre compreender e transformar acompanha o conjunto das teses.",
    bio: "Marx analisou como relações de produção e conflitos de classe se ligam à vida social e política. Com Engels, discutiu como as ideias dominantes se relacionam com o poder material. Sua crítica do capitalismo examina a venda da força de trabalho e a transformação das relações sociais.",
    intro: "Marx investiga como produção, relações sociais e conflitos de classe estruturam formas de vida. Sua crítica liga ideias e instituições às condições em que surgem. A ação histórica ocorre em circunstâncias herdadas; em seus textos políticos, meios e programas precisam ser lidos em seu período. Parte importante dessa obra foi escrita com Engels.",
    book: { title: "Manifesto Comunista", year: "1848", author: "Karl Marx e Friedrich Engels", note: "Escrito com Engels, apresenta uma análise dos conflitos de classe e um programa político comunista." },
    // Ficha conferida na pesquisa (03/11/2026); as posições continuam as do dossiê
  },
  {
    id: "james",
    name: "William James",
    dates: "1842–1910",
    origin: "Nova York",
    school: "pragmatismo",
    idea: "A verdade se prova na experiência, considerando suas consequências no conjunto e a longo prazo.",
    bio: "Psicólogo e filósofo, um dos criadores do pragmatismo. Avaliava ideias pelas diferenças práticas que fazem e defendeu o direito de crer quando as provas não decidem.",
    book: { title: "Pragmatismo", year: "1907", note: "Palestras que apresentam o método pragmático para resolver disputas filosóficas." },
  },
  {
    id: "nietzsche",
    name: "Friedrich Nietzsche",
    dates: "1844–1900",
    origin: "Röcken",
    school: "perspectivismo",
    idea: "Deus está morto. E nós o matamos.",
    bio: "Anunciou o fim dos valores tradicionais e desafiou cada um a criar os seus. Criticou a moral cristã, a ideia de verdade absoluta e o conformismo do rebanho.",
    book: { title: "Assim Falou Zaratustra", year: "1883–1885", note: "Um livro-poema sobre o além-do-homem, o eterno retorno e a criação de valores." },
  },
  {
    id: "russell",
    name: "Bertrand Russell",
    dates: "1872–1970",
    origin: "País de Gales",
    school: "analitica",
    idea: "No mundo moderno, os estúpidos estão cheios de certeza, e os inteligentes, cheios de dúvida.",
    bio: "Lógico, matemático e ativista pela paz. Ajudou a fundar a filosofia analítica, defendeu a ciência como modelo de conhecimento e escreveu por que não era cristão.",
    book: { title: "Os Problemas da Filosofia", year: "1912", note: "A melhor introdução curta às grandes perguntas sobre conhecimento e realidade." },
  },
  {
    id: "sartre",
    name: "Jean-Paul Sartre",
    dates: "1905–1980",
    origin: "Paris",
    school: "existencialismo",
    idea: "O homem está condenado a ser livre.",
    bio: "O rosto do existencialismo francês. Não há natureza humana nem Deus para nos guiar: somos o que fazemos de nós, e responsáveis por cada escolha.",
    book: { title: "O Existencialismo é um Humanismo", year: "1946", note: "Uma palestra curta que resume o existencialismo e responde aos críticos." },
  },
  {
    id: "beauvoir",
    name: "Simone de Beauvoir",
    dates: "1908–1986",
    origin: "Paris",
    school: "existencialismo",
    idea: "Ninguém nasce mulher: torna-se mulher.",
    bio: "Filósofa e romancista com contribuições próprias ao existencialismo, à ética e ao feminismo. Investigou como condições sociais e históricas limitam a liberdade das mulheres e apresentam essas limitações como destino natural.",
    book: { title: "O Segundo Sexo", year: "1949", note: "A análise de como a mulher foi construída como o outro do homem." },
  },
  {
    id: "arendt",
    name: "Hannah Arendt",
    dates: "1906–1975",
    origin: "Hanôver",
    school: "republicanismo",
    idea: "A banalidade do mal.",
    bio: "Fugiu do nazismo e dedicou a vida a entender o totalitarismo. Defendeu a ação política, o espaço público e a pluralidade como o que nos torna humanos.",
    book: { title: "A Condição Humana", year: "1958", note: "Trabalho, obra e ação: o que fazemos quando estamos ativos no mundo." },
  },
  {
    id: "camus",
    name: "Albert Camus",
    dates: "1913–1960",
    origin: "Argélia",
    school: "absurdismo",
    idea: "É preciso imaginar Sísifo feliz.",
    bio: "Romancista e Nobel de Literatura. O universo não responde à nossa busca de sentido, e isso é o absurdo. A resposta não é desistir, mas se revoltar e viver com intensidade.",
    book: { title: "O Mito de Sísifo", year: "1942", note: "Um ensaio sobre o absurdo que começa perguntando se a vida vale a pena." },
  },
  {
    id: "rand",
    name: "Ayn Rand",
    dates: "1905–1982",
    origin: "São Petersburgo",
    school: "objetivismo",
    idea: "A realidade existe independente da consciência.",
    bio: "Fugiu da Rússia soviética e criou o objetivismo: realidade objetiva, razão como único guia, egoísmo racional como ética e capitalismo sem regulação como sistema ideal.",
    book: { title: "A Virtude do Egoísmo", year: "1964", note: "Ensaios que defendem o interesse próprio racional como base da moral." },
  },
  {
    id: "rawls",
    name: "John Rawls",
    dates: "1921–2002",
    origin: "Baltimore",
    school: "liberalismo",
    idea: "A justiça é a primeira virtude das instituições sociais.",
    bio: "Um dos filósofos políticos mais influentes do século XX. Propôs pensar a justiça por trás de um véu de ignorância, sem saber que lugar ocuparíamos na sociedade.",
    book: { title: "Uma Teoria da Justiça", year: "1971", note: "Liberdades iguais para todos e desigualdades só quando beneficiam os mais desfavorecidos." },
    // Rawls evita de propósito metafísica, religião, verdade e o bem de cada um ("liberalismo político")
  },
  {
    id: "foucault",
    name: "Michel Foucault",
    dates: "1926–1984",
    origin: "Poitiers",
    school: "pos-estruturalismo",
    idea: "Onde há poder, há resistência.",
    bio: "Estudou prisões, hospícios e a sexualidade para mostrar como saber e poder se produzem juntos. O que chamamos de normal ou verdadeiro tem uma história.",
    book: { title: "Vigiar e Punir", year: "1975", note: "Do suplício público à prisão moderna: como a sociedade aprendeu a disciplinar corpos." },
  },
  {
    id: "singer",
    name: "Peter Singer",
    dates: "1946–",
    origin: "Melbourne",
    school: "utilitarismo",
    idea: "O sofrimento conta, não importa de quem seja.",
    bio: "Utilitarista australiano que levou a ética para a vida prática: direitos dos animais, doação para combater a pobreza extrema e o altruísmo eficaz.",
    book: { title: "Libertação Animal", year: "1975", note: "O livro que deu origem ao movimento moderno pelos direitos dos animais." },
  },
  {
    id: "confucio",
    name: "Confúcio",
    dates: "551–479 a.C. (tradição)",
    origin: "Lu (China)",
    school: "confucionismo",
    idea: "Não faça aos outros o que não quer que façam a você.",
    bio: "Mestre chinês que ensinou que a boa sociedade nasce de pessoas virtuosas, do respeito aos ritos e das relações bem cuidadas, da família ao governo.",
    book: { title: "Os Analectos", year: "séc. V–III a.C.", note: "Frases e diálogos do mestre, reunidos por discípulos ao longo de gerações." },
  },
  {
    id: "laotse",
    name: "Lao-Tsé",
    dates: "séc. VI a.C. (tradição)",
    origin: "China",
    school: "taoismo",
    idea: "O Tao que pode ser dito não é o Tao eterno.",
    bio: "Figura meio lendária a quem se atribui o fundamento do taoísmo. Ensinou a agir sem forçar, a seguir o fluxo da natureza e a desconfiar das ambições humanas.",
    book: { title: "Tao Te Ching", year: "séc. IV–III a.C. (formação do texto)", note: "Na versão recebida, 81 capítulos sobre o caminho, a simplicidade e a força do que é suave. A autoria e a formação do texto são discutidas." },
  },
  {
    id: "buda",
    name: "Buda",
    dates: "c. séc. V a.C.",
    origin: "Lumbini (Nepal)",
    school: "budismo",
    idea: "A sede, o desejo que se agarra, é a origem do sofrimento.",
    bio: "Segundo a tradição, Sidarta Gautama deixou uma vida privilegiada para buscar a libertação do sofrimento. Os ensinamentos transmitidos em seu nome tratam da impermanência das coisas condicionadas, do não eu e do caminho para a libertação.",
    book: { title: "Dhammapada", year: "séc. III a.C.", note: "Versos curtos que reúnem os ensinamentos éticos do Buda." },
  },
];

const DOSSIES = dossies as Record<string, { recorte: string; dims: Record<DimId, Stance> }>;

export const PHILOSOPHERS: Philosopher[] = BASE.map((p) => {
  const d = DOSSIES[p.id];
  const position = Object.fromEntries(Object.entries(d.dims).map(([id, s]) => [id, s.value])) as Record<DimId, number | null>;
  return { ...p, position, stance: d.dims, recorte: d.recorte };
});

export const PHILOSOPHER_BY_ID = Object.fromEntries(PHILOSOPHERS.map((p) => [p.id, p])) as Record<string, Philosopher>;
