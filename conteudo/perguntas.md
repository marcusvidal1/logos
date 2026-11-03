# As 30 perguntas (versão Diálogo)

Texto das perguntas do teste, com as três camadas que o site mostra (situação, entenda, aprofunde), o sentido de cada item e os filósofos de cada lado. É a fonte do site: `npm run dados` lê este arquivo, gera `src/data/perguntas.json` e confere se cada filósofo citado tem, nos [dossiês](dossies.md), posição explícita ou reconstruída do mesmo lado. Depois de editar, rode o script de novo.

## Como cada pergunta está montada

- **Sentido.** (+) quer dizer que concordar reforça a afirmação do raio (ou o polo +1 do tema); (−) quer dizer que concordar a enfraquece. Em cada raio há um item de cada sentido, para equilibrar quem tende a concordar com tudo.
- **Respostas previstas:** Concordo totalmente, Concordo, Depende, Discordo, Discordo totalmente e os botões Não sei e Não entendi a pergunta. Os dois ficam fora da conta.
- **O que a pessoa vê:** o enunciado e, só nos dilemas, a *Situação* (a cena sem a qual o dilema não existe, descrita sem tomar partido). Afirmações não têm texto acima do enunciado: um exemplo ali funcionava como argumento a favor e facilitava concordar.
- **Três camadas no texto:** *Entenda* (o que está em jogo, a melhor razão de cada lado e o que a resposta não diz sobre a pessoa), *Exemplos* nas afirmações (um a favor e um contra) e *Aprofunde* (termo técnico, filósofos de cada lado e verbete).
- **Na página do teste:** ao abrir "Entenda", a pessoa vê primeiro quem concordaria e quem discordaria; a explicação completa (Entenda, exemplos, termos e verbetes) fica em "Aprofunde", logo abaixo.
- **Filósofos citados.** Os do catálogo só entram com posição **explícita** ou **reconstruída** nos [dossiês](dossies.md), nunca com posição disputada ou não documentada. Quando o catálogo não tem dois nomes de um lado, entram autores de fora dele, marcados com "(fora do catálogo)". As notas são paráfrases, não citações.
- **Experimento mental histórico** (com autor e ano) vs. **cenário do site** (criado para o Logos): cada dilema diz qual é.
- Sentido dos temas fora da rosa: o mesmo registrado no topo dos dossiês.

## Tabela-resumo

| # | id | Raio ou tema | Sentido | Tipo |
|---:|---|---|:-:|---|
| 1 | `materia` | 1 · Tudo é físico | + | afirmação |
| 2 | `mente` | 1 · Tudo é físico | − | dilema (histórico: Jackson, 1982) |
| 3 | `escolha-propria` | 2 · Nossas escolhas são livres | + | afirmação |
| 4 | `cerebro` | 2 · Nossas escolhas são livres | − | dilema (histórico: Libet, 1983) |
| 5 | `matematica` | 3 · Dá para saber coisas só pensando | + | afirmação |
| 6 | `folha-branco` | 3 · Dá para saber coisas só pensando | − | afirmação |
| 7 | `verdade-independente` | 4 · A verdade não depende de nós | + | afirmação |
| 8 | `poder-verdade` | 4 · A verdade não depende de nós | − | afirmação |
| 9 | `certeza` | 5 · É possível ter certeza | + | afirmação |
| 10 | `sonho` | 5 · É possível ter certeza | − | dilema (cenário do site, com base em Descartes) |
| 11 | `causa-primeira` | 6 · Existe uma realidade divina | + | afirmação |
| 12 | `mal` | 6 · Existe uma realidade divina | − | afirmação |
| 13 | `errado-sempre` | 7 · Há certo e errado para todos | + | afirmação |
| 14 | `criacao-humana` | 7 · Há certo e errado para todos | − | afirmação |
| 15 | `bonde` | 8 · O que importa é o resultado | + | dilema (histórico: Foot, 1967; Thomson, 1976) |
| 16 | `mentira` | 8 · O que importa é o resultado | − | dilema (histórico: Kant e Constant, 1797) |
| 17 | `vida-prazerosa` | 9 · Prazer é o centro da vida boa | + | afirmação |
| 18 | `maquina` | 9 · Prazer é o centro da vida boa | − | dilema (histórico: Nozick, 1974) |
| 19 | `dano` | 10 · O indivíduo vem antes do grupo | + | afirmação |
| 20 | `comunidade` | 10 · O indivíduo vem antes do grupo | − | afirmação |
| 21 | `inventar` | 11 · O sentido da vida é criado por nós | + | afirmação |
| 22 | `proposito` | 11 · O sentido da vida é criado por nós | − | afirmação |
| 23 | `transformar` | 12 · As instituições precisam mudar | + | afirmação |
| 24 | `tradicao` | 12 · As instituições precisam mudar | − | afirmação |
| 25 | `genes` | Tema · o passado fixa todas as decisões | + | afirmação |
| 26 | `veu` | Tema · desigualdades devem favorecer os menos favorecidos | + | dilema (histórico: Rawls, 1971) |
| 27 | `teletransporte` | Tema · a pessoa acompanha a consciência | + | dilema (adaptado de Locke, *Ensaio* II.27.15) |
| 28 | `eletrons` | Tema · teorias descrevem entidades inobserváveis | + | afirmação |
| 29 | `beleza` | Tema · Gosto se discute | + | dilema (cenário do site) |
| 30 | `animais` | Tema · Sentir dor basta | + | dilema (cenário do site) |

Os temas fora da rosa têm uma pergunta cada, por isso não há como equilibrar o sentido dentro deles. Os seis estão em (+), o que deixa a convenção mais simples de ler.

---

## Raio 1 · Tudo é físico

### 1. `materia` · (+) · afirmação

> **Tudo o que existe é, no fundo, feito de matéria e energia.**

**Entenda.** É a pergunta mais antiga da metafísica: o mundo se resume ao que a física descreve, ou existe algo além disso, como ideias, almas ou espírito? A melhor razão para concordar é o sucesso da ciência: até hoje, cada fenômeno bem explicado foi explicado por causas físicas. A melhor razão para discordar é que algumas coisas, como a experiência de sentir, os números ou o próprio pensamento, parecem não caber nessa descrição. A resposta não diz se você é religioso: há dualistas sem religião e religiosos que tentam conciliar fé e fisicalismo.

**Exemplos.** A favor: Uma pedra, uma árvore e o seu cérebro são feitos das mesmas partículas. Contra: A dor de bater o dedo na quina da mesa não parece ser só partículas em movimento.

**Aprofunde.** Termo: *fisicalismo* (ou materialismo) contra *dualismo* e *idealismo*.
- Concordariam: **Epicuro**: tudo, até a alma, é feito de átomos que se movem no vazio (*Carta a Heródoto* 39–44, 63–67). **Hobbes**: cada parte do universo é corpo (*Leviatã* 46). **Marx**: as ideias vêm da vida material, não o contrário (*A Ideologia Alemã*).
- Discordariam: **Platão**: as Formas e a alma não são corpos (*Fédon* 78b–80b). **Descartes**: mente e corpo são substâncias distintas (*Meditações* VI). **Agostinho**: Deus e a alma são incorpóreos (*Confissões* VII).
- Verbetes: SEP `physicalism`, `dualism`.

### 2. `mente` · (−) · dilema histórico

**Situação.** Imagine uma cientista que passou a vida num quarto preto e branco e dispõe de toda a informação física sobre a visão das cores, não apenas da ciência de sua época. Um dia ela sai e vê o vermelho pela primeira vez.
> **Ao ver o vermelho, ela aprende algo novo, que nenhuma ciência física poderia ter ensinado.**

