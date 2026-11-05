# As 30 perguntas (versão Diálogo)

Texto das perguntas do teste, com as três camadas que o site mostra (situação, entenda, aprofunde), o sentido de cada item e os filósofos de cada lado. É a fonte do site: `npm run dados` lê este arquivo, gera `src/data/perguntas.json` e confere se cada filósofo citado tem, nos [dossiês](dossies.md), posição explícita ou reconstruída do mesmo lado. Depois de editar, rode o script de novo.

## Como cada pergunta está montada

- **Sentido.** (+) quer dizer que concordar reforça a afirmação do raio (ou o polo +1 do tema); (−) quer dizer que concordar a enfraquece. Em cada raio há um item de cada sentido, para equilibrar quem tende a concordar com tudo.
- **Respostas previstas:** Concordo totalmente, Concordo, Depende, Discordo, Discordo totalmente e Não sei. Nenhuma pergunta depende de uma opção "Não entendi".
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
| 25 | `genes` | Tema · Tudo tem uma causa | + | afirmação |
| 26 | `veu` | Tema · Priorizar quem está pior | + | dilema (histórico: Rawls, 1971) |
| 27 | `teletransporte` | Tema · A cópia seria você | + | dilema (histórico: Parfit, 1984) |
| 28 | `eletrons` | Tema · Elétrons existem | + | afirmação |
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
- Verbetes: SEP `physicalism`, `dualism`.

### 2. `mente` · (−) · dilema histórico

**Situação.** Imagine uma cientista que passou a vida num quarto preto e branco e dispõe de toda a informação física sobre a visão das cores, não apenas da ciência de sua época. Um dia ela sai e vê o vermelho pela primeira vez.
> **Ao ver o vermelho, ela aprende algo novo, que nenhuma ciência física poderia ter ensinado.**

**Entenda.** É o "quarto de Mary", experimento mental de Frank Jackson (1982). Se ela aprende algo, a experiência consciente seria mais do que fatos físicos. A melhor razão para concordar: parece óbvio que ver o vermelho traz uma novidade. A melhor razão para discordar: talvez ela só ganhe uma nova *habilidade* (reconhecer, imaginar), ou talvez, sabendo mesmo *toda* a física, já soubesse como é. Concordar não obriga você a acreditar em almas; obriga só a duvidar de que a física diga tudo.

**Aprofunde.** Termos: *argumento do conhecimento*, *qualia*.
- Verbetes: SEP `qualia-knowledge`; IEP `know-arg`.

## Raio 2 · Nossas escolhas são livres

### 3. `escolha-propria` · (+) · afirmação

> **Quando faço o que decidi, por minhas próprias razões e sem ninguém me forçar, a escolha é livre de verdade.**

**Entenda.** A pergunta é se existe liberdade de verdade nas nossas escolhas. Para os **compatibilistas** (Hobbes, Locke, Hume, Mill), ser livre é agir pela própria vontade, sem coação, mesmo que essa vontade tenha causas. Para os **libertaristas** (Kant, Sartre, William James), é preciso mais, mas eles também concordariam com esta frase. Quem discorda são os que veem a sensação de liberdade como ilusão. A melhor razão para concordar: é exatamente essa diferença, entre decidir e ser forçado, que usamos para elogiar, culpar e prometer. A melhor razão para discordar: se as minhas razões vieram de causas que eu não escolhi, "minhas próprias razões" é só o nome do último elo da corrente. Concordar não diz se você acredita que tudo tem causa; isso é a pergunta 25. Quem concorda com as duas está perto do compatibilismo.

**Exemplos.** A favor: Você pensou, pesou os prós e os contras e decidiu mudar de emprego, sem ninguém mandar nem ameaçar. Contra: As razões que pesaram vieram da sua criação, do seu temperamento e do que você viveu, e você não escolheu nada disso.

**Por que mudou.** O item antigo (`voltar-tempo`: "se o tempo voltasse e tudo fosse igual, eu poderia ter escolhido diferente") mede só a liberdade dos libertaristas. Os compatibilistas discordam dele e mesmo assim se acham livres, então o raio os colocaria no meio. Com este item, compatibilistas e libertaristas ficam altos no raio 2, e a diferença entre eles aparece no tema do determinismo (pergunta 25). A pergunta de voltar no tempo fica como texto de aprofundamento: é o critério das "possibilidades alternativas".

**Aprofunde.** Termos: *compatibilismo*, *libertarismo* (sobre o livre-arbítrio, não o político), *possibilidades alternativas*, *determinismo radical*.
- Para ir além: se o tempo voltasse e tudo fosse igual, você poderia ter escolhido diferente? Libertaristas dizem que sim; compatibilistas, em geral, que não, e que isso não tira a liberdade. SEP `alternative-possibilities`.
- Verbetes: SEP `freewill`, `compatibilism`, `incompatibilism-theories`.

### 4. `cerebro` · (−) · dilema histórico

**Situação.** Num experimento de 1983, Benjamin Libet pediu que pessoas mexessem o dedo quando quisessem. Ele registrou atividade no cérebro preparando o movimento alguns décimos de segundo antes de elas relatarem que tinham decidido. Os cientistas ainda discutem o que essa atividade significa.
> **Se o cérebro se prepara antes de eu perceber que decidi, a sensação de escolher livremente é uma ilusão.**

**Entenda.** A questão é se a sensação de ser o autor das próprias escolhas corresponde ao que acontece. A melhor razão para concordar: se a decisão já está em curso antes da consciência, "eu escolhi" parece um comentário feito depois. A melhor razão para discordar: o experimento mede um movimento trivial, sem razões em jogo; o próprio Libet achava que ainda podemos vetar o movimento; e críticos como Alfred Mele mostram que a atividade medida pode ser preparação, não decisão. Concordar não diz que você acha que ninguém é responsável por nada; diz só que desconfia da sensação de liberdade.

**Por que mudou.** O item antigo (`culpa`) pedia para culpar alguém que sofreu abusos e tem um tumor. Tinha o mesmo sentido que `voltar-tempo` e o cenário puxava quase todos para o mesmo lado (um tumor reduz a responsabilidade até para quem acredita em livre-arbítrio). O tema da culpa fica para o texto de aprofundamento.

**Aprofunde.** Termos: *epifenomenismo da vontade*, *experimentos de Libet*.
- Verbetes: SEP `freewill`, `compatibilism`. Leitura crítica: Alfred Mele, *Free: Why Science Hasn't Disproved Free Will* (2014).

## Raio 3 · Dá para saber coisas só pensando

### 5. `matematica` · (+) · afirmação

> **Algumas verdades, como as da matemática, podem ser conhecidas só pensando, sem observar o mundo.**

**Entenda.** O debate é sobre a fonte do conhecimento. A melhor razão para concordar: certas verdades parecem necessárias e universais, e nenhuma observação mostra que algo *tem* de ser assim. A melhor razão para discordar: talvez a matemática seja uma generalização muito antiga da experiência, ou uma ferramenta que poderíamos revisar. Concordar não faz de você alguém que despreza a ciência; quase todos os racionalistas também observam o mundo.

**Exemplos.** A favor: Você não precisa contar maçãs para saber que 7 + 5 = 12. Contra: Uma criança só aprende o que é "sete" contando coisas.

**Aprofunde.** Termos: *conhecimento a priori*, *racionalismo*.
- Verbetes: SEP `apriori`, `rationalism-empiricism`.

### 6. `folha-branco` · (−) · afirmação

> **Nascemos como uma folha em branco: tudo o que sabemos vem da experiência.**

**Entenda.** É a tese da *tábula rasa*. A pergunta é se a mente já vem com ideias ou estruturas prontas, ou se é toda preenchida pelo que vivemos. A melhor razão para concordar: não há como apontar uma ideia que alguém tenha sem nunca ter vivido nada. A melhor razão para discordar: aprender exige alguma estrutura prévia, como as noções de espaço, tempo e causa, sem a qual a experiência nem se organizaria. Atenção: concordar com a origem das ideias não obriga a negar a pergunta 5. Locke, o pai da "folha em branco", achava a matemática demonstrável só pensando, a partir das ideias já adquiridas.

**Exemplos.** A favor: Um recém-nascido não sabe nada sobre o mundo. Contra: Nas primeiras horas de vida, um bebê já segue com os olhos um desenho de rosto mais do que um desenho embaralhado (Goren, Sarty e Wu, 1975), e com poucos dias prefere a voz da mãe à de outra mulher (DeCasper e Fifer, 1980).

**Aprofunde.** Termos: *empirismo*, *inatismo*.
- Verbetes: SEP `innateness-history`, `rationalism-empiricism`.

## Raio 4 · A verdade não depende de nós

### 7. `verdade-independente` · (+) · afirmação