**Entenda.** É o "quarto de Mary", experimento mental de Frank Jackson (1982). Se ela aprende algo, a experiência consciente seria mais do que fatos físicos. A melhor razão para concordar: parece óbvio que ver o vermelho traz uma novidade. A melhor razão para discordar: talvez ela só ganhe uma nova *habilidade* (reconhecer, imaginar), ou talvez, sabendo mesmo *toda* a física, já soubesse como é. Concordar não obriga você a acreditar em almas; obriga só a duvidar de que a física diga tudo.

**Aprofunde.** Termos: *argumento do conhecimento*, *qualia*.
- Concordariam: **Frank Jackson** (fora do catálogo): defendeu essa conclusão em "Epiphenomenal Qualia" (1982), mas posteriormente passou a rejeitar o argumento contra o fisicalismo. **Descartes**: a mente é outra substância (*Meditações* VI). **Schopenhauer**: a experiência interna revela o que a explicação causal não alcança (MVR I §18).
- Discordariam: **Hobbes**: sensações são movimentos no corpo (*Leviatã* 1). **Daniel Dennett** (fora do catálogo): sabendo toda a física, Mary não se surpreenderia (*Consciousness Explained*, 1991). **David Lewis** (fora do catálogo): ela ganha uma habilidade, não um fato ("What Experience Teaches", 1988).
- Verbetes: SEP `qualia-knowledge`; IEP `know-arg`.

## Raio 2 · Nossas escolhas são livres

### 3. `escolha-propria` · (+) · afirmação

> **Quando faço o que decidi, por minhas próprias razões e sem ninguém me forçar, a escolha é livre de verdade.**

**Entenda.** A pergunta é se existe liberdade de verdade nas nossas escolhas. Para os **compatibilistas** (Hobbes, Locke, Hume, Mill), ser livre é agir pela própria vontade, sem coação, mesmo que essa vontade tenha causas. Para os **libertaristas** (Kant, Sartre, William James), é preciso mais, mas eles também concordariam com esta frase. Quem discorda são os que veem a sensação de liberdade como ilusão. A melhor razão para concordar: é exatamente essa diferença, entre decidir e ser forçado, que usamos para elogiar, culpar e prometer. A melhor razão para discordar: se as minhas razões vieram de causas que eu não escolhi, "minhas próprias razões" é só o nome do último elo da corrente. Concordar não diz se você acredita que tudo tem causa; isso é a pergunta 25. Quem concorda com as duas está perto do compatibilismo.

**Exemplos.** A favor: Você pensou, pesou os prós e os contras e decidiu mudar de emprego, sem ninguém mandar nem ameaçar. Contra: As razões que pesaram vieram da sua criação, do seu temperamento e do que você viveu, e você não escolheu nada disso.

**Por que mudou.** O item antigo (`voltar-tempo`: "se o tempo voltasse e tudo fosse igual, eu poderia ter escolhido diferente") mede só a liberdade dos libertaristas. Os compatibilistas discordam dele e mesmo assim se acham livres, então o raio os colocaria no meio. Com este item, compatibilistas e libertaristas ficam altos no raio 2, e a diferença entre eles aparece no tema do determinismo (pergunta 25). A pergunta de voltar no tempo fica como texto de aprofundamento: é o critério das "possibilidades alternativas".

**Aprofunde.** Termos: *compatibilismo*, *libertarismo* (sobre o livre-arbítrio, não o político), *possibilidades alternativas*, *determinismo radical*.
- Concordariam: **Hume**: liberdade é o poder de agir ou não conforme a vontade, e é compatível com a necessidade (*Investigação* VIII.23). **Locke**: liberdade é o poder de agir conforme se quer (*Ensaio* II.21.8–27). **Kant**: deves, logo podes: a lei moral pressupõe a liberdade (*Crítica da Razão Prática* 5:30).
- Discordariam: **Espinosa**: os homens se julgam livres porque ignoram as causas das suas ações (*Ética* I, apêndice). **Schopenhauer**: posso fazer o que quero, mas não querer o que quero (*Sobre a Liberdade da Vontade*, 3). **Nietzsche**: a vontade livre é um erro inventado para julgar e punir (*Crepúsculo dos Ídolos*, "Os quatro grandes erros" 7).
- Para ir além: se o tempo voltasse e tudo fosse igual, você poderia ter escolhido diferente? Libertaristas dizem que sim; compatibilistas, em geral, que não, e que isso não tira a liberdade. SEP `alternative-possibilities`.
- Verbetes: SEP `freewill`, `compatibilism`, `incompatibilism-theories`.

### 4. `cerebro` · (−) · dilema histórico

**Situação.** Num experimento de 1983, Benjamin Libet pediu que pessoas mexessem o dedo quando quisessem. Ele registrou atividade no cérebro preparando o movimento alguns décimos de segundo antes de elas relatarem que tinham decidido. Os cientistas ainda discutem o que essa atividade significa.
> **Se o cérebro se prepara antes de eu perceber que decidi, a sensação de escolher livremente é uma ilusão.**

**Entenda.** A questão é se a sensação de ser o autor das próprias escolhas corresponde ao que acontece. A melhor razão para concordar: se a decisão já está em curso antes da consciência, "eu escolhi" parece um comentário feito depois. A melhor razão para discordar: o experimento mede um movimento trivial, sem razões em jogo; o próprio Libet achava que ainda podemos vetar o movimento; e críticos como Alfred Mele mostram que a atividade medida pode ser preparação, não decisão. Concordar não diz que você acha que ninguém é responsável por nada; diz só que desconfia da sensação de liberdade.

**Por que mudou.** O item antigo (`culpa`) pedia para culpar alguém que sofreu abusos e tem um tumor. Tinha o mesmo sentido que `voltar-tempo` e o cenário puxava quase todos para o mesmo lado (um tumor reduz a responsabilidade até para quem acredita em livre-arbítrio). O tema da culpa fica para o texto de aprofundamento.

**Aprofunde.** Termos: *epifenomenismo da vontade*, *experimentos de Libet*.
- Concordariam: **Espinosa**: os homens têm consciência das suas vontades, mas ignoram as causas delas (*Ética* II, prop. 35, escólio). **Schopenhauer**: a sensação de "posso fazer o que quero" não prova a liberdade da vontade (*Sobre a Liberdade da Vontade*, 2–3). **Nietzsche**: a vontade livre é uma invenção para julgar e punir (*Crepúsculo dos Ídolos*, "Os quatro grandes erros" 7).
- Discordariam: **Hume**: liberdade é poder agir conforme a própria vontade, e isso é real mesmo com causas (*Investigação* VIII.23). **Kant**: a liberdade é condição da moral (*Fundamentação* III). **Sartre**: os motivos só pesam porque escolhemos dar peso a eles (*O Ser e o Nada* IV.1).
- Verbetes: SEP `freewill`, `compatibilism`. Leitura crítica: Alfred Mele, *Free: Why Science Hasn't Disproved Free Will* (2014).

## Raio 3 · Dá para saber coisas só pensando

### 5. `matematica` · (+) · afirmação

> **Algumas verdades, como as da matemática, podem ser conhecidas só pensando, sem observar o mundo.**

**Entenda.** O debate é sobre a fonte do conhecimento. A melhor razão para concordar: certas verdades parecem necessárias e universais, e nenhuma observação mostra que algo *tem* de ser assim. A melhor razão para discordar: talvez a matemática seja uma generalização muito antiga da experiência, ou uma ferramenta que poderíamos revisar. Concordar não faz de você alguém que despreza a ciência; quase todos os racionalistas também observam o mundo.

**Exemplos.** A favor: Você não precisa contar maçãs para saber que 7 + 5 = 12. Contra: Uma criança só aprende o que é "sete" contando coisas.

**Aprofunde.** Termos: *conhecimento a priori*, *racionalismo*.
- Concordariam: **Platão**: aprender é recordar o que a alma já sabia (*Mênon* 81–86). **Descartes**: as verdades geométricas são conhecidas pela razão (*Meditações* V). **Kant**: 7 + 5 = 12 é conhecimento *a priori* (*Crítica da Razão Pura* B14–16).
- Discordariam: **Mill**: até a matemática vem de generalizações da experiência (*Sistema de Lógica* II.5–6). **Ayn Rand**: todo conhecimento começa pela percepção (*Introdução à Epistemologia Objetivista*). **W. V. O. Quine** (fora do catálogo): nenhuma crença está imune a ser revista pela experiência ("Dois Dogmas do Empirismo", 1951).
- Verbetes: SEP `apriori`, `rationalism-empiricism`.

### 6. `folha-branco` · (−) · afirmação

> **Nascemos como uma folha em branco: tudo o que sabemos vem da experiência.**

**Entenda.** É a tese da *tábula rasa*. A pergunta é se a mente já vem com ideias ou estruturas prontas, ou se é toda preenchida pelo que vivemos. A melhor razão para concordar: não há como apontar uma ideia que alguém tenha sem nunca ter vivido nada. A melhor razão para discordar: aprender exige alguma estrutura prévia, como as noções de espaço, tempo e causa, sem a qual a experiência nem se organizaria. Atenção: concordar com a origem das ideias não obriga a negar a pergunta 5. Locke, o pai da "folha em branco", achava a matemática demonstrável só pensando, a partir das ideias já adquiridas.

**Exemplos.** A favor: Um recém-nascido não sabe nada sobre o mundo. Contra: Nas primeiras horas de vida, um bebê já segue com os olhos um desenho de rosto mais do que um desenho embaralhado (Goren, Sarty e Wu, 1975), e com poucos dias prefere a voz da mãe à de outra mulher (DeCasper e Fifer, 1980).

**Aprofunde.** Termos: *empirismo*, *inatismo*.
- Concordariam: **Locke**: a mente é como papel em branco (*Ensaio* II.1.2), embora aceite demonstrações na matemática (*Ensaio* IV.2–3). **Mill**: até os axiomas vêm da experiência (*Sistema de Lógica* II.5). **Epicuro**: as sensações são o critério da verdade (DL X.31).
- Discordariam: **Platão**: a alma conhece as Formas antes de nascer (*Fédon* 72e–77a). **Descartes**: as ideias de Deus e de si mesmo são inatas (*Meditações* III). **Kant**: todo conhecimento começa com a experiência, mas nem todo vem dela (*Crítica da Razão Pura* B1).
- Verbetes: SEP `innateness-history`, `rationalism-empiricism`.

## Raio 4 · A verdade não depende de nós

### 7. `verdade-independente` · (+) · afirmação

> **Existe uma verdade sobre as coisas que não depende do que pessoas ou culturas pensam.**

**Entenda.** Para realistas, a verdade está no mundo; para outros, ela depende de linguagem, cultura ou utilidade. A melhor razão para concordar: sem uma verdade independente, não haveria sentido em dizer que alguém se enganou. A melhor razão para discordar: nunca temos acesso ao mundo fora da nossa linguagem e dos nossos conceitos, então "a verdade em si" seria uma ideia vazia. Concordar não quer dizer achar que já sabemos a verdade sobre tudo; dá para ser realista e muito cauteloso ao mesmo tempo (veja o raio 5).

**Exemplos.** A favor: Se toda a humanidade acreditasse que a Terra é plana, ela continuaria redonda. Contra: Plutão deixou de ser planeta em 2006 porque a União Astronômica Internacional mudou a definição de "planeta".

**Aprofunde.** Termos: *realismo*, *teoria da correspondência*.
- Concordariam: **Aristóteles**: dizer do que é que é, e do que não é que não é, é verdadeiro (*Metafísica* IV.7). **Russell**: uma crença é verdadeira quando corresponde a um fato (*Os Problemas da Filosofia* 12). **Ayn Rand**: a existência existe, quer saibamos ou não (*A Revolta de Atlas*).
- Discordariam: **Protágoras** (fora do catálogo): o homem é a medida de todas as coisas (Platão, *Teeteto* 152a). **Richard Rorty** (fora do catálogo): não há como comparar nossas crenças com um mundo sem descrição (*A Filosofia e o Espelho da Natureza*, 1979). **Hobbes**: verdadeiro e falso são atributos da fala, não das coisas (*Leviatã* 4).
- Verbetes: SEP `truth`, `truth-correspondence`.

### 8. `poder-verdade` · (−) · afirmação

> **O que uma sociedade aceita como verdade é definido por quem tem poder, e não existe um ponto de vista neutro acima disso.**

**Entenda.** O item antigo dizia só que a verdade aceita "depende muito" do poder, o que quase todo mundo aceita sem tomar posição sobre a verdade em si. A segunda metade ("não existe um ponto de vista neutro") liga a frase ao raio. A melhor razão para concordar: a história mostra "verdades" científicas e morais que serviam a quem mandava. A melhor razão para discordar: descobrir a origem de uma ideia não diz se ela é falsa, e a própria denúncia do poder pressupõe que existem fatos sobre o poder. Concordar não é achar que todo conhecimento é mentira; é achar que nenhum está acima da disputa. Marx, Nietzsche e Foucault são citados com frequência aqui, mas a posição deles sobre a verdade em si é disputada (veja os dossiês), por isso não aparecem abaixo.

**Exemplos.** A favor: A homossexualidade constou como doença na classificação da Organização Mundial da Saúde até 1990, quando a Assembleia Mundial da Saúde aprovou retirá-la. Contra: A Terra girava em torno do Sol mesmo quando Galileu foi condenado, em 1633, por defender isso.

**Aprofunde.** Termos: *construtivismo social*, *genealogia*.
- Concordariam: **Hobbes**: cabe ao soberano julgar quais doutrinas podem ser ensinadas (*Leviatã* 18). **Protágoras** (fora do catálogo): o homem é a medida (Platão, *Teeteto* 152a). **Richard Rorty** (fora do catálogo): a verdade é o que nossos pares nos deixam afirmar (*A Filosofia e o Espelho da Natureza*, 1979).
- Discordariam: **Arendt**: os fatos são teimosos, e nenhum poder consegue apagá-los de todo ("Verdade e Política", 1967). **Platão**: contra Trasímaco, a justiça não é o interesse do mais forte (*República* I). **Paul Boghossian** (fora do catálogo): a tese de que todo fato é construção social é incoerente (*Fear of Knowledge*, 2006).
- Verbetes: SEP `truth`, `foucault`.

## Raio 5 · É possível ter certeza

### 9. `certeza` · (+) · afirmação

> **Podemos ter certeza absoluta de pelo menos algumas coisas.**

**Entenda.** Os céticos dizem que sempre podemos estar enganados; outros procuram ao menos um ponto firme que resista a qualquer dúvida. A melhor razão para concordar: algumas coisas parecem impossíveis de negar, como "estou pensando agora" ou "algo não pode ser e não ser ao mesmo tempo". A melhor razão para discordar: até essas certezas dependem do nosso raciocínio, que pode falhar. Discordar não faz de você alguém que não acredita em nada; dá para viver com crenças firmes sem certeza absoluta.

**Exemplos.** A favor: Mesmo duvidando de tudo, você não pode duvidar de que está duvidando. Contra: Você já teve certeza de algo que depois descobriu estar errado.

**Aprofunde.** Termos: *fundacionismo*, *ceticismo*, *falibilismo*.
- Concordariam: **Descartes**: mesmo duvidando de tudo, não posso duvidar de que penso (*Meditações* II). **Aristóteles**: o princípio de não contradição é o mais certo de todos (*Metafísica* IV.3). **Agostinho**: "se me engano, existo" (*A Cidade de Deus* XI.26).
- Discordariam: **Montaigne**: "que sei eu?" (*Ensaios* II.12). **Hume**: um ceticismo mitigado, em que a natureza nos faz crer sem que a razão prove (*Investigação* XII). **Russell**: o valor da filosofia está na própria incerteza (*Os Problemas da Filosofia* 15).
- Verbetes: SEP `skepticism`, `skepticism-ancient`.