> **Existe uma verdade sobre as coisas que não depende do que pessoas ou culturas pensam.**

**Entenda.** Para realistas, a verdade está no mundo; para outros, ela depende de linguagem, cultura ou utilidade. A melhor razão para concordar: sem uma verdade independente, não haveria sentido em dizer que alguém se enganou. A melhor razão para discordar: nunca temos acesso ao mundo fora da nossa linguagem e dos nossos conceitos, então "a verdade em si" seria uma ideia vazia. Concordar não quer dizer achar que já sabemos a verdade sobre tudo; dá para ser realista e muito cauteloso ao mesmo tempo (veja o raio 5).

**Exemplos.** A favor: Se toda a humanidade acreditasse que a Terra é plana, ela continuaria redonda. Contra: Plutão deixou de ser planeta em 2006 porque a União Astronômica Internacional mudou a definição de "planeta".

**Aprofunde.** Termos: *realismo*, *teoria da correspondência*.
- Verbetes: SEP `truth`, `truth-correspondence`.

### 8. `poder-verdade` · (−) · afirmação

> **O que uma sociedade aceita como verdade é definido por quem tem poder, e não existe um ponto de vista neutro acima disso.**

**Entenda.** O item antigo dizia só que a verdade aceita "depende muito" do poder, o que quase todo mundo aceita sem tomar posição sobre a verdade em si. A segunda metade ("não existe um ponto de vista neutro") liga a frase ao raio. A melhor razão para concordar: a história mostra "verdades" científicas e morais que serviam a quem mandava. A melhor razão para discordar: descobrir a origem de uma ideia não diz se ela é falsa, e a própria denúncia do poder pressupõe que existem fatos sobre o poder. Concordar não é achar que todo conhecimento é mentira; é achar que nenhum está acima da disputa. Marx, Nietzsche e Foucault são citados com frequência aqui, mas a posição deles sobre a verdade em si é disputada (veja os dossiês), por isso não aparecem abaixo.

**Exemplos.** A favor: A homossexualidade constou como doença na classificação da Organização Mundial da Saúde até 1990, quando a Assembleia Mundial da Saúde aprovou retirá-la. Contra: A Terra girava em torno do Sol mesmo quando Galileu foi condenado, em 1633, por defender isso.

**Aprofunde.** Termos: *construtivismo social*, *genealogia*.
- Verbetes: SEP `truth`, `foucault`.

## Raio 5 · É possível ter certeza

### 9. `certeza` · (+) · afirmação

> **Podemos ter certeza absoluta de pelo menos algumas coisas.**

**Entenda.** Os céticos dizem que sempre podemos estar enganados; outros procuram ao menos um ponto firme que resista a qualquer dúvida. A melhor razão para concordar: algumas coisas parecem impossíveis de negar, como "estou pensando agora" ou "algo não pode ser e não ser ao mesmo tempo". A melhor razão para discordar: até essas certezas dependem do nosso raciocínio, que pode falhar. Discordar não faz de você alguém que não acredita em nada; dá para viver com crenças firmes sem certeza absoluta.

**Exemplos.** A favor: Mesmo duvidando de tudo, você não pode duvidar de que está duvidando. Contra: Você já teve certeza de algo que depois descobriu estar errado.

**Aprofunde.** Termos: *fundacionismo*, *ceticismo*, *falibilismo*.
- Verbetes: SEP `skepticism`, `skepticism-ancient`.

### 10. `sonho` · (−) · dilema (cenário do site)

**Situação.** Ontem à noite você sonhou que estava acordado, lendo algo numa tela. No sonho, tudo parecia perfeitamente real.
> **É impossível provar que eu não estou sonhando ou vivendo numa simulação agora.**

**Entenda.** Descartes usou o sonho e um gênio maligno para duvidar de tudo; a versão moderna é a hipótese da simulação. A melhor razão para concordar: qualquer prova que eu desse poderia fazer parte do sonho. A melhor razão para discordar: a própria ideia de sonho só faz sentido em contraste com a vigília, e exigir prova de tudo é pedir demais. O cenário é do site; a dúvida do sonho é de Descartes (*Meditações* I). Concordar não quer dizer que você acha que está sonhando, só que não dá para provar o contrário.

**Aprofunde.** Termos: *argumento do sonho*, *ceticismo radical*.
- Verbetes: SEP `skepticism`, `descartes-epistemology`.

## Raio 6 · Existe uma realidade divina

### 11. `causa-primeira` · (+) · afirmação

> **A existência do universo exige uma causa primeira, que podemos chamar de Deus.**

**Entenda.** É o argumento cosmológico: a cadeia de causas não pode recuar ao infinito, então algo teria começado tudo. A melhor razão para concordar: "por que existe algo, e não nada?" parece pedir uma resposta que não seja mais uma coisa do mundo. A melhor razão para discordar: se tudo precisa de causa, a causa primeira também precisaria; e talvez o universo simplesmente exista, ou a cadeia seja infinita. Atenção: dá para acreditar em Deus e rejeitar esta prova. Kant fez exatamente isso.

**Exemplos.** A favor: Cada coisa tem uma causa, que tem outra causa, que tem outra…, e a cadeia parece precisar de um começo. Contra: Se tudo precisa de uma causa, a causa primeira também precisaria de uma.

**Aprofunde.** Termos: *argumento cosmológico*, *primeiro motor*.
- Verbetes: SEP `cosmological-argument`.

### 12. `mal` · (−) · afirmação

> **Se existisse um Deus bom e todo-poderoso, não haveria tanto sofrimento inútil no mundo.**

**Entenda.** É o problema do mal, que desde Lactâncio (séc. IV) se atribui a Epicuro, embora não esteja nos textos dele. A melhor razão para concordar: um Deus que pode impedir o mal e não impede não seria bom. A melhor razão para discordar: talvez o sofrimento seja o preço de um bem maior, como a liberdade, ou talvez não tenhamos como julgar o que é "inútil". Concordar não é necessariamente ser ateu: o argumento atinge um Deus *bom e todo-poderoso*, não qualquer ideia do divino.

**Exemplos.** A favor: Terremotos e doenças fazem crianças sofrerem sem ter feito nada. Contra: Talvez um mundo com liberdade e leis naturais estáveis traga junto um sofrimento cujo sentido não conseguimos ver.

**Aprofunde.** Termos: *problema do mal*, *teodiceia*.
- Verbetes: SEP `evil`.

## Raio 7 · Há certo e errado para todos

### 13. `errado-sempre` · (+) · afirmação

> **Algumas coisas são erradas em qualquer época e em qualquer cultura.**

**Entenda.** A escravidão já era errada antes de ser proibida, ou passou a ser errada quando mudamos de opinião? A melhor razão para concordar: se a moral dependesse só da época, não daria para dizer que uma sociedade *progrediu* ao abolir a escravidão. A melhor razão para discordar: os valores variam muito entre culturas, e cada uma chama de natural o que aprendeu. Concordar não quer dizer achar que a *sua* cultura acertou em tudo, só que existe algo em que se pode acertar ou errar.

**Exemplos.** A favor: Hoje quase todos concordam que a escravidão era errada mesmo quando muitas sociedades a aceitavam. Contra: Comer certos animais é normal numa cultura e proibido em outra.

**Aprofunde.** Termos: *realismo moral*, *universalismo*, *relativismo*.
- Verbetes: SEP `moral-relativism`, `natural-law-ethics`.

### 14. `criacao-humana` · (−) · afirmação

> **Os valores morais são criações humanas, assim como a língua ou a culinária.**

**Entenda.** Se não existe um Deus nem uma natureza que defina o bem, a moral seria algo que inventamos. Isso a tornaria arbitrária, ou apenas humana? A melhor razão para concordar: é difícil dizer onde, no mundo físico, estaria o "errado". A melhor razão para discordar: se a moral fosse como a culinária, condenar a crueldade seria só uma questão de gosto. Concordar não quer dizer achar que tudo vale: uma língua também tem regras, e há criações humanas melhores que outras.

**Exemplos.** A favor: Cada povo tem a sua língua, a sua culinária e as suas regras. Contra: É difícil achar uma cultura que aprove torturar uma criança por diversão.

**Aprofunde.** Termos: *antirrealismo moral*, *construtivismo*.
- Verbetes: SEP `moral-anti-realism`, `moral-relativism`.

## Raio 8 · O que importa é o resultado

### 15. `bonde` · (+) · dilema histórico

**Situação.** Um bonde desgovernado vai atropelar cinco pessoas. Você está ao lado de uma alavanca que desvia o bonde para outro trilho, onde há uma pessoa.
> **Eu devo puxar a alavanca: uma morte é menos ruim do que cinco.**