### 10. `sonho` · (−) · dilema (cenário do site)

**Situação.** Ontem à noite você sonhou que estava acordado, lendo algo numa tela. No sonho, tudo parecia perfeitamente real.
> **É impossível provar que eu não estou sonhando ou vivendo numa simulação agora.**

**Entenda.** Descartes usou o sonho e um gênio maligno para duvidar de tudo; a versão moderna é a hipótese da simulação. A melhor razão para concordar: qualquer prova que eu desse poderia fazer parte do sonho. A melhor razão para discordar: a própria ideia de sonho só faz sentido em contraste com a vigília, e exigir prova de tudo é pedir demais. O cenário é do site; a dúvida do sonho é de Descartes (*Meditações* I). Concordar não quer dizer que você acha que está sonhando, só que não dá para provar o contrário.

**Aprofunde.** Termos: *argumento do sonho*, *ceticismo radical*.
- Concordariam: **Montaigne**: nossos sentidos e nosso juízo mudam o tempo todo (*Ensaios* II.12). **Zhuangzi** (fora do catálogo): sonhou que era uma borboleta e não soube mais quem sonhava quem (*Zhuangzi*, cap. 2). **Barry Stroud** (fora do catálogo): o desafio cético não tem resposta fácil (*The Significance of Philosophical Scepticism*, 1984).
- Discordariam: **Descartes**: levantou a dúvida, mas achou que Deus garante que não somos enganados (*Meditações* VI). **Aristóteles**: perguntar se estamos acordados é exigir razão para tudo (*Metafísica* IV.6). **Ayn Rand**: duvidar da realidade já pressupõe que ela existe (*Introdução à Epistemologia Objetivista*).
- Verbetes: SEP `skepticism`, `descartes-epistemology`.

## Raio 6 · Existe uma realidade divina

### 11. `causa-primeira` · (+) · afirmação

> **A existência do universo exige uma causa primeira, que podemos chamar de Deus.**

**Entenda.** É o argumento cosmológico: a cadeia de causas não pode recuar ao infinito, então algo teria começado tudo. A melhor razão para concordar: "por que existe algo, e não nada?" parece pedir uma resposta que não seja mais uma coisa do mundo. A melhor razão para discordar: se tudo precisa de causa, a causa primeira também precisaria; e talvez o universo simplesmente exista, ou a cadeia seja infinita. Atenção: dá para acreditar em Deus e rejeitar esta prova. Kant fez exatamente isso.

**Exemplos.** A favor: Cada coisa tem uma causa, que tem outra causa, que tem outra…, e a cadeia parece precisar de um começo. Contra: Se tudo precisa de uma causa, a causa primeira também precisaria de uma.

**Aprofunde.** Termos: *argumento cosmológico*, *primeiro motor*.
- Concordariam: **Tomás de Aquino**: três das cinco vias partem do movimento, da causa e da contingência (*Suma Teológica* I, q.2, a.3). **Aristóteles**: deve existir um primeiro motor imóvel (*Metafísica* XII.7). **Descartes**: a ideia de um ser perfeito exige uma causa perfeita (*Meditações* III).
- Discordariam: **Schopenhauer**: a prova usa o princípio de causa como um táxi, que se dispensa ao chegar ao destino (*Sobre a Quádrupla Raiz do Princípio de Razão Suficiente* §20). **Ayn Rand**: a existência existe e não precisa de criador (*A Revolta de Atlas*). **Kant**: acredita em Deus por razões morais, mas mostra que esta prova não se sustenta (*Crítica da Razão Pura* A603).
- Verbetes: SEP `cosmological-argument`.

### 12. `mal` · (−) · afirmação

> **Se existisse um Deus bom e todo-poderoso, não haveria tanto sofrimento inútil no mundo.**

**Entenda.** É o problema do mal, que desde Lactâncio (séc. IV) se atribui a Epicuro, embora não esteja nos textos dele. A melhor razão para concordar: um Deus que pode impedir o mal e não impede não seria bom. A melhor razão para discordar: talvez o sofrimento seja o preço de um bem maior, como a liberdade, ou talvez não tenhamos como julgar o que é "inútil". Concordar não é necessariamente ser ateu: o argumento atinge um Deus *bom e todo-poderoso*, não qualquer ideia do divino.

**Exemplos.** A favor: Terremotos e doenças fazem crianças sofrerem sem ter feito nada. Contra: Talvez um mundo com liberdade e leis naturais estáveis traga junto um sofrimento cujo sentido não conseguimos ver.

**Aprofunde.** Termos: *problema do mal*, *teodiceia*.
- Concordariam: **Camus**: em *A Peste* (1947), o médico Rieux recusa uma criação em que crianças são torturadas. **Schopenhauer**: o otimismo, diante do sofrimento do mundo, é uma forma de pensar perversa (MVR I §59; II, cap. 46). **J. L. Mackie** (fora do catálogo): "Evil and Omnipotence" (1955).
- Discordariam: **Agostinho**: o mal não é uma substância criada por Deus, mas a vontade que se afasta dele (*Confissões* VII.12–16; *Do Livre-Arbítrio* I). **Tomás de Aquino**: Deus permite males para tirar deles bens maiores (*Suma Teológica* I, q.2, a.3, ad 1). **Leibniz** (fora do catálogo): este é o melhor dos mundos possíveis (*Teodiceia*, 1710).
- Verbetes: SEP `evil`.

## Raio 7 · Há certo e errado para todos

### 13. `errado-sempre` · (+) · afirmação

> **Algumas coisas são erradas em qualquer época e em qualquer cultura.**

**Entenda.** A escravidão já era errada antes de ser proibida, ou passou a ser errada quando mudamos de opinião? A melhor razão para concordar: se a moral dependesse só da época, não daria para dizer que uma sociedade *progrediu* ao abolir a escravidão. A melhor razão para discordar: os valores variam muito entre culturas, e cada uma chama de natural o que aprendeu. Concordar não quer dizer achar que a *sua* cultura acertou em tudo, só que existe algo em que se pode acertar ou errar.

**Exemplos.** A favor: Hoje quase todos concordam que a escravidão era errada mesmo quando muitas sociedades a aceitavam. Contra: Comer certos animais é normal numa cultura e proibido em outra.

**Aprofunde.** Termos: *realismo moral*, *universalismo*, *relativismo*.
- Concordariam: **Tomás de Aquino**: a lei natural é a mesma para todos nos primeiros princípios (*Suma Teológica* I-II, q.94, a.4). **Kant**: a lei moral vale para todo ser racional (*Fundamentação* 4:389). **Platão**: a Justiça é uma Forma, igual para todos (*República* VI–VII).
- Discordariam: **Nietzsche**: os valores têm história, e não existe uma moral única para todos (*Genealogia da Moral*, prefácio). **Sartre**: não existem valores *a priori* (*O Existencialismo é um Humanismo*). **J. L. Mackie** (fora do catálogo): não existem valores objetivos (*Ethics: Inventing Right and Wrong*, 1977).
- Verbetes: SEP `moral-relativism`, `natural-law-ethics`.

### 14. `criacao-humana` · (−) · afirmação

> **Os valores morais são criações humanas, assim como a língua ou a culinária.**

**Entenda.** Se não existe um Deus nem uma natureza que defina o bem, a moral seria algo que inventamos. Isso a tornaria arbitrária, ou apenas humana? A melhor razão para concordar: é difícil dizer onde, no mundo físico, estaria o "errado". A melhor razão para discordar: se a moral fosse como a culinária, condenar a crueldade seria só uma questão de gosto. Concordar não quer dizer achar que tudo vale: uma língua também tem regras, e há criações humanas melhores que outras.

**Exemplos.** A favor: Cada povo tem a sua língua, a sua culinária e as suas regras. Contra: É difícil achar uma cultura que aprove torturar uma criança por diversão.