**Entenda.** É o dilema do bonde. Philippa Foot criou o caso em 1967, com o condutor do bonde; a versão da alavanca é de Judith Jarvis Thomson (1976). A melhor razão para concordar: cinco vidas contam mais que uma. A melhor razão para discordar: desviar faz de você a causa de uma morte que não aconteceria sem você, e as pessoas não são números que se somam. Concordar com este caso não faz de você utilitarista; muita gente puxa a alavanca e se recusa a empurrar alguém de uma ponte para parar o bonde.

**Aprofunde.** Termos: *consequencialismo*, *deontologia*, *doutrina do duplo efeito*.
- Verbetes: SEP `doing-allowing`, `double-effect`, `consequentialism`.

### 16. `mentira` · (−) · dilema histórico

**Situação.** Um assassino bate à sua porta e pergunta onde está o seu amigo, que se escondeu dentro da sua casa.
> **Mentir continua sendo errado, mesmo nessa situação.**

**Entenda.** Kant discutiu exatamente esse caso em 1797, respondendo a Benjamin Constant, e manteve que mentir é sempre errado. É um dos exemplos mais discutidos da ética do dever. A melhor razão para concordar: se a regra pode ser quebrada sempre que o resultado parece melhor, ela deixa de ser uma regra. A melhor razão para discordar: ninguém tem direito à verdade que vai usar para matar. Concordar não quer dizer que você entregaria o amigo; Kant mesmo admitia ficar calado ou recusar a resposta. A questão é se a mentira em si se torna certa.

**Aprofunde.** Termos: *deontologia*, *imperativo categórico*.
- Verbetes: SEP `kant-moral`, `lying-definition`.

## Raio 9 · Prazer é o centro da vida boa

### 17. `vida-prazerosa` · (+) · afirmação

> **Uma vida boa é, acima de tudo, uma vida com muito prazer e pouco sofrimento.**

**Entenda.** É o hedonismo. A melhor razão para concordar: caráter, amizade e sucesso parecem importar justamente porque nos fazem bem. A melhor razão para discordar: dá para imaginar uma vida cheia de prazer e vazia de sentido, e uma vida difícil que valeu a pena. Concordar não é defender festa sem fim: o hedonismo de Epicuro é feito de amigos, conversa e coisas simples.

**Exemplos.** A favor: Uma vida cheia de alegrias e quase sem dor parece uma vida boa. Contra: Muita gente admira uma vida difícil dedicada a uma causa, mesmo com pouco prazer.

**Aprofunde.** Termos: *hedonismo*, *eudaimonia*.
- Verbetes: SEP `hedonism`, `well-being`.

### 18. `maquina` · (−) · dilema histórico

**Situação.** Cientistas criaram uma máquina que dá uma vida perfeita: sucesso, amor e prazer sem fim. Lá dentro, você não saberia que é tudo simulado.
> **Eu recusaria a máquina: prefiro uma vida real, mesmo com menos prazer.**

**Entenda.** É a máquina de experiências de Robert Nozick (1974). Se só o prazer importa, entrar seria óbvio; Nozick achava que quase todos recusariam, porque queremos *fazer* coisas e *ser* alguém, não só ter a sensação. A melhor razão para concordar: o que conta é a vida acontecer de verdade. A melhor razão para discordar: quando a pergunta é invertida (você já está na máquina e pode sair), muita gente prefere ficar, o que sugere que a recusa pode ser apego ao conhecido. Concordar não diz que você despreza o prazer, só que ele não é tudo.

**Por que mudou.** O item antigo era "Se pudesse, eu entraria na máquina", no mesmo sentido de `vida-prazerosa`. Agora concordar é recusar, e o raio fica equilibrado.

**Aprofunde.** Termos: *máquina de experiências*, *hedonismo*, *viés do status quo*.
- Verbetes: SEP `hedonism`; IEP `experience-machine`.

## Raio 10 · O indivíduo vem antes do grupo

### 19. `dano` · (+) · afirmação

> **O Estado só deveria limitar a liberdade de alguém para impedir que essa pessoa prejudique os outros.**

**Entenda.** É o princípio do dano, de John Stuart Mill (*Sobre a Liberdade*, 1859). Ele exclui leis que protegem a pessoa dela mesma ou que impõem a moral da maioria. A melhor razão para concordar: cada um sabe melhor o que é bom para a própria vida, e o poder de decidir por outros costuma ser abusado. A melhor razão para discordar: ninguém vive isolado, e uma comunidade também forma, educa e protege. Concordar não quer dizer aprovar o que as pessoas fazem com a própria vida, só não querer o Estado decidindo por elas.

**Exemplos.** A favor: Uma lei proíbe um adulto de fazer algo arriscado que só pode prejudicar a ele mesmo. Contra: A lei obriga a usar cinto de segurança (Código de Trânsito Brasileiro, art. 65), e isso salva vidas.

**Aprofunde.** Termos: *princípio do dano*, *paternalismo*, *liberalismo*.
- Verbetes: SEP `liberalism`, `mill-moral-political`.

### 20. `comunidade` · (−) · afirmação

> **Somos quem somos por causa da comunidade em que crescemos, e não apesar dela.**

**Entenda.** Para uns, o indivíduo vem antes da sociedade; para outros, a ideia de um eu isolado é uma ilusão. A melhor razão para concordar: ninguém inventa sozinho a linguagem nem os valores com que pensa. A melhor razão para discordar: crescer também é aprender a discordar do próprio grupo, e muitas das pessoas que admiramos foram contra ele. Concordar não quer dizer defender que o grupo mande em você; dá para reconhecer a dívida e ainda querer liberdade.

**Exemplos.** A favor: A língua em que você pensa, os valores que tem e até o seu nome vieram de outras pessoas. Contra: Muita gente se tornou quem é justamente rompendo com o lugar onde cresceu.

**Aprofunde.** Termos: *comunitarismo*, *individualismo*.
- Verbetes: SEP `communitarianism`.

## Raio 11 · O sentido da vida é criado por nós

### 21. `inventar` · (+) · afirmação

> **A vida não tem sentido em si mesma: cabe a cada um criar o seu.**

**Entenda.** Para existencialistas, isso é libertador. A melhor razão para concordar: se não há um propósito dado por Deus ou pela natureza, o sentido só pode vir de nós. A melhor razão para discordar: um sentido inventado talvez não tenha força para nos orientar quando as coisas ficam difíceis, e parece que descobrimos o que importa mais do que inventamos. Concordar não é achar que a vida não vale nada; é achar que o valor não vem pronto.

**Exemplos.** A favor: Ninguém entregou a você um manual de instruções ao nascer. Contra: Quase todo mundo sente que algumas vidas são desperdiçadas, como se houvesse algo a acertar.

**Aprofunde.** Termos: *existencialismo*, *subjetivismo sobre o sentido da vida*.
- Verbetes: SEP `life-meaning`, `existentialism`.

### 22. `proposito` · (−) · afirmação

> **Cada ser humano nasce com uma natureza e um propósito que precisa descobrir.**

**Entenda.** O ser humano também teria uma função própria, ou é o único ser que precisa decidir para que existe? A melhor razão para concordar: certas coisas, como amizade, conhecimento e saúde, parecem boas para qualquer pessoa, e isso sugere uma natureza comum. A melhor razão para discordar: dizer que alguém nasceu "para" algo já foi usado para prender pessoas a papéis que não escolheram. Concordar não quer dizer acreditar num destino escrito, só que há algo a descobrir.

**Exemplos.** A favor: Uma faca existe para cortar; talvez o ser humano também exista para algo. Contra: A faca foi feita por alguém com um objetivo, e não é claro que alguém nos fez assim.

**Aprofunde.** Termos: *teleologia*, *essencialismo*.
- Verbetes: SEP `life-meaning`, `aristotle-ethics`.

## Raio 12 · As instituições precisam mudar

### 23. `transformar` · (+) · afirmação

> **Não basta entender o mundo: é preciso transformar as instituições que produzem injustiça.**

**Entenda.** O item antigo dizia que "a filosofia deve servir" para transformar o mundo, o que fala do papel da filosofia. A nova versão fala das instituições, que é o tema do raio. A melhor razão para concordar: muitas injustiças só acabaram porque alguém insistiu em mudar leis e costumes. A melhor razão para discordar: instituições guardam um equilíbrio difícil de reconstruir, e mudanças grandes costumam ter efeitos que ninguém previu. Concordar não quer dizer apoiar revolução; reforma também é transformação.

**Exemplos.** A favor: Filósofos passaram séculos discutindo a justiça enquanto as leis e os governos continuavam mais ou menos como estavam. Contra: Revoluções que prometiam acabar com a injustiça às vezes produziram injustiças piores.