**Aprofunde.** Termos: *antirrealismo moral*, *construtivismo*.
- Concordariam: **Nietzsche**: o ser humano é o animal que avalia, e os valores são criados (*Zaratustra* I, "Das mil e uma metas"). **Sartre**: ao escolher, criamos os valores (*O Existencialismo é um Humanismo*). **J. L. Mackie** (fora do catálogo): a moral é inventada, não descoberta (*Ethics: Inventing Right and Wrong*, 1977).
- Discordariam: **Platão**: o Bem existe independente de nós (*República* VI). **Ayn Rand**: os valores derivam da natureza objetiva do ser humano ("A Ética Objetivista", 1964). **Kant**: a lei moral vem da razão, a mesma em todos (*Fundamentação*).
- Verbetes: SEP `moral-anti-realism`, `moral-relativism`.

## Raio 8 · O que importa é o resultado

### 15. `bonde` · (+) · dilema histórico

**Situação.** Um bonde desgovernado vai atropelar cinco pessoas. Você está ao lado de uma alavanca que desvia o bonde para outro trilho, onde há uma pessoa.
> **Eu devo puxar a alavanca: uma morte é menos ruim do que cinco.**

**Entenda.** É o dilema do bonde. Philippa Foot criou o caso em 1967, com o condutor do bonde; a versão da alavanca é de Judith Jarvis Thomson (1976). A melhor razão para concordar: cinco vidas contam mais que uma. A melhor razão para discordar: desviar faz de você a causa de uma morte que não aconteceria sem você, e as pessoas não são números que se somam. Concordar com este caso não faz de você utilitarista; muita gente puxa a alavanca e se recusa a empurrar alguém de uma ponte para parar o bonde.

**Aprofunde.** Termos: *consequencialismo*, *deontologia*, *doutrina do duplo efeito*.
- Concordariam: **Bentham**: o certo é o que produz mais felicidade e menos dor (*Introdução aos Princípios da Moral e da Legislação* I). **Peter Singer**: o certo é o que tem as melhores consequências para todos os afetados (*Ética Prática* 1). **Philippa Foot** (fora do catálogo): no caso original, o condutor pode desviar, porque é escolher entre matar um ou matar cinco ("The Problem of Abortion and the Doctrine of the Double Effect", 1967).
- Discordariam: **Judith Jarvis Thomson** (fora do catálogo): revendo o caso, concluiu que quem só passa pela alavanca não deve desviar ("Turning the Trolley", 2008). **John Taurek** (fora do catálogo): o número de pessoas não decide sozinho quem deve ser salvo ("Should the Numbers Count?", 1977).
- Verbetes: SEP `doing-allowing`, `double-effect`, `consequentialism`.

### 16. `mentira` · (−) · dilema histórico

**Situação.** Um assassino bate à sua porta e pergunta onde está o seu amigo, que se escondeu dentro da sua casa.
> **Mentir continua sendo errado, mesmo nessa situação.**

**Entenda.** Kant discutiu exatamente esse caso em 1797, respondendo a Benjamin Constant, e manteve que mentir é sempre errado. É um dos exemplos mais discutidos da ética do dever. A melhor razão para concordar: se a regra pode ser quebrada sempre que o resultado parece melhor, ela deixa de ser uma regra. A melhor razão para discordar: ninguém tem direito à verdade que vai usar para matar. Concordar não quer dizer que você entregaria o amigo; Kant mesmo admitia ficar calado ou recusar a resposta. A questão é se a mentira em si se torna certa.

**Aprofunde.** Termos: *deontologia*, *imperativo categórico*.
- Concordariam: **Kant**: "Sobre um suposto direito de mentir por amor à humanidade" (1797). **Agostinho**: não se deve mentir nem para salvar uma vida (*Sobre a Mentira*). **Tomás de Aquino**: a mentira é má em si (*Suma Teológica* II-II, q.110, a.3).
- Discordariam: **Mill**: esconder uma informação de um malfeitor é uma exceção aceita à regra de não mentir (*Utilitarismo* 2). **Bentham**: nenhum ato é errado em si; o que conta são os efeitos (*Introdução aos Princípios da Moral e da Legislação* I–II). **Benjamin Constant** (fora do catálogo): ninguém tem direito a uma verdade que vai prejudicar outros (*Des réactions politiques*, 1797).
- Verbetes: SEP `kant-moral`, `lying-definition`.

## Raio 9 · Prazer é o centro da vida boa

### 17. `vida-prazerosa` · (+) · afirmação

> **Uma vida boa é, acima de tudo, uma vida com muito prazer e pouco sofrimento.**

**Entenda.** É o hedonismo. A melhor razão para concordar: caráter, amizade e sucesso parecem importar justamente porque nos fazem bem. A melhor razão para discordar: dá para imaginar uma vida cheia de prazer e vazia de sentido, e uma vida difícil que valeu a pena. Concordar não é defender festa sem fim: o hedonismo de Epicuro é feito de amigos, conversa e coisas simples.

**Exemplos.** A favor: Uma vida cheia de alegrias e quase sem dor parece uma vida boa. Contra: Muita gente admira uma vida difícil dedicada a uma causa, mesmo com pouco prazer.

**Aprofunde.** Termos: *hedonismo*, *eudaimonia*.
- Concordariam: **Epicuro**: o prazer é o começo e o fim da vida feliz (*Carta a Meneceu* 128). **Bentham**: a natureza nos pôs sob dois senhores, a dor e o prazer (*Introdução aos Princípios da Moral e da Legislação* I.1). **Montaigne**: todas as opiniões do mundo concordam que o prazer é o nosso objetivo (*Ensaios* I.20).
- Discordariam: **Aristóteles**: a vida de prazer é "vida de gado"; a felicidade é atividade virtuosa (*Ética a Nicômaco* I.5). **Sêneca**: a virtude é o único bem, e o prazer vem de acréscimo (*Sobre a Vida Feliz* 9). **Kant**: mais que ser feliz, importa ser digno de ser feliz (*Fundamentação* 4:393).
- Verbetes: SEP `hedonism`, `well-being`.

### 18. `maquina` · (−) · dilema histórico

**Situação.** Cientistas criaram uma máquina que dá uma vida perfeita: sucesso, amor e prazer sem fim. Lá dentro, você não saberia que é tudo simulado.
> **Eu recusaria a máquina: prefiro uma vida real, mesmo com menos prazer.**

**Entenda.** É a máquina de experiências de Robert Nozick (1974). Se só o prazer importa, entrar seria óbvio; Nozick achava que quase todos recusariam, porque queremos *fazer* coisas e *ser* alguém, não só ter a sensação. A melhor razão para concordar: o que conta é a vida acontecer de verdade. A melhor razão para discordar: quando a pergunta é invertida (você já está na máquina e pode sair), muita gente prefere ficar, o que sugere que a recusa pode ser apego ao conhecido. Concordar não diz que você despreza o prazer, só que ele não é tudo.

**Por que mudou.** O item antigo era "Se pudesse, eu entraria na máquina", no mesmo sentido de `vida-prazerosa`. Agora concordar é recusar, e o raio fica equilibrado.

**Aprofunde.** Termos: *máquina de experiências*, *hedonismo*, *viés do status quo*.
- Concordariam (recusariam): **Robert Nozick** (fora do catálogo): queremos fazer as coisas, não só ter a experiência de fazê-las (*Anarquia, Estado e Utopia*, 1974, p. 42–45). **Aristóteles**: a felicidade é agir bem no mundo (*Ética a Nicômaco* I.7). **Nietzsche**: uma vida confortável e sem esforço é a do "último homem" (*Zaratustra*, prólogo 5).
- Discordariam (entrariam): **Bentham**: se prazer e dor são os únicos padrões de valor, a origem do prazer não importa (*Introdução aos Princípios da Moral e da Legislação* I.1; reconstruído). **Roger Crisp** (fora do catálogo): a intuição contra a máquina não derruba o hedonismo ("Hedonism Reconsidered", 2006). **Felipe De Brigard** (fora do catálogo): quem já está na máquina tende a ficar ("If you like it, does it matter if it's real?", 2010).
- Verbetes: SEP `hedonism`; IEP `experience-machine`.