**Aprofunde.** Termos: *teoria crítica*, *reformismo*, *quietismo*.
- Verbetes: SEP `conservatism`, `critical-theory`.

### 24. `tradicao` · (−) · afirmação

> **Instituições que duraram séculos guardam uma sabedoria que não devemos descartar com facilidade.**

**Entenda.** Os conservadores confiam na experiência acumulada; os críticos veem nela injustiças acumuladas. A melhor razão para concordar: o que sobreviveu por gerações resolveu problemas que talvez nem lembremos mais. A melhor razão para discordar: durar muito não prova que algo seja bom, e a escravidão também durou séculos. Concordar não quer dizer ser contra toda mudança, só exigir boas razões para ela.

**Exemplos.** A favor: Chesterton dizia que, antes de derrubar uma cerca, é preciso descobrir por que ela foi colocada ali. Contra: A escravidão também durou séculos.

**Aprofunde.** Termos: *conservadorismo*, *cerca de Chesterton*.
- Verbetes: SEP `conservatism`, `burke`.

---

## Temas fora da rosa

### 25. `genes` · Tema: tudo tem uma causa · (+) · afirmação

> **Cada decisão que eu tomo é resultado de causas anteriores que eu não escolhi.**

**Entenda.** Esta é a pergunta do determinismo, separada da pergunta sobre a liberdade (raio 2). O item antigo falava em "genes, criação e circunstâncias"; a nova versão diz "causas anteriores", que é a tese em debate. A melhor razão para concordar: tudo o mais na natureza tem causas, e não há por que a mente ser exceção. A melhor razão para discordar: escolher parece justamente começar algo novo, que nada antes fixou. Concordar **não** quer dizer achar que você não é livre: quem concorda aqui e também com a pergunta 3 (ou discorda da 4) está perto do compatibilismo, a posição de Hobbes, Hume e Mill.

**Exemplos.** A favor: Você não escolheu seus pais, seu cérebro, a época em que nasceu nem as coisas que viveu na infância. Contra: Na leitura mais comum da física quântica, alguns eventos não são fixados por nada que veio antes.

**Aprofunde.** Termos: *determinismo*, *compatibilismo*, *indeterminismo*.
- Verbetes: SEP `freewill`, `compatibilism`.

### 26. `veu` · Tema: priorizar quem está pior · (+) · dilema histórico

**Situação.** Imagine que você vai nascer de novo, mas não sabe em que país, família, classe ou corpo. Antes disso, pode escolher as regras da sociedade.
> **Eu escolheria uma sociedade que protegesse primeiro quem está na pior situação.**

**Entenda.** É o "véu da ignorância" de John Rawls (*Uma Teoria da Justiça*, 1971): sem saber quem você será, escolheria regras justas para qualquer posição. A melhor razão para concordar: ninguém escolhe onde nasce, então ninguém merece começar em desvantagem. A melhor razão para discordar: o que importa é se cada um adquiriu o que tem de forma justa, e não o desenho final da distribuição; além disso, quem escolhe sob o véu pode preferir arriscar. Concordar não quer dizer ser contra o mercado; Rawls aceita desigualdades que melhorem a vida dos mais pobres.

**Aprofunde.** Termos: *posição original*, *princípio da diferença*, *prioritarismo*.
- Verbetes: SEP `original-position`, `justice-distributive`.

### 27. `teletransporte` · Tema: a cópia seria você · (+) · dilema histórico

**Situação.** Um teletransportador escaneia seu corpo na Terra, destrói o original e monta em Marte uma cópia exata, com as mesmas memórias e a mesma personalidade.
> **Quem sai em Marte sou eu, e não uma cópia que tomou o meu lugar.**

**Entenda.** O caso é de Derek Parfit (*Reasons and Persons*, 1984, cap. 10). A pergunta é o que precisa continuar para você continuar sendo você: o mesmo corpo, ou as mesmas memórias, o mesmo caráter e a mesma continuidade mental. A melhor razão para concordar: tudo o que importa em você chega a Marte, e nada distingue a pessoa de lá de você numa manhã comum. A melhor razão para discordar: se a máquina não destruísse o original, haveria duas pessoas, e você não estaria nas duas; então a cópia é outra pessoa. A resposta não diz se você usaria a máquina: dá para achar que a cópia seria você e ainda ter medo de entrar.

**Aprofunde.** Termos: *identidade pessoal*, *continuidade psicológica*, *animalismo*.
- Os dossiês só têm posição reconstruída para Locke; Hume e o Buda são lidos às vezes como precursores de Parfit, mas a leitura é disputada.
- Verbetes: SEP `identity-personal`.

### 28. `eletrons` · Tema: elétrons existem · (+) · afirmação

> **Os elétrons existem de verdade, e não são só um modelo útil para prever o que vemos.**

**Entenda.** É o debate do realismo científico. A melhor razão para concordar: se as melhores teorias acertam tanto, seria um milagre que falassem de coisas inexistentes. A melhor razão para discordar: a história da ciência está cheia de entidades que pareciam reais e foram abandonadas, como o éter, e uma teoria pode funcionar sem descrever o mundo como ele é. Discordar não é negar a ciência: quem discorda confia nas previsões e duvida só que a teoria descreva o que não se vê.

**Exemplos.** A favor: Ninguém jamais viu um elétron, mas a teoria que fala deles faz funcionar o celular em que você talvez esteja lendo isto. Contra: A ciência já teve teorias que funcionavam bem e falavam de coisas que não existiam, como o éter, que a física abandonou no começo do século XX.

**Aprofunde.** Termos: *realismo científico*, *instrumentalismo*, *empirismo construtivo*.
- Verbetes: SEP `scientific-realism`.

### 29. `beleza` · Tema: gosto se discute · (+) · dilema (cenário do site)

**Situação.** Duas amigas saem do cinema. Uma acha o filme uma obra-prima; a outra, uma bobagem bonita. Elas discutem até a pizza esfriar.
> **Numa discussão sobre se uma obra é bela, uma pessoa pode ter razões melhores do que a outra.**

**Entenda.** O cenário é do site. A pergunta não é se todos devem concordar, mas se há algo a acertar. A melhor razão para concordar: a gente aprende a ver melhor uma obra, e algumas críticas nos fazem perceber o que não tínhamos notado. A melhor razão para discordar: a beleza parece estar em quem olha, e "melhor" aqui pode ser só o gosto de quem tem mais prestígio. Concordar não quer dizer que exista uma única resposta certa para cada obra, nem que você tenha de gostar do que os críticos gostam.

**Aprofunde.** Termos: *juízo estético*, *objetivismo* e *subjetivismo estético*.
- Verbetes: SEP `aesthetic-judgment`.

### 30. `animais` · Tema: sentir dor basta · (+) · dilema (cenário do site)

**Situação.** Suponha que um polvo sente dor, mas não fala, não faz planos para o futuro e não entende promessas.
> **Só o fato de poder sofrer já basta para que o sofrimento dele importe moralmente por si mesmo.**

**Entenda.** O cenário é do site; em 2021, um relatório para o governo britânico (coordenado por Jonathan Birch) concluiu que há boas evidências de que polvos sentem dor. A pergunta é o que faz um ser merecer consideração: sentir, pensar, ter planos, fazer parte das nossas relações? A melhor razão para concordar: a dor é ruim para quem a sente, seja quem for. A melhor razão para discordar: a moral nasce entre seres que podem ter razões e assumir compromissos, e os deveres para com animais seriam, no fundo, deveres de não sermos cruéis. Discordar não é aprovar a crueldade: Kant e Tomás de Aquino condenam maltratar animais, só que por outras razões. Concordar também não quer dizer que um polvo valha o mesmo que uma pessoa.

**Aprofunde.** Termos: *senciência*, *estatuto moral*, *deveres indiretos*.
- Verbetes: SEP `moral-animal`.

---

## Limitações conhecidas

- **Polvo e o relatório Birch (2021).** Falta conferir a referência exata do relatório (London School of Economics, para o Departamento de Meio Ambiente, Alimentação e Assuntos Rurais do Reino Unido).
- **Exemplos de fora do catálogo.** As notas sobre autores que não estão nos dossiês (Jackson, Dennett, Lewis, Mele, Quine, Protágoras, Rorty, Boghossian, Stroud, Zhuangzi, Mackie, Leibniz, Foot, Thomson, Taurek, Constant, Nozick, Crisp, De Brigard, Parfit, Shoemaker, Williams, Olson, Putnam, Duhem e van Fraassen) seguem as obras citadas, mas não passaram pela mesma revisão dos dossiês.
- **Temas com um só sentido.** Os seis temas fora da rosa têm uma pergunta cada, todas em (+); quem tende a concordar com tudo puxa esses temas para o mesmo lado.