## Raio 10 · O indivíduo vem antes do grupo

### 19. `dano` · (+) · afirmação

> **O Estado só deveria limitar a liberdade de alguém para impedir que essa pessoa prejudique os outros.**

**Entenda.** É o princípio do dano, de John Stuart Mill (*Sobre a Liberdade*, 1859). Ele exclui leis que protegem a pessoa dela mesma ou que impõem a moral da maioria. A melhor razão para concordar: cada um sabe melhor o que é bom para a própria vida, e o poder de decidir por outros costuma ser abusado. A melhor razão para discordar: ninguém vive isolado, e uma comunidade também forma, educa e protege. Concordar não quer dizer aprovar o que as pessoas fazem com a própria vida, só não querer o Estado decidindo por elas.

**Exemplos.** A favor: Uma lei proíbe um adulto de fazer algo arriscado que só pode prejudicar a ele mesmo. Contra: A lei obriga a usar cinto de segurança (Código de Trânsito Brasileiro, art. 65), e isso salva vidas.

**Aprofunde.** Termos: *princípio do dano*, *paternalismo*, *liberalismo*.
- Concordariam: **Mill**: sobre si mesmo, o indivíduo é soberano (*Sobre a Liberdade* 1). **Locke**: o governo nasce do consentimento de pessoas livres e iguais (*Segundo Tratado* §§4, 95). **Ayn Rand**: a menor minoria da Terra é o indivíduo (*Capitalismo: o Ideal Desconhecido*, 1966).
- Discordariam: **Rousseau**: quem recusar a vontade geral será forçado a ser livre (*Contrato Social* I.7). **Confúcio**: o bom governo forma as pessoas pelo exemplo e pelos ritos (*Analectos* 2.3). **Platão**: a cidade deve buscar a felicidade do todo (*República* IV 420b).
- Verbetes: SEP `liberalism`, `mill-moral-political`.

### 20. `comunidade` · (−) · afirmação

> **Somos quem somos por causa da comunidade em que crescemos, e não apesar dela.**

**Entenda.** Para uns, o indivíduo vem antes da sociedade; para outros, a ideia de um eu isolado é uma ilusão. A melhor razão para concordar: ninguém inventa sozinho a linguagem nem os valores com que pensa. A melhor razão para discordar: crescer também é aprender a discordar do próprio grupo, e muitas das pessoas que admiramos foram contra ele. Concordar não quer dizer defender que o grupo mande em você; dá para reconhecer a dívida e ainda querer liberdade.

**Exemplos.** A favor: A língua em que você pensa, os valores que tem e até o seu nome vieram de outras pessoas. Contra: Muita gente se tornou quem é justamente rompendo com o lugar onde cresceu.

**Aprofunde.** Termos: *comunitarismo*, *individualismo*.
- Concordariam: **Aristóteles**: a cidade vem antes do indivíduo, como o todo vem antes da parte (*Política* I.2). **Hegel**: o indivíduo se realiza como membro do Estado (*Filosofia do Direito* §258). **Confúcio**: cada um se define pelo seu papel, e a piedade filial é a raiz (*Analectos* 1.2, 12.11).
- Discordariam: **Kierkegaard**: a multidão é a inverdade (*O Ponto de Vista da Minha Obra*). **Nietzsche**: critica a moral de rebanho e valoriza o indivíduo excepcional (*Além do Bem e do Mal* 199, 212). **Ayn Rand**: a menor minoria da Terra é o indivíduo (*Capitalismo: o Ideal Desconhecido*, 1966).
- Verbetes: SEP `communitarianism`.

## Raio 11 · O sentido da vida é criado por nós

### 21. `inventar` · (+) · afirmação

> **A vida não tem sentido em si mesma: cabe a cada um criar o seu.**

**Entenda.** Para existencialistas, isso é libertador. A melhor razão para concordar: se não há um propósito dado por Deus ou pela natureza, o sentido só pode vir de nós. A melhor razão para discordar: um sentido inventado talvez não tenha força para nos orientar quando as coisas ficam difíceis, e parece que descobrimos o que importa mais do que inventamos. Concordar não é achar que a vida não vale nada; é achar que o valor não vem pronto.

**Exemplos.** A favor: Ninguém entregou a você um manual de instruções ao nascer. Contra: Quase todo mundo sente que algumas vidas são desperdiçadas, como se houvesse algo a acertar.

**Aprofunde.** Termos: *existencialismo*, *subjetivismo sobre o sentido da vida*.
- Concordariam: **Sartre**: o ser humano não é nada além do que faz de si mesmo (*O Existencialismo é um Humanismo*). **Camus**: o mundo não responde, e é preciso viver mesmo assim (*O Mito de Sísifo*). **Nietzsche**: queremos ser os que dão leis a si mesmos (*A Gaia Ciência* §335).
- Discordariam: **Agostinho**: fomos feitos para Deus (*Confissões* I.1). **Aristóteles**: o ser humano tem uma função própria (*Ética a Nicômaco* I.7). **Marco Aurélio**: levanta-se para fazer o trabalho de um ser humano (*Meditações* 5.1).
- Verbetes: SEP `life-meaning`, `existentialism`.

### 22. `proposito` · (−) · afirmação

> **Cada ser humano nasce com uma natureza e um propósito que precisa descobrir.**

**Entenda.** O ser humano também teria uma função própria, ou é o único ser que precisa decidir para que existe? A melhor razão para concordar: certas coisas, como amizade, conhecimento e saúde, parecem boas para qualquer pessoa, e isso sugere uma natureza comum. A melhor razão para discordar: dizer que alguém nasceu "para" algo já foi usado para prender pessoas a papéis que não escolheram. Concordar não quer dizer acreditar num destino escrito, só que há algo a descobrir.

**Exemplos.** A favor: Uma faca existe para cortar; talvez o ser humano também exista para algo. Contra: A faca foi feita por alguém com um objetivo, e não é claro que alguém nos fez assim.

**Aprofunde.** Termos: *teleologia*, *essencialismo*.
- Concordariam: **Aristóteles**: o bem humano é a atividade da razão, a nossa função (*Ética a Nicômaco* I.7). **Tomás de Aquino**: o fim último do ser humano é Deus (*Suma Teológica* I-II, q.1–3). **Confúcio**: aos cinquenta, conheceu o mandato do Céu (*Analectos* 2.4).
- Discordariam: **Sartre**: a existência precede a essência (*O Existencialismo é um Humanismo*). **Beauvoir**: a existência não tem sentido dado; cabe a nós criá-lo (*Por uma Moral da Ambiguidade* I). **Nietzsche**: os valores são criados (*Zaratustra* I, "Das mil e uma metas").
- Verbetes: SEP `life-meaning`, `aristotle-ethics`.

## Raio 12 · As instituições precisam mudar

### 23. `transformar` · (+) · afirmação

> **Não basta entender o mundo: é preciso transformar as instituições que produzem injustiça.**

**Entenda.** O item antigo dizia que "a filosofia deve servir" para transformar o mundo, o que fala do papel da filosofia. A nova versão fala das instituições, que é o tema do raio. A melhor razão para concordar: muitas injustiças só acabaram porque alguém insistiu em mudar leis e costumes. A melhor razão para discordar: instituições guardam um equilíbrio difícil de reconstruir, e mudanças grandes costumam ter efeitos que ninguém previu. Concordar não quer dizer apoiar revolução; reforma também é transformação.

**Exemplos.** A favor: Filósofos passaram séculos discutindo a justiça enquanto as leis e os governos continuavam mais ou menos como estavam. Contra: Revoluções que prometiam acabar com a injustiça às vezes produziram injustiças piores.

**Aprofunde.** Termos: *teoria crítica*, *reformismo*, *quietismo*.
- Concordariam: **Marx**: os filósofos só interpretaram o mundo; o que importa é transformá-lo (*Teses sobre Feuerbach* XI). **Beauvoir**: a condição das mulheres exige mudar as instituições (*O Segundo Sexo*, conclusão). **Bentham**: propôs reformar o Parlamento, o direito e as prisões (*Plan of Parliamentary Reform*, 1817).
- Discordariam: **Hegel**: a filosofia chega sempre tarde demais para dizer como o mundo deve ser (*Filosofia do Direito*, prefácio). **Montaigne**: o mal de mudar as leis costuma ser maior que o ganho (*Ensaios* I.23). **Burke**: reforma gradual, e preservar a herança (*Reflexões*, 1790).
- Verbetes: SEP `conservatism`, `critical-theory`.

### 24. `tradicao` · (−) · afirmação

> **Instituições que duraram séculos guardam uma sabedoria que não devemos descartar com facilidade.**

**Entenda.** Os conservadores confiam na experiência acumulada; os críticos veem nela injustiças acumuladas. A melhor razão para concordar: o que sobreviveu por gerações resolveu problemas que talvez nem lembremos mais. A melhor razão para discordar: durar muito não prova que algo seja bom, e a escravidão também durou séculos. Concordar não quer dizer ser contra toda mudança, só exigir boas razões para ela.

**Exemplos.** A favor: Chesterton dizia que, antes de derrubar uma cerca, é preciso descobrir por que ela foi colocada ali. Contra: A escravidão também durou séculos.

**Aprofunde.** Termos: *conservadorismo*, *cerca de Chesterton*.
- Concordariam: **Burke**: a sociedade é uma parceria entre mortos, vivos e quem vai nascer (*Reflexões*, 1790). **Confúcio**: transmito, não invento (*Analectos* 7.1). **Hume**: um governo estabelecido tem uma vantagem infinita só por estar estabelecido ("Ideia de uma República Perfeita", 1777).
- Discordariam: **Marx**: a tradição das gerações mortas pesa como um pesadelo sobre o cérebro dos vivos (*O 18 de Brumário* I). **Foucault**: o que parece natural tem uma história e pode mudar ("Verdade e Poder", 1977). **Bentham**: propôs reformas radicais do direito herdado (*Plan of Parliamentary Reform*, 1817).
- Verbetes: SEP `conservatism`, `burke`.

---

## Temas fora da rosa

### 25. `genes` · Tema: o passado fixa todas as decisões · (+) · afirmação

> **Se todas as condições anteriores e as leis da natureza fossem exatamente as mesmas, eu necessariamente tomaria a mesma decisão.**

**Entenda.** O determinismo diz que o passado e as leis fixam uma única continuação possível. Ter motivos ou sofrer influências não basta para defender essa tese: a questão é se, mantidas todas as condições, outra decisão seria possível. A melhor razão para concordar: decisões também fazem parte da natureza e seguem das condições em que acontecem. A melhor razão para discordar: deliberar pode envolver possibilidades que o passado não fecha. Concordar não resolve a questão da liberdade: compatibilistas defendem que uma decisão determinada ainda pode ser livre.

**Exemplos.** A favor: Imagine repetir uma escolha com o mesmo caráter, os mesmos motivos e absolutamente as mesmas condições; quem concorda espera necessariamente a mesma escolha. Contra: Quem discorda considera possível uma escolha diferente mesmo nessa repetição exata. São hipóteses filosóficas, não experimentos já realizados.

**Aprofunde.** Termos: *determinismo*, *compatibilismo*, *indeterminismo*.
- Concordariam: **Espinosa**: nada na natureza é contingente (*Ética* I, prop. 29). **Hume**: a necessidade das ações é entendida pela regularidade da relação entre motivos e condutas (*Investigação* VIII). **Mill**: caráter e motivos inteiramente conhecidos permitiriam inferir a conduta (*Sistema de Lógica* VI.2).
- Discordariam: **William James**: defende possibilidades alternativas reais, inclusive no caso de escolher um caminho ("O Dilema do Determinismo"). **Epicuro**: distingue necessidade, acaso e o que depende de nós (*Carta a Meneceu* 133–134).
- Ter uma causa não é o mesmo que ser determinado: há também teorias de causalidade probabilística. A pergunta não usa a física quântica como prova de liberdade.
- Verbetes: SEP `determinism-causal`, `compatibilism`, `causation-probabilistic`.

### 26. `veu` · Tema: desigualdades devem favorecer os menos favorecidos · (+) · dilema histórico

**Situação.** Imagine escolher as regras econômicas da sociedade sem saber em que posição social você vai viver. As alternativas respeitam as mesmas liberdades básicas, oferecem oportunidades realmente justas e preservam recursos para as gerações futuras.
> **Eu escolheria as regras que dão as melhores perspectivas a quem fica na posição menos favorecida, mesmo que outra opção produza mais riqueza no total.**

**Entenda.** O cenário adapta a posição original de Rawls. O recorte é o princípio da diferença: comparar instituições pelas perspectivas dos menos favorecidos, depois de respeitar liberdades, oportunidades e a poupança justa entre gerações. A melhor razão para concordar: o benefício coletivo não deveria deixar para trás quem recebe menos da cooperação social. A melhor razão para discordar: direitos de propriedade ou outros critérios de justiça podem importar mais que maximizar essa posição. A pergunta não é sobre dar a mesma quantia de dinheiro a duas pessoas nem sobre somar ganhos individuais de felicidade.

**Aprofunde.** Termos: *posição original*, *princípio da diferença*, *bens primários sociais*.
- Concordariam: **Rawls**: respeitadas as prioridades de sua teoria, desigualdades devem favorecer o máximo possível os menos favorecidos (*Uma Teoria da Justiça*, edição revista, §§13 e 46).
- Discordariam: **Ayn Rand**: os direitos individuais e de propriedade não dependem de realizar um padrão distributivo ("Man’s Rights"; aplicação reconstruída a este cenário). **Robert Nozick** (fora do catálogo): uma distribuição deve ser examinada pela aquisição, transferência e reparação de injustiças, não apenas pelo resultado distributivo (*Anarquia, Estado e Utopia*, cap. 7).
- Ajudar quem está pobre não basta para aderir ao princípio da diferença. Ele também não é o prioritarismo de bem-estar, que dá mais peso moral a benefícios de quem está pior. A pergunta isola uma parte da teoria de Rawls e não funciona como um teste completo dela.
- Verbetes: SEP `rawls`, `original-position`, `prioritarianism`.

### 27. `teletransporte` · Tema: a pessoa acompanha a consciência · (+) · dilema histórico

**Situação.** Imagine que sua consciência, com a experiência de ser você e a lembrança de sua vida, passasse por inteiro para outro corpo. Não se criaria uma segunda cópia: sua vida consciente continuaria apenas nesse outro corpo.
> **A pessoa que acordasse no outro corpo continuaria sendo eu.**

**Entenda.** O cenário adapta o príncipe e o sapateiro de Locke (*Ensaio* II.27.15). Ele distingue ser a mesma pessoa de ser o mesmo organismo humano. A melhor razão para concordar: a pessoa reconheceria como suas as experiências e ações anteriores. A melhor razão para discordar: o organismo que viveu sua vida não acompanharia essa mudança. A pergunta pede uma hipótese sobre identidade, não uma opinião sobre a possibilidade técnica dessa transferência.

**Aprofunde.** Termos: *identidade pessoal*, *continuidade da consciência*, *animalismo*.
- Concordariam: **Locke**: no caso do príncipe e do sapateiro, a identidade da pessoa acompanha a consciência da vida passada (*Ensaio* II.27.15).
- Discordariam: **Eric Olson** (fora do catálogo): se somos animais humanos, a continuidade psicológica não basta para transferir o animal para outro corpo ("An Argument for Animalism", 2003; reconstrução para este cenário).
- Não é o caso de fabricar uma cópia idêntica. Cópias e ramificações trazem problemas adicionais; a tese de Parfit de que a identidade não é o que mais importa não equivale a dizer que toda cópia é a mesma pessoa. Hume e o Buda não recebem aqui uma resposta deduzida da crítica ao eu permanente.
- A cobertura do catálogo neste tema é pequena: há posição registrada apenas para Locke. Os demais ficam fora da comparação neste tema.
- Verbetes: SEP `identity-personal`.

### 28. `eletrons` · Tema: teorias descrevem entidades inobserváveis · (+) · afirmação

> **Aceitar uma boa teoria científica envolve acreditar que suas principais entidades inobserváveis existem.**

**Entenda.** O debate é sobre a crença que acompanha aceitar uma teoria, além de confiar nas previsões. A melhor razão para concordar: entidades que explicam muitos resultados e sustentam previsões bem-sucedidas parecem mais do que instrumentos de cálculo. A melhor razão para discordar: acertar previsões não exige assumir que a teoria descreva corretamente tudo o que há por trás delas. Discordar não exige negar a existência dessas entidades; pode significar suspender o juízo sobre elas. Concordar não exige tratar cada detalhe da teoria como uma verdade definitiva.

**Exemplos.** A favor: Imagine uma teoria que explica observações muito diferentes pela existência de uma entidade que não podemos observar diretamente. Seu sucesso pode ser uma razão para acreditar nela. Contra: Duas teorias podem acertar as mesmas observações e, ainda assim, discordar sobre o que existe por trás delas; as previsões, sozinhas, não escolheriam entre as duas. São exemplos hipotéticos do debate.

**Aprofunde.** Termos: *realismo científico*, *entidades inobserváveis*, *empirismo construtivo*.
- Concordariam (aproximações históricas): **Epicuro**: infere corpos elementares e vazio a partir do que é observado (*Carta a Heródoto* 38–41; reconstrução para este debate). **Descartes**: aceita partículas imperceptíveis, mas distingue a certeza dos princípios da certeza sobre mecanismos particulares (*Princípios* IV.201–206; reconstrução).
- Discordariam: **Bas van Fraassen** (fora do catálogo): aceitar uma teoria exige acreditar em sua adequação empírica, sem exigir crença em todas as entidades inobserváveis (*The Scientific Image*, 1980; prefácio à edição grega).
- Epicuro e Descartes não escreveram sobre elétrons nem responderam ao debate contemporâneo nesses termos. A aproximação é limitada e está marcada como reconstruída. Chamar teorias de instrumentos, como James faz, também não basta para atribuir negação das entidades que elas descrevem.
- A cobertura deste tema no catálogo é pequena; ele não oferece uma comparação com todos os filósofos.
- Verbetes: SEP `scientific-realism`, `constructive-empiricism`.

### 29. `beleza` · Tema: gosto se discute · (+) · dilema (cenário do site)

**Situação.** Duas amigas discordam sobre a beleza de um filme. Uma delas mostra detalhes da composição, compara cenas e explica como eles mudaram sua apreciação da obra.
> **Essas razões podem tornar uma avaliação de beleza mais bem fundamentada que a outra.**

**Entenda.** O cenário é do site. A melhor razão para concordar: observar melhor, comparar e reconhecer um preconceito pode melhorar uma avaliação. A melhor razão para discordar: esses argumentos podem explicar uma preferência sem torná-la superior à experiência da outra pessoa. A questão não exige uma prova matemática da beleza nem que todos gostem das mesmas obras. Também não decide se a beleza existe independentemente de qualquer observador: Hume parte do sentimento e ainda assim defende um padrão do gosto.

**Aprofunde.** Termos: *juízo estético*, *padrão do gosto*, *razões estéticas*.
- Concordariam: **Hume**: prática, comparação, delicadeza e menor influência de preconceitos qualificam o julgamento ("Do Padrão do Gosto", 1757). **Ayn Rand**: distingue a avaliação dos meios artísticos da preferência pessoal por uma obra ("Art and Sense of Life", *O Manifesto Romântico*).
- Discordariam (sem atribuição verificada): O contra-argumento é que razões explicam preferências, mas não estabelecem uma avaliação melhor. Não se atribui essa conclusão a um autor apenas porque ele considera a beleza dependente do observador.
- Kant admite discussão sobre o gosto, mas rejeita provas conceituais que obriguem alguém a achar uma obra bela (*Crítica do Juízo* §§33 e 56). Sua aproximação ao polo positivo é reconstruída, não uma defesa de demonstrações da beleza.
- Verbetes: SEP `beauty`, `aesthetic-judgment`.

### 30. `animais` · Tema: sentir dor basta · (+) · dilema (cenário do site)

**Situação.** Imagine um animal capaz de sentir dor, mas incapaz de compreender deveres morais ou de ser responsabilizado por suas ações.
> **A capacidade de sofrer já dá uma razão moral para evitar feri-lo, pelo sofrimento dele próprio.**

**Entenda.** O cenário é hipotético: a capacidade de sofrer é uma premissa, não uma conclusão sobre a mente de uma espécie. A melhor razão para concordar: a dor é ruim para quem a sente, mesmo que esse ser não possa assumir compromissos. A melhor razão para discordar: a capacidade de sofrer pode não ser suficiente para fundamentar, por si, uma obrigação moral direta. Discordar não exige aprovar a crueldade; uma teoria pode condená-la por deveres para com outras pessoas ou com o próprio agente. Concordar também não exige direitos idênticos para humanos e animais nem uma proibição absoluta de todo dano.

**Aprofunde.** Termos: *senciência*, *paciente moral*, *agente moral*, *deveres diretos e indiretos*.
- Concordariam: **Bentham**: destaca a capacidade de sofrer, em vez da fala ou do raciocínio (*Introdução aos Princípios da Moral e da Legislação* XVII, nota sobre animais). **Peter Singer**: o sofrimento fundamenta interesses que não podem ser ignorados pela espécie ("All Animals Are Equal"). **Rousseau**: a sensibilidade fundamenta obrigações para com os animais (*Discurso sobre a Desigualdade*, prefácio).
- Discordariam: **Kant**: a obrigação de evitar crueldade com animais é apresentada como um dever para consigo (*Metafísica dos Costumes* 6:443; aproximação reconstruída ao critério da pergunta). **Tomás de Aquino**: explica as proibições de crueldade animal por seus efeitos sobre os humanos ou por razões simbólicas (*Suma contra os Gentios* III.112, §§12–13; aplicação reconstruída ao critério da pergunta).
- Ser paciente moral, isto é, ter um bem ou sofrimento que deve ser considerado, não exige ser agente moral responsável. Também não é sinônimo de ter todos os direitos de uma pessoa.
- Verbetes: SEP `moral-animal`, `grounds-moral-status`.

## Limitações conhecidas

- **Polvo e o relatório Birch (2021).** Falta conferir a referência exata do relatório (London School of Economics, para o Departamento de Meio Ambiente, Alimentação e Assuntos Rurais do Reino Unido).
- **Exemplos de fora do catálogo.** As notas sobre autores que não estão nos dossiês (Jackson, Dennett, Lewis, Mele, Quine, Protágoras, Rorty, Boghossian, Stroud, Zhuangzi, Mackie, Leibniz, Foot, Thomson, Taurek, Constant, Nozick, Crisp, De Brigard, Parfit, Shoemaker, Williams, Olson, Putnam, Duhem e van Fraassen) seguem as obras citadas, mas não passaram pela mesma revisão dos dossiês.
- **Temas com um só sentido.** Os seis temas fora da rosa têm uma pergunta cada, todas em (+); quem tende a concordar com tudo puxa esses temas para o mesmo lado.
