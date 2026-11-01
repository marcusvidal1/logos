# Dossiês dos filósofos

Posição de cada um dos 40 filósofos nas 12 afirmações da rosa e nos 6 temas fora dela, com fonte e estado da atribuição. É a fonte do site: `npm run dados` lê este arquivo e gera `src/data/dossies.json`. Depois de editar, rode o script de novo. As perguntas que medem cada afirmação estão em [perguntas.md](perguntas.md).

## Como ler

**Escala.** Cada linha é uma afirmação (ou um tema fora da rosa), e a posição é o grau de concordância que atribuímos ao filósofo: **+1** concorda totalmente, **+0,5** concorda em parte, **0** dividido ou equilibrado, **-0,5** discorda em parte, **-1** discorda totalmente. O 0 é uma posição, não falta de dado.

**Estado da atribuição:**

- **explícita**: o filósofo afirma a tese, ou a nega, numa passagem localizável.
- **reconstruída**: a tese decorre de outras posições dele, com a justificativa dada.
- **disputada**: os intérpretes divergem, ou o filósofo mudou de posição. O número é a leitura escolhida, e a justificativa diz qual é a outra.
- **não documentada**: a pesquisa não achou base. **Não recebe número.** Não quer dizer que o autor nunca escreveu sobre o tema.
- **não aplicável**: o debate depende de conceitos que não existiam na época (por exemplo, elétrons ou teletransporte). Também não recebe número.

**Sentido de cada tema fora da rosa:**

| Tema | +1 quer dizer |
|---|---|
| Tudo tem uma causa | todo evento, inclusive a escolha, tem causas anteriores que o fixam (determinismo) |
| Priorizar quem está pior | a distribuição justa dá prioridade a quem está em pior situação |
| A cópia do teletransporte seria você | a pessoa sobrevive se a continuidade psicológica for mantida, mesmo sem o mesmo corpo |
| Elétrons existem | as entidades inobserváveis das melhores teorias existem de fato (realismo científico) |
| Gosto se discute | juízos sobre beleza podem ter razões melhores ou piores |
| Sentir dor basta para contar moralmente | a capacidade de sofrer é suficiente para um ser merecer consideração por si mesmo |

**Liberdade e determinismo são independentes.** A afirmação 2 pergunta se as escolhas são livres; o tema "tudo tem uma causa" pergunta pelo determinismo. Compatibilistas (Hobbes, Locke, Hume, os estoicos, Mill) concordam com os dois.

**Abreviações de obras e verbetes:** SEP = Stanford Encyclopedia of Philosophy (`plato.stanford.edu/entries/<verbete>/`); IEP = Internet Encyclopedia of Philosophy; DL = Diógenes Laércio; *ST* = *Suma Teológica*; *EN* = *Ética a Nicômaco*; PH = *Hipotiposes Pirrônicas*; MVR = *O Mundo como Vontade e Representação*. Localizações de obras vêm do conhecimento padrão das obras e dos verbetes; nenhuma leitura integral é alegada, e passagens usadas como citação no site precisam ser conferidas numa edição identificada.

## Quadro-resumo

Filósofos com dossiê: **40 de 40**.

| Filósofo | Afirmações com posição (de 12) | Temas com posição (de 6) | Disputadas | Recorte |
|---|---:|---:|---:|---|
| [Sócrates](#socrates) | 11 | 0 | 4 | o Sócrates da *Apologia* e do *Críton* (Platão) |
| [Platão](#platao) | 12 | 2 | 1 | os diálogos médios e tardios (*República*, *Fédon*, *Leis*) |
| [Aristóteles](#aristoteles) | 12 | 4 | 3 | *Ética a Nicômaco*, *Política* e *Metafísica* |
| [Epicuro](#epicuro) | 12 | 3 | 0 | as cartas e as *Máximas Principais*, com Lucrécio como fonte auxiliar |
| [Diógenes](#diogenes) | 6 | 0 | 1 | as anedotas reunidas por Diógenes Laércio |
| [Sexto Empírico](#sexto) | 8 | 1 | 2 | as *Hipotiposes Pirrônicas* |
| [Sêneca](#seneca) | 12 | 2 | 2 | *Cartas a Lucílio* e diálogos morais |
| [Marco Aurélio](#marco-aurelio) | 10 | 2 | 1 | as *Meditações* |
| [Santo Agostinho](#agostinho) | 11 | 2 | 1 | *Confissões*, *Sobre o Livre-Arbítrio*, *A Cidade de Deus* |
| [Tomás de Aquino](#aquino) | 12 | 4 | 0 | a *Suma Teológica* |
| [Maquiavel](#maquiavel) | 8 | 1 | 2 | *O Príncipe* e os *Discursos* |
| [Montaigne](#montaigne) | 9 | 1 | 3 | os *Ensaios* (edição de 1595) |
| [Thomas Hobbes](#hobbes) | 12 | 3 | 4 | o *Leviatã* (1651) |
| [René Descartes](#descartes) | 10 | 3 | 2 | *Discurso do Método*, *Meditações* e cartas |
| [Baruch Espinosa](#espinosa) | 12 | 3 | 5 | a *Ética* e o *Tratado Teológico-Político* |
| [John Locke](#locke) | 12 | 4 | 2 | o *Ensaio sobre o Entendimento Humano* e o *Segundo Tratado* |
| [David Hume](#hume) | 9 | 4 | 3 | *Tratado*, *Investigações* e *Ensaios* |
| [Jean-Jacques Rousseau](#rousseau) | 9 | 2 | 2 | os *Discursos*, o *Contrato Social* e o *Emílio* |
| [Immanuel Kant](#kant) | 12 | 4 | 2 | as três *Críticas*, a *Fundamentação* e a *Metafísica dos Costumes* |
| [Edmund Burke](#burke) | 8 | 2 | 1 | as *Reflexões sobre a Revolução na França* (1790) |
| [Jeremy Bentham](#bentham) | 8 | 3 | 2 | a *Introdução aos Princípios da Moral e da Legislação* e os escritos de reforma |
| [G. W. F. Hegel](#hegel) | 11 | 2 | 4 | a *Fenomenologia do Espírito* e a *Filosofia do Direito* |
| [Arthur Schopenhauer](#schopenhauer) | 9 | 3 | 1 | *O Mundo como Vontade e Representação* e os ensaios de 1839–1840 |
| [John Stuart Mill](#mill) | 12 | 3 | 1 | *Sistema de Lógica*, *Sobre a Liberdade* e *Utilitarismo* |
| [Søren Kierkegaard](#kierkegaard) | 10 | 1 | 3 | as obras pseudônimas de 1843–1849 |
| [Karl Marx](#marx) | 8 | 2 | 4 | da *Ideologia Alemã* (1846) ao *Capital* |
| [William James](#james) | 9 | 2 | 1 | dos *Princípios de Psicologia* (1890) ao *Pragmatismo* (1907) |
| [Friedrich Nietzsche](#nietzsche) | 11 | 3 | 4 | as obras de *A Gaia Ciência* (1882) ao *Crepúsculo dos Ídolos* (1889) |
| [Bertrand Russell](#russell) | 9 | 2 | 2 | de *Os Problemas da Filosofia* (1912) a *A Análise da Mente* (1921), com textos populares |
| [Jean-Paul Sartre](#sartre) | 8 | 2 | 1 | *O Ser e o Nada* (1943) e *O Existencialismo é um Humanismo* (1946) |
| [Simone de Beauvoir](#beauvoir) | 7 | 2 | 1 | *Por uma Moral da Ambiguidade* (1947) e *O Segundo Sexo* (1949) |
| [Hannah Arendt](#arendt) | 7 | 3 | 1 | *A Condição Humana* (1958), *Sobre a Revolução* (1963) e ensaios |
| [Albert Camus](#camus) | 9 | 0 | 0 | *O Mito de Sísifo* (1942) e *O Homem Revoltado* (1951) |
| [Ayn Rand](#rand) | 11 | 3 | 1 | *A Revolta de Atlas* (1957) e os ensaios dos anos 1960 |
| [John Rawls](#rawls) | 6 | 2 | 1 | *Uma Teoria da Justiça* (1971) e *O Liberalismo Político* (1993) |
| [Michel Foucault](#foucault) | 6 | 0 | 3 | de *Vigiar e Punir* (1975) às entrevistas de 1983–84 |
| [Peter Singer](#singer) | 8 | 2 | 4 | de *Libertação Animal* (1975) a *The Point of View of the Universe* (2014) |
| [Confúcio](#confucio) | 8 | 3 | 1 | os *Analectos* |
| [Lao-Tsé](#laotse) | 7 | 2 | 4 | o *Tao Te Ching* |
| [Buda](#buda) | 8 | 3 | 3 | os discursos do cânone páli |

**Abaixo de 6 afirmações** (pelo critério da pesquisa, não disputariam o destaque geral; ficam com afinidade por área): John Rawls (4), Michel Foucault (5), Peter Singer (5).

**No limite (exatamente 6):** Diógenes, Edmund Burke, Hannah Arendt. Qualquer posição que vire "não documentada" numa revisão os tira do destaque geral. A pesquisa também pede que as 6 dimensões cubram 3 áreas; isso será conferido quando a pontuação for implementada.

---

## Sócrates
<a id="socrates"></a>

**Recorte:** o Sócrates da *Apologia* e do *Críton* (Platão). **Fontes gerais:** SEP `socrates`; Platão, *Apologia*, *Críton*, *Eutífron*.

Sócrates não escreveu nada. Tudo vem de Platão (e de Xenofonte), e o SEP chama de "problema socrático" separar o personagem do homem histórico. Por isso as teses metafísicas, que aparecem em diálogos posteriores como o *Fédon*, ficam como disputadas.

| Afirmação ou tema | Posição | Estado | Fonte | Justificativa |
|---|---:|---|---|---|
| 1. Tudo é físico | -0,5 | disputada | *Fédon* 78b–80b; *Apologia* 40c | O *Fédon* defende uma alma imortal, mas é obra madura de Platão; na *Apologia* Sócrates não sabe se a morte é sono ou mudança. |
| 2. Nossas escolhas são livres | — | não documentada | — | Sem base encontrada. |
| 3. Dá para saber coisas só pensando | +0,5 | disputada | *Mênon* 81–86; SEP `socrates` | O método é o exame por argumentos; a reminiscência do *Mênon* já é doutrina platônica. |
| 4. A verdade não depende de nós | +1 | reconstruída | *Eutífron* 6d–e | Procura o que a piedade é em si, uma definição que valha para todos os casos. |
| 5. É possível ter certeza | -0,5 | explícita | *Apologia* 21d | Diz que só sabe que não pensa saber o que não sabe; não afirma ter certezas sobre as grandes questões. |
| 6. Existe uma realidade divina | +0,5 | explícita | *Apologia* 29d, 31c–d | Obedece ao deus e ao sinal divino (*daimonion*), embora seja acusado de impiedade. |
| 7. Há certo e errado para todos | +1 | reconstruída | *Críton* 49a–b | Nunca se deve cometer injustiça, nem em retribuição: vale para todos e em qualquer caso. |
| 8. O que importa é o resultado | -0,5 | reconstruída | *Críton* 49b–e | Recusa fugir mesmo que a fuga traga bons resultados, porque seria agir mal. |
| 9. Prazer é o centro da vida boa | -1 | reconstruída | *Apologia* 29d–30b | Exorta a cuidar da alma e da virtude antes do dinheiro, da fama e do corpo. |
| 10. O indivíduo vem antes do grupo | 0 | disputada | *Apologia* 29d; *Críton* 50a–54d | Desobedece à assembleia para continuar filosofando, mas aceita a pena para não violar as leis da cidade. |
| 11. O sentido da vida é criado por nós | -0,5 | reconstruída | *Apologia* 30a, 38a | O exame de si é uma tarefa dada pelo deus, não um projeto inventado. |
| 12. As instituições precisam mudar | 0 | disputada | *Apologia* 30e; *Críton* 50a–54d | É o "moscardo" que incomoda a cidade, mas defende a autoridade das leis. |
| Tema: tudo tem uma causa | — | não documentada | — | Sem base encontrada. |
| Tema: priorizar quem está pior | — | não documentada | — | Sem base encontrada. |
| Tema: a cópia do teletransporte seria você | — | não aplicável | — | Debate com conceitos modernos que não se projetam sobre o autor. |
| Tema: elétrons existem (realismo científico) | — | não aplicável | — | Debate com conceitos modernos que não se projetam sobre o autor. |
| Tema: gosto se discute | — | não documentada | — | Sem base encontrada. |
| Tema: sentir dor basta para contar moralmente | — | não documentada | — | Sem base encontrada. |

Cobertura: **11 de 12** afirmações e 0 de 6 temas.

---

## Platão
<a id="platao"></a>

**Recorte:** os diálogos médios e tardios (*República*, *Fédon*, *Leis*). **Fontes gerais:** SEP `plato`, `plato-ethics`; *República*, *Fédon*, *Mênon*, *Banquete*, *Filebo*, *Leis*.

| Afirmação ou tema | Posição | Estado | Fonte | Justificativa |
|---|---:|---|---|---|
| 1. Tudo é físico | -1 | explícita | *Fédon* 78b–80b | As Formas e a alma são invisíveis e não corpóreas. |
| 2. Nossas escolhas são livres | +0,5 | reconstruída | *República* X 617e | No mito de Er, cada alma escolhe a sua vida: "a responsabilidade é de quem escolhe". |
| 3. Dá para saber coisas só pensando | +1 | explícita | *Mênon* 81–86; *Fédon* 72e–77a | Aprender é recordar o que a alma já conhecia, sem partir dos sentidos. |
| 4. A verdade não depende de nós | +1 | explícita | *República* VI 507b–509b | As Formas existem por si e são o que torna algo verdadeiro. |
| 5. É possível ter certeza | +0,5 | reconstruída | *República* VI 509d–511e | O conhecimento das Formas é possível pela dialética, mas é raro e difícil. |
| 6. Existe uma realidade divina | +1 | explícita | *Leis* X 885b–907b | Argumenta longamente que os deuses existem e cuidam do mundo. |
| 7. Há certo e errado para todos | +1 | explícita | *República* VI–VII | O Bem e a Justiça são Formas, iguais para todos. |
| 8. O que importa é o resultado | -0,5 | reconstruída | *República* II 357b–358a | A justiça é boa em si mesma, e não só pelos resultados. |
| 9. Prazer é o centro da vida boa | -1 | explícita | *Filebo* 66a–67b; *Górgias* 494–500 | O prazer fica em quinto lugar entre os bens. |
| 10. O indivíduo vem antes do grupo | -1 | explícita | *República* IV 420b | A cidade deve buscar a felicidade do todo, não de um grupo ou indivíduo. |
| 11. O sentido da vida é criado por nós | -1 | reconstruída | *República* VII; *Banquete* 210a–212a | O fim da vida é contemplar o Bem e o Belo, que não inventamos. |
| 12. As instituições precisam mudar | 0 | disputada | *República* V–VII; *Leis* VII 797a–798d | A *República* propõe uma cidade radicalmente nova; as *Leis* condenam inovações. Popper lê Platão como inimigo da mudança. |
| Tema: tudo tem uma causa | — | não documentada | — | Sem base encontrada. |
| Tema: priorizar quem está pior | +0,5 | reconstruída | *Leis* V 744e | Limita a riqueza máxima a quatro vezes a mínima para evitar a discórdia. |
| Tema: a cópia do teletransporte seria você | — | não aplicável | — | Debate com conceitos modernos que não se projetam sobre o autor. |
| Tema: elétrons existem (realismo científico) | — | não aplicável | — | Debate com conceitos modernos que não se projetam sobre o autor. |
| Tema: gosto se discute | +1 | explícita | *Banquete* 210e–211b | O Belo em si é eterno e o mesmo para todos. |
| Tema: sentir dor basta para contar moralmente | — | não documentada | — | Sem base encontrada. |

Cobertura: **12 de 12** afirmações e 2 de 6 temas.

---

## Aristóteles
<a id="aristoteles"></a>

**Recorte:** *Ética a Nicômaco*, *Política* e *Metafísica*. **Fontes gerais:** SEP `aristotle`, `aristotle-ethics`; *Ética a Nicômaco*, *Política*, *Metafísica*, *De Anima*, *Analíticos Posteriores*, *Poética*.

| Afirmação ou tema | Posição | Estado | Fonte | Justificativa |
|---|---:|---|---|---|
| 1. Tudo é físico | 0 | disputada | *De Anima* II.1, III.5; *Metafísica* XII.7 | A alma é forma do corpo (hilemorfismo), mas o intelecto agente e o primeiro motor são imateriais. |
| 2. Nossas escolhas são livres | +0,5 | explícita | *EN* III.5, 1113b | A virtude e o vício dependem de nós. |
| 3. Dá para saber coisas só pensando | -0,5 | reconstruída | *Analíticos Posteriores* II.19 | O saber parte da percepção, mas os primeiros princípios são captados pelo intelecto (*nous*). |
| 4. A verdade não depende de nós | +1 | explícita | *Metafísica* IV.7, 1011b26 | Dizer do que é que é, e do que não é que não é, é verdadeiro. |
| 5. É possível ter certeza | +1 | explícita | *Metafísica* IV.3, 1005b | O princípio de não contradição é o mais certo de todos. |
| 6. Existe uma realidade divina | +0,5 | explícita | *Metafísica* XII.7 | Existe um primeiro motor divino; não é um Deus pessoal nem criador. |
| 7. Há certo e errado para todos | +0,5 | explícita | *EN* V.7, 1134b | Há um justo por natureza e um por convenção, mas mesmo o natural admite variação. |
| 8. O que importa é o resultado | -0,5 | reconstruída | *EN* III.7; II.4 | A ação virtuosa é feita "pelo que é nobre" e por quem tem o caráter certo, não pelo resultado. |
| 9. Prazer é o centro da vida boa | -1 | explícita | *EN* I.5, 1095b19 | A vida dedicada ao prazer é "vida de gado"; a felicidade é atividade virtuosa. |
| 10. O indivíduo vem antes do grupo | -1 | explícita | *Política* I.2, 1253a19 | A cidade vem antes do indivíduo, como o todo vem antes da parte. |
| 11. O sentido da vida é criado por nós | -1 | explícita | *EN* I.7 | O ser humano tem uma função própria (*ergon*), a atividade racional. |
| 12. As instituições precisam mudar | -0,5 | explícita | *Política* II.8, 1269a | Mudar leis com facilidade enfraquece o hábito de obedecer; só vale para ganhos grandes. |
| Tema: tudo tem uma causa | -0,5 | disputada | *Metafísica* VI.3; *Da Interpretação* 9 | Há acaso e futuros contingentes; os intérpretes divergem sobre até onde isso vai. |
| Tema: priorizar quem está pior | 0 | disputada | *Política* II.5 | Defende a propriedade privada com uso comum; critica o comunismo de Platão. |
| Tema: a cópia do teletransporte seria você | — | não aplicável | — | Debate com conceitos modernos que não se projetam sobre o autor. |
| Tema: elétrons existem (realismo científico) | — | não aplicável | — | Debate com conceitos modernos que não se projetam sobre o autor. |
| Tema: gosto se discute | +0,5 | reconstruída | *Poética* 6–14 | Há critérios para uma boa tragédia (unidade, enredo, catarse). |
| Tema: sentir dor basta para contar moralmente | -1 | reconstruída | *Política* I.8, 1256b | Os animais existem em vista dos seres humanos. |

Cobertura: **12 de 12** afirmações e 4 de 6 temas.

---

## Epicuro
<a id="epicuro"></a>

**Recorte:** as cartas e as *Máximas Principais*, com Lucrécio como fonte auxiliar. **Fontes gerais:** SEP `epicurus`, `lucretius`; *Carta a Heródoto*, *Carta a Meneceu*, *Máximas Principais* (KD), DL X.

| Afirmação ou tema | Posição | Estado | Fonte | Justificativa |
|---|---:|---|---|---|
| 1. Tudo é físico | +1 | explícita | *Carta a Heródoto* 39–44, 63–67 | Só existem átomos e vazio; a alma também é corpórea. |
| 2. Nossas escolhas são livres | +1 | explícita | *Carta a Meneceu* 133–134; Lucrécio II.251–293 | Algumas coisas dependem de nós; o desvio dos átomos impede a necessidade total. |
| 3. Dá para saber coisas só pensando | -1 | explícita | DL X.31 (o *Cânon*) | As sensações são o critério da verdade. |
| 4. A verdade não depende de nós | +0,5 | reconstruída | *Carta a Heródoto* 50–52 | A verdade é a correspondência com o que a evidência mostra; o erro está na opinião acrescentada. |
| 5. É possível ter certeza | +0,5 | reconstruída | DL X.31–34 | As sensações nunca mentem e dão um critério seguro; a dúvida vem dos juízos precipitados. |
| 6. Existe uma realidade divina | +0,5 | explícita | *Carta a Meneceu* 123 | Os deuses existem, mas são seres materiais felizes que não se ocupam de nós. |
| 7. Há certo e errado para todos | 0 | explícita | KD 31–38 | A justiça é um pacto de não causar dano; o essencial é comum, mas as leis variam conforme o lugar. |
| 8. O que importa é o resultado | +0,5 | reconstruída | *Carta a Meneceu* 129–130 | Cada escolha se mede pelo cálculo de prazeres e dores que vai trazer. |
| 9. Prazer é o centro da vida boa | +1 | explícita | *Carta a Meneceu* 128 | O prazer é o começo e o fim da vida feliz. |
| 10. O indivíduo vem antes do grupo | +0,5 | reconstruída | fr. 551 Usener; KD 7, 14 | Aconselha "viver escondido", longe da política; a segurança vem dos amigos. |
| 11. O sentido da vida é criado por nós | 0 | reconstruída | *Carta a Meneceu* 127–128 | Não há propósito no cosmos, mas há um fim natural para o ser humano: o prazer como ausência de dor. |
| 12. As instituições precisam mudar | -0,5 | reconstruída | fr. 551 Usener; KD 14 | Recomenda se afastar da política, não reformá-la. |
| Tema: tudo tem uma causa | -1 | explícita | *Carta a Meneceu* 133–134; Lucrécio II.251–293 | Rejeita a necessidade universal: o desvio dos átomos não tem causa anterior. |
| Tema: priorizar quem está pior | — | não documentada | — | Sem base encontrada. |
| Tema: a cópia do teletransporte seria você | — | não documentada | — | Sem base encontrada. |
| Tema: elétrons existem (realismo científico) | +1 | explícita | *Carta a Heródoto* 38–39 | Afirma átomos invisíveis como reais, inferidos a partir do que se vê. |
| Tema: gosto se discute | — | não documentada | — | Sem base encontrada. |
| Tema: sentir dor basta para contar moralmente | -0,5 | explícita | KD 32 | Com os animais que não podem fazer pactos não há justiça nem injustiça. |

Cobertura: **12 de 12** afirmações e 3 de 6 temas.

---

## Diógenes
<a id="diogenes"></a>

**Recorte:** as anedotas reunidas por Diógenes Laércio. **Fontes gerais:** IEP `cynics`; DL VI.20–81, VI.103.

Nada escrito por Diógenes sobreviveu. Segundo DL VI.103, os cínicos deixavam de lado a lógica e a física; daí as afirmações 1 a 5 sem posição.

| Afirmação ou tema | Posição | Estado | Fonte | Justificativa |
|---|---:|---|---|---|
| 1. Tudo é físico | — | não documentada | — | Sem base encontrada. |
| 2. Nossas escolhas são livres | — | não documentada | — | Sem base encontrada. |
| 3. Dá para saber coisas só pensando | — | não documentada | — | Sem base encontrada. |
| 4. A verdade não depende de nós | — | não documentada | — | Sem base encontrada. |
| 5. É possível ter certeza | — | não documentada | — | Sem base encontrada. |
| 6. Existe uma realidade divina | -0,5 | disputada | DL VI.37, 39, 42 | Zomba dos mistérios, das preces e dos templos; não há texto que negue a existência dos deuses. |
| 7. Há certo e errado para todos | +0,5 | reconstruída | IEP `cynics` | A natureza, e não a convenção, é o critério: um padrão que vale para todos. |
| 8. O que importa é o resultado | — | não documentada | — | Sem base encontrada. |
| 9. Prazer é o centro da vida boa | -0,5 | explícita | DL VI.71 | O desprezo do próprio prazer é o que mais dá prazer; a vida boa é austeridade e treino. |
| 10. O indivíduo vem antes do grupo | +1 | explícita | DL VI.63 | "Sou cidadão do mundo": rejeita os deveres da cidade natal. |
| 11. O sentido da vida é criado por nós | -0,5 | reconstruída | IEP `cynics` | Viver segundo a natureza é a medida, não um propósito inventado. |
| 12. As instituições precisam mudar | +1 | reconstruída | DL VI.20, 71 | "Falsificar a moeda": desfazer as convenções sociais. |
| Tema: tudo tem uma causa | — | não documentada | — | Sem base encontrada. |
| Tema: priorizar quem está pior | — | não documentada | — | Sem base encontrada. |
| Tema: a cópia do teletransporte seria você | — | não aplicável | — | Debate com conceitos modernos que não se projetam sobre o autor. |
| Tema: elétrons existem (realismo científico) | — | não aplicável | — | Debate com conceitos modernos que não se projetam sobre o autor. |
| Tema: gosto se discute | — | não documentada | — | Sem base encontrada. |
| Tema: sentir dor basta para contar moralmente | — | não documentada | — | Sem base encontrada. |

Cobertura: **6 de 12** afirmações e 0 de 6 temas.

---

## Sexto Empírico
<a id="sexto"></a>

**Recorte:** as *Hipotiposes Pirrônicas*. **Fontes gerais:** SEP `sextus-empiricus`, `skepticism-ancient`; *Hipotiposes Pirrônicas* (PH).

Para o pirrônico, opor argumentos de mesmo peso e suspender o juízo é a posição. Aqui isso aparece como 0 explícito, que é exatamente "dividido". O pirrônico também não afirma que nada se pode saber (isso é dos acadêmicos, PH I.1–4).

| Afirmação ou tema | Posição | Estado | Fonte | Justificativa |
|---|---:|---|---|---|
| 1. Tudo é físico | 0 | explícita | PH III.38–55 | Suspende o juízo sobre a existência e a natureza dos corpos. |
| 2. Nossas escolhas são livres | — | não documentada | — | Sem base encontrada. |
| 3. Dá para saber coisas só pensando | 0 | explícita | PH II.14–79 | Suspende o juízo sobre qualquer critério de verdade, razão ou sentidos. |
| 4. A verdade não depende de nós | 0 | explícita | PH II.80–96 | Suspende o juízo sobre se existe algo verdadeiro. |
| 5. É possível ter certeza | -0,5 | disputada | PH I.1–4, I.25–30 | Não afirma que é impossível saber, mas nunca alcança certeza e vive sem ela. |
| 6. Existe uma realidade divina | 0 | explícita | PH III.2–12 | Segue os costumes e diz que os deuses existem, "sem opinião", e suspende o juízo no plano teórico. |
| 7. Há certo e errado para todos | -0,5 | disputada | PH I.145–163; III.168–238 | Mostra que cada povo julga justo algo diferente; o SEP lembra que ele não precisa crer que nada é bom por natureza. |
| 8. O que importa é o resultado | — | não documentada | — | Sem base encontrada. |
| 9. Prazer é o centro da vida boa | 0 | explícita | PH I.25–30; III.168–238 | Suspende o juízo sobre o que é bom por natureza, o prazer inclusive, contra os epicuristas. O fim que ele relata é a tranquilidade, que vem da suspensão, não do prazer. |
| 10. O indivíduo vem antes do grupo | — | não documentada | — | Sem base encontrada. |
| 11. O sentido da vida é criado por nós | — | não documentada | — | Sem base encontrada. |
| 12. As instituições precisam mudar | -0,5 | explícita | PH I.23–24 | Segue as leis e os costumes do lugar, sem opinião. |
| Tema: tudo tem uma causa | 0 | explícita | PH III.13–29 | Suspende o juízo sobre a existência de causas. |
| Tema: priorizar quem está pior | — | não documentada | — | Sem base encontrada. |
| Tema: a cópia do teletransporte seria você | — | não aplicável | — | Debate com conceitos modernos que não se projetam sobre o autor. |
| Tema: elétrons existem (realismo científico) | — | não aplicável | — | Debate com conceitos modernos que não se projetam sobre o autor. |
| Tema: gosto se discute | — | não documentada | — | Sem base encontrada. |
| Tema: sentir dor basta para contar moralmente | — | não documentada | — | Sem base encontrada. |

Cobertura: **8 de 12** afirmações e 1 de 6 temas.

---

## Sêneca
<a id="seneca"></a>

**Recorte:** *Cartas a Lucílio* e diálogos morais. **Fontes gerais:** SEP `seneca`, `stoicism`; *Cartas a Lucílio*, *Sobre a Providência*, *Sobre a Vida Feliz*, *Sobre o Ócio*.

| Afirmação ou tema | Posição | Estado | Fonte | Justificativa |
|---|---:|---|---|---|
| 1. Tudo é físico | +0,5 | explícita | *Cartas* 106, 117.2 | Tudo o que age é corpo, até o bem; mas o deus-razão permeia o mundo. |
| 2. Nossas escolhas são livres | +0,5 | disputada | *Cartas* 107.11; SEP `stoicism` | O destino conduz quem aceita e arrasta quem resiste; o assentimento é nosso. É compatibilismo, lido de formas diferentes. |
| 3. Dá para saber coisas só pensando | -0,5 | reconstruída | *Cartas* 120.4; SEP `stoicism` | Os conceitos se formam a partir da experiência, por analogia. |
| 4. A verdade não depende de nós | +1 | reconstruída | SEP `stoicism` | A verdade está na razão que ordena o cosmos, comum a todos. |
| 5. É possível ter certeza | +0,5 | reconstruída | SEP `stoicism` | A impressão cataléptica dá um conhecimento seguro, embora só o sábio o tenha sempre. |
| 6. Existe uma realidade divina | +1 | explícita | *Sobre a Providência* 1 | Uma providência divina governa o mundo. |
| 7. Há certo e errado para todos | +1 | explícita | *Cartas* 95.52 | A natureza nos fez parentes; a lei da razão vale para todos. |
| 8. O que importa é o resultado | -0,5 | reconstruída | SEP `stoicism` | O que importa é a virtude da intenção; os resultados são "indiferentes". |
| 9. Prazer é o centro da vida boa | -1 | explícita | *Sobre a Vida Feliz* 9 | A virtude é o único bem; o prazer vem de acréscimo. |
| 10. O indivíduo vem antes do grupo | -0,5 | reconstruída | *Sobre o Ócio* 4 | Pertencemos à cidade natal e à comunidade de todos os seres racionais. |
| 11. O sentido da vida é criado por nós | -1 | explícita | *Cartas* 41.8–9 | O bem próprio do ser humano é a razão perfeita, viver segundo a natureza. |
| 12. As instituições precisam mudar | -0,5 | reconstruída | *Sobre a Clemência*; *Sobre o Ócio* | Aconselha o príncipe a governar bem, sem propor mudar as instituições. |
| Tema: tudo tem uma causa | +1 | explícita | *Cartas* 107.11; *Sobre a Providência* 5.8 | O destino conduz tudo por uma cadeia de causas. |
| Tema: priorizar quem está pior | — | não documentada | — | Sem base encontrada. |
| Tema: a cópia do teletransporte seria você | — | não aplicável | — | Debate com conceitos modernos que não se projetam sobre o autor. |
| Tema: elétrons existem (realismo científico) | — | não aplicável | — | Debate com conceitos modernos que não se projetam sobre o autor. |
| Tema: gosto se discute | — | não documentada | — | Sem base encontrada. |
| Tema: sentir dor basta para contar moralmente | -0,5 | disputada | *Cartas* 108.17–22; *Sobre a Ira* I.3 | Foi vegetariano na juventude por argumentos pitagóricos, mas segue a tese estoica de que os animais não têm razão. |

Cobertura: **12 de 12** afirmações e 2 de 6 temas.

---

## Marco Aurélio
<a id="marco-aurelio"></a>

**Recorte:** as *Meditações*. **Fontes gerais:** SEP `marcus-aurelius`, `stoicism`; *Meditações*.

| Afirmação ou tema | Posição | Estado | Fonte | Justificativa |
|---|---:|---|---|---|
| 1. Tudo é físico | +0,5 | disputada | *Meditações* 4.4, 6.10 | Segue a física estoica, mas várias vezes deixa em aberto "providência ou átomos". |
| 2. Nossas escolhas são livres | +0,5 | explícita | *Meditações* 11.36, 8.47 | "Ninguém rouba a nossa vontade" (citando Epicteto); o juízo sobre as coisas está em nós. |
| 3. Dá para saber coisas só pensando | — | não documentada | — | Sem base encontrada. |
| 4. A verdade não depende de nós | +1 | reconstruída | *Meditações* 4.4 | Existe uma razão comum a todos os seres racionais. |
| 5. É possível ter certeza | — | não documentada | — | Sem base encontrada. |
| 6. Existe uma realidade divina | +1 | explícita | *Meditações* 12.28, 2.11 | Diz ter provas de que os deuses existem e cuidam do mundo. |
| 7. Há certo e errado para todos | +1 | explícita | *Meditações* 4.4 | Razão comum, lei comum: somos todos cidadãos de uma mesma cidade. |
| 8. O que importa é o resultado | -0,5 | reconstruída | *Meditações* 5.6, 9.42 | Faz o bem como a videira dá uvas, sem buscar retorno. |
| 9. Prazer é o centro da vida boa | -1 | explícita | *Meditações* 8.10 | O prazer não é um bem nem útil. |
| 10. O indivíduo vem antes do grupo | -1 | explícita | *Meditações* 6.54 | O que não é bom para a colmeia não é bom para a abelha. |
| 11. O sentido da vida é criado por nós | -1 | explícita | *Meditações* 5.1 | Levanta-se "para fazer o trabalho de um ser humano": a função já está dada. |
| 12. As instituições precisam mudar | -0,5 | explícita | *Meditações* 9.29 | Não espere a República de Platão; contente-se com um pequeno progresso. |
| Tema: tudo tem uma causa | +1 | explícita | *Meditações* 10.5 | Tudo o que acontece a você foi preparado desde a eternidade. |
| Tema: priorizar quem está pior | — | não documentada | — | Sem base encontrada. |
| Tema: a cópia do teletransporte seria você | — | não aplicável | — | Debate com conceitos modernos que não se projetam sobre o autor. |
| Tema: elétrons existem (realismo científico) | — | não aplicável | — | Debate com conceitos modernos que não se projetam sobre o autor. |
| Tema: gosto se discute | — | não documentada | — | Sem base encontrada. |
| Tema: sentir dor basta para contar moralmente | -0,5 | explícita | *Meditações* 6.23 | Trate com generosidade os animais, que não têm razão, como quem tem razão trata quem não tem. |

Cobertura: **10 de 12** afirmações e 2 de 6 temas.

---

## Santo Agostinho
<a id="agostinho"></a>

**Recorte:** *Confissões*, *Sobre o Livre-Arbítrio*, *A Cidade de Deus*. **Fontes gerais:** SEP `augustine`; *Confissões*, *Sobre o Livre-Arbítrio*, *A Cidade de Deus*, *Sobre a Mentira*.

| Afirmação ou tema | Posição | Estado | Fonte | Justificativa |
|---|---:|---|---|---|
| 1. Tudo é físico | -1 | explícita | *Confissões* VII.1–2; *Sobre a Trindade* X.10.16 | Deus e a alma são realidades incorpóreas. |
| 2. Nossas escolhas são livres | +0,5 | disputada | *Sobre o Livre-Arbítrio* III; *Sobre a Graça e o Livre-Arbítrio* | Defende o livre-arbítrio contra os maniqueus, mas depois enfatiza a graça e a predestinação contra Pelágio. |
| 3. Dá para saber coisas só pensando | +1 | explícita | *Sobre o Livre-Arbítrio* II.8.20–24 | As verdades dos números não vêm dos sentidos. |
| 4. A verdade não depende de nós | +1 | explícita | *Sobre o Livre-Arbítrio* II.12.33–34 | A verdade está acima das nossas mentes e é comum a todos. |
| 5. É possível ter certeza | +1 | explícita | *A Cidade de Deus* XI.26 | "Se me engano, existo": há certezas que resistem ao ceticismo. |
| 6. Existe uma realidade divina | +1 | explícita | *Confissões* I.1 | Deus existe e é o descanso do coração. |
| 7. Há certo e errado para todos | +1 | reconstruída | *Sobre o Livre-Arbítrio* I.6.15 | A lei eterna é a mesma para todos. |
| 8. O que importa é o resultado | -1 | explícita | *Sobre a Mentira*; *Contra a Mentira* | Não se deve mentir nem para salvar uma vida. |
| 9. Prazer é o centro da vida boa | -1 | reconstruída | *Sobre a Doutrina Cristã* I.3–4 | Só Deus deve ser "fruído"; os prazeres do mundo são para usar, não para viver deles. |
| 10. O indivíduo vem antes do grupo | — | não documentada | — | Sem base encontrada. |
| 11. O sentido da vida é criado por nós | -1 | explícita | *Confissões* I.1 | Fomos feitos para Deus: o sentido é dado. |
| 12. As instituições precisam mudar | -0,5 | explícita | *A Cidade de Deus* XIX.17 | A cidade de Deus obedece às leis da cidade terrena enquanto elas não impedem a religião. |
| Tema: tudo tem uma causa | — | não documentada | — | Sem base encontrada. |
| Tema: priorizar quem está pior | — | não documentada | — | Sem base encontrada. |
| Tema: a cópia do teletransporte seria você | — | não aplicável | — | Debate com conceitos modernos que não se projetam sobre o autor. |
| Tema: elétrons existem (realismo científico) | — | não aplicável | — | Debate com conceitos modernos que não se projetam sobre o autor. |
| Tema: gosto se discute | +1 | explícita | *Sobre a Verdadeira Religião* 32.59 | A beleza é unidade, número e ordem: tem medida objetiva. |
| Tema: sentir dor basta para contar moralmente | -1 | explícita | *A Cidade de Deus* I.20 | Não há comunidade de direitos com os animais. |

Cobertura: **11 de 12** afirmações e 2 de 6 temas.

---

## Tomás de Aquino
<a id="aquino"></a>

**Recorte:** a *Suma Teológica*. **Fontes gerais:** SEP `aquinas`, `aquinas-moral-political`, `natural-law-ethics`; *Suma Teológica* (*ST*), *Suma contra os Gentios*.

| Afirmação ou tema | Posição | Estado | Fonte | Justificativa |
|---|---:|---|---|---|
| 1. Tudo é físico | -1 | explícita | *ST* I, q.75, a.2 | A alma racional é subsistente e incorpórea, e Deus é imaterial. |
| 2. Nossas escolhas são livres | +1 | explícita | *ST* I, q.83, a.1 | Sem livre-arbítrio, conselhos, prêmios e castigos seriam inúteis. |
| 3. Dá para saber coisas só pensando | -0,5 | explícita | *ST* I, q.84, a.6 | Todo conhecimento começa pelos sentidos, embora alguns princípios sejam evidentes por si. |
| 4. A verdade não depende de nós | +1 | explícita | *ST* I, q.16 | A verdade é a adequação do intelecto à coisa. |
| 5. É possível ter certeza | +1 | explícita | *ST* I-II, q.94, a.2 | Os primeiros princípios são evidentes por si mesmos. |
| 6. Existe uma realidade divina | +1 | explícita | *ST* I, q.2, a.3 | As cinco vias demonstram que Deus existe. |
| 7. Há certo e errado para todos | +1 | explícita | *ST* I-II, q.94, a.4 | A lei natural é a mesma para todos nos primeiros princípios. |
| 8. O que importa é o resultado | -1 | explícita | *ST* II-II, q.110, a.3 | A mentira é má em si; não se faz o mal para que venha o bem. |
| 9. Prazer é o centro da vida boa | -1 | explícita | *ST* I-II, q.2, a.6 | A felicidade não consiste no prazer. |
| 10. O indivíduo vem antes do grupo | -0,5 | explícita | *ST* I-II, q.90, a.2 | A lei se ordena ao bem comum. |
| 11. O sentido da vida é criado por nós | -1 | explícita | *ST* I-II, q.1–3 | O fim último do ser humano é Deus. |
| 12. As instituições precisam mudar | -0,5 | explícita | *ST* I-II, q.97, a.2 | A lei humana não deve ser mudada sem um ganho grande, porque o costume dá força à lei. |
| Tema: tudo tem uma causa | -0,5 | explícita | *ST* I, q.22, a.4; q.115, a.6 | A providência não impõe necessidade a tudo: há causas contingentes. |
| Tema: priorizar quem está pior | +0,5 | explícita | *ST* II-II, q.66, a.7 | Em necessidade urgente, os bens se tornam comuns. |
| Tema: a cópia do teletransporte seria você | — | não aplicável | — | Debate com conceitos modernos que não se projetam sobre o autor. |
| Tema: elétrons existem (realismo científico) | — | não aplicável | — | Debate com conceitos modernos que não se projetam sobre o autor. |
| Tema: gosto se discute | +0,5 | explícita | *ST* I, q.5, a.4, ad 1; q.39, a.8 | O belo tem condições objetivas: integridade, proporção e clareza. |
| Tema: sentir dor basta para contar moralmente | -1 | explícita | *Suma contra os Gentios* III.112 | Não há deveres diretos para com os animais; a crueldade importa porque pode endurecer contra os homens. |

Cobertura: **12 de 12** afirmações e 4 de 6 temas.

---

## Maquiavel
<a id="maquiavel"></a>

**Recorte:** *O Príncipe* e os *Discursos*. **Fontes gerais:** SEP `machiavelli`; *O Príncipe*, *Discursos sobre a Primeira Década de Tito Lívio*.

| Afirmação ou tema | Posição | Estado | Fonte | Justificativa |
|---|---:|---|---|---|
| 1. Tudo é físico | — | não documentada | — | Sem base encontrada. Maquiavel copiou à mão o *De rerum natura* de Lucrécio (Vaticano, ms. Rossi 884, identificado por S. Bertelli em 1961); A. Brown, *The Return of Lucretius to Renaissance Florence* (2010), vê influência dele no seu ceticismo, mas Maquiavel nunca cita Lucrécio pelo nome. Isso mostra interesse, não uma posição. |
| 2. Nossas escolhas são livres | +0,5 | explícita | *O Príncipe* 25 | A fortuna é árbitra de metade das nossas ações, "para que o nosso livre-arbítrio não se extinga". |
| 3. Dá para saber coisas só pensando | -0,5 | reconstruída | *O Príncipe*, dedicatória e cap. 15 | Escreve a partir da experiência e da história, buscando a "verdade efetiva da coisa". |
| 4. A verdade não depende de nós | +0,5 | reconstruída | *O Príncipe* 15 | Prefere seguir "a verdade efetiva da coisa" (*verità effettuale*) a "imaginação" dela: há um modo como as coisas são, que não depende do que gostaríamos. A passagem é sobre política, não uma teoria da verdade; por isso só +0,5. |
| 5. É possível ter certeza | — | não documentada | — | Sem base encontrada. *O Príncipe* 21 diz que nenhum Estado pode tomar decisões sempre seguras, mas isso é sobre risco na ação, não sobre conhecimento. |
| 6. Existe uma realidade divina | 0 | disputada | *Discursos* I.11–15; *O Príncipe* 26 | Valoriza a religião pela utilidade política e critica a Igreja; os intérpretes divergem entre um Maquiavel cristão e um pagão ou descrente. |
| 7. Há certo e errado para todos | -0,5 | reconstruída | *O Príncipe* 15, 18 | O príncipe precisa aprender a poder não ser bom; o que parece virtude pode arruiná-lo. |
| 8. O que importa é o resultado | +1 | explícita | *O Príncipe* 18 | Nas ações dos príncipes "se olha o resultado". |
| 9. Prazer é o centro da vida boa | — | não documentada | — | Sem base encontrada. |
| 10. O indivíduo vem antes do grupo | -0,5 | explícita | *Discursos* II.2 | Não é o bem particular, mas o bem comum que faz as cidades grandes. |
| 11. O sentido da vida é criado por nós | — | não documentada | — | Sem base encontrada. |
| 12. As instituições precisam mudar | 0 | disputada | *O Príncipe* 6; *Discursos* III.1 | Admira os fundadores de novas ordens, mas a renovação que defende é uma volta aos princípios originais. |
| Tema: tudo tem uma causa | -0,5 | reconstruída | *O Príncipe* 25 | Rejeita a opinião de que "as coisas do mundo" são tão governadas pela fortuna e por Deus que a prudência não pode corrigi-las: a fortuna é árbitra de metade das nossas ações e deixa a outra metade a nós. Fala de fortuna, não de causas no sentido moderno; por isso reconstruída e só -0,5. |
| Tema: priorizar quem está pior | — | não documentada | — | Sem base encontrada. |
| Tema: a cópia do teletransporte seria você | — | não aplicável | — | Debate com conceitos modernos que não se projetam sobre o autor. |
| Tema: elétrons existem (realismo científico) | — | não aplicável | — | Debate com conceitos modernos que não se projetam sobre o autor. |
| Tema: gosto se discute | — | não documentada | — | Sem base encontrada. |
| Tema: sentir dor basta para contar moralmente | — | não documentada | — | Sem base encontrada. |

Cobertura: **8 de 12** afirmações e 1 de 6 temas.

---

## Montaigne
<a id="montaigne"></a>

**Recorte:** os *Ensaios* (edição de 1595). **Fontes gerais:** SEP `montaigne`; IEP `montaign`; *Ensaios* (I.20, I.23, I.31, II.11, II.12, III.8, III.10, III.13).

| Afirmação ou tema | Posição | Estado | Fonte | Justificativa |
|---|---:|---|---|---|
| 1. Tudo é físico | 0 | explícita | *Ensaios* II.12 | Expõe as opiniões dos filósofos sobre a alma e não decide entre elas. |
| 2. Nossas escolhas são livres | — | não documentada | — | Sem base encontrada. |
| 3. Dá para saber coisas só pensando | -0,5 | reconstruída | *Ensaios* II.12; III.13 | Ataca a pretensão da razão e prefere a experiência, sem confiar plenamente nos sentidos. |
| 4. A verdade não depende de nós | +0,5 | disputada | *Ensaios* III.8; I.23 | A verdade existe, mas "possuí-la pertence a um poder maior"; ao mesmo tempo, o costume molda quase tudo o que julgamos. |
| 5. É possível ter certeza | -1 | explícita | *Ensaios* II.12 | "Que sei eu?": nenhuma certeza resiste ao exame. |
| 6. Existe uma realidade divina | +0,5 | disputada | *Ensaios* II.12 | Professa a fé católica sem apoio da razão (fideísmo); alguns leitores o veem como cético também nisso. |
| 7. Há certo e errado para todos | -0,5 | disputada | *Ensaios* I.23, I.31; II.11 | Cada um chama de bárbaro o que não é costume seu; mas condena a crueldade como vício extremo. |
| 8. O que importa é o resultado | — | não documentada | — | Sem base encontrada. |
| 9. Prazer é o centro da vida boa | +0,5 | explícita | *Ensaios* I.20; III.13 | Todas as opiniões do mundo concordam que o prazer é o nosso objetivo. |
| 10. O indivíduo vem antes do grupo | +0,5 | explícita | *Ensaios* I.39; III.10 | Empreste-se aos outros, mas só se dê a si mesmo. |
| 11. O sentido da vida é criado por nós | — | não documentada | — | Sem base encontrada. |
| 12. As instituições precisam mudar | -1 | explícita | *Ensaios* I.23 | Desaconselha mudar as leis recebidas: o mal da mudança costuma ser maior que o ganho. |
| Tema: tudo tem uma causa | — | não documentada | — | Sem base encontrada. |
| Tema: priorizar quem está pior | — | não documentada | — | Sem base encontrada. |
| Tema: a cópia do teletransporte seria você | — | não aplicável | — | Debate com conceitos modernos que não se projetam sobre o autor. |
| Tema: elétrons existem (realismo científico) | — | não aplicável | — | Debate com conceitos modernos que não se projetam sobre o autor. |
| Tema: gosto se discute | — | não documentada | — | Sem base encontrada. |
| Tema: sentir dor basta para contar moralmente | +0,5 | explícita | *Ensaios* II.11, II.12 | Diz sentir compaixão pelos animais e condena a crueldade contra eles. |

Cobertura: **9 de 12** afirmações e 1 de 6 temas.

---

## Thomas Hobbes
<a id="hobbes"></a>

**Recorte:** o *Leviatã* (1651). **Fontes gerais:** SEP `hobbes`, `hobbes-moral`; *Leviatã*; *Of Liberty and Necessity* (1654).

| Afirmação ou tema | Posição | Estado | Fonte | Justificativa |
|---|---:|---|---|---|
| 1. Tudo é físico | +1 | explícita | *Leviatã* 46 | Cada parte do universo é corpo; o que não é corpo não é parte do universo. |
| 2. Nossas escolhas são livres | +0,5 | explícita | *Leviatã* 21 | Liberdade é a ausência de impedimentos externos e é compatível com a necessidade. |
| 3. Dá para saber coisas só pensando | 0 | disputada | *Leviatã* 1, 5, 9 | Todas as concepções vêm dos sentidos, mas a ciência é raciocínio a partir de definições, como na geometria. |
| 4. A verdade não depende de nós | -0,5 | explícita | *Leviatã* 4 | Verdadeiro e falso são atributos da fala, não das coisas. |
| 5. É possível ter certeza | +0,5 | reconstruída | *Leviatã* 5, 9 | A ciência dá conhecimento certo das consequências; a prudência baseada na experiência, não. |
| 6. Existe uma realidade divina | +0,5 | disputada | *Leviatã* 12, 31, 34 | Afirma um Deus primeira causa, que concebe como corpóreo; já na época era acusado de ateísmo. |
| 7. Há certo e errado para todos | 0 | disputada | *Leviatã* 6, 15 | Bom e mau são relativos ao desejo de cada um, mas as leis de natureza são imutáveis e eternas. |
| 8. O que importa é o resultado | +0,5 | reconstruída | *Leviatã* 14–15 | As leis de natureza são preceitos da razão para obter a paz e a conservação. |
| 9. Prazer é o centro da vida boa | +0,5 | explícita | *Leviatã* 6, 11 | A felicidade é o sucesso contínuo em obter o que se deseja. |
| 10. O indivíduo vem antes do grupo | 0 | disputada | *Leviatã* 13, 17–18 | Parte de indivíduos iguais e isolados, mas conclui por um soberano absoluto. |
| 11. O sentido da vida é criado por nós | +0,5 | explícita | *Leviatã* 11 | Não existe um fim último nem um bem supremo. |
| 12. As instituições precisam mudar | -1 | explícita | *Leviatã* 29–30 | A rebelião e as doutrinas que enfraquecem o soberano são a doença do Estado. |
| Tema: tudo tem uma causa | +1 | explícita | *Of Liberty and Necessity* | Toda ação tem causas necessárias. |
| Tema: priorizar quem está pior | +0,5 | explícita | *Leviatã* 30 | Quem não pode se sustentar não deve ficar à caridade privada: o Estado deve provê-lo. |
| Tema: a cópia do teletransporte seria você | — | não documentada | — | Sem base encontrada. |
| Tema: elétrons existem (realismo científico) | — | não aplicável | — | Debate com conceitos modernos que não se projetam sobre o autor. |
| Tema: gosto se discute | — | não documentada | — | Sem base encontrada. |
| Tema: sentir dor basta para contar moralmente | -0,5 | reconstruída | *Leviatã* 14 | Não é possível fazer pactos com animais, e sem pacto não há justiça. |

Cobertura: **12 de 12** afirmações e 3 de 6 temas.

---

## René Descartes
<a id="descartes"></a>

**Recorte:** *Discurso do Método*, *Meditações* e cartas. **Fontes gerais:** SEP `descartes`, `descartes-ethics`; *Discurso do Método*, *Meditações*, *Princípios da Filosofia*, cartas a Elisabeth e a Newcastle.

| Afirmação ou tema | Posição | Estado | Fonte | Justificativa |
|---|---:|---|---|---|
| 1. Tudo é físico | -1 | explícita | *Meditações* VI | Mente e corpo são substâncias realmente distintas. |
| 2. Nossas escolhas são livres | +1 | explícita | *Meditações* IV; *Princípios* I.39 | A vontade é livre e, em certo sentido, infinita. |
| 3. Dá para saber coisas só pensando | +1 | explícita | *Meditações* III, V | Ideias inatas, como as de Deus e das figuras geométricas, são conhecidas pela razão. |
| 4. A verdade não depende de nós | +1 | reconstruída | *Meditações* IV; cartas a Mersenne (1630) | O que se percebe clara e distintamente é verdadeiro; as verdades eternas dependem de Deus, não de nós. |
| 5. É possível ter certeza | +1 | explícita | *Meditações* II | "Penso, existo" resiste a qualquer dúvida. |
| 6. Existe uma realidade divina | +1 | explícita | *Meditações* III, V | Prova a existência de Deus por dois argumentos. |
| 7. Há certo e errado para todos | +0,5 | reconstruída | *Discurso* III; carta a Elisabeth, 4/8/1645 | Busca uma moral firme e universal, ainda que provisória. |
| 8. O que importa é o resultado | -0,5 | reconstruída | carta a Elisabeth, 4/8/1645 | O bem supremo é a resolução firme de fazer o melhor; o resultado não depende de nós. |
| 9. Prazer é o centro da vida boa | -0,5 | disputada | cartas a Elisabeth (1645); *As Paixões da Alma* §212 | A virtude é o bem supremo, mas a satisfação e as alegrias das paixões fazem parte da vida feliz. |
| 10. O indivíduo vem antes do grupo | — | não documentada | — | Sem base encontrada. |
| 11. O sentido da vida é criado por nós | — | não documentada | — | Sem base encontrada. |
| 12. As instituições precisam mudar | -1 | explícita | *Discurso* II, III | Obedecer às leis e aos costumes do país; não pretende reformar o Estado. |
| Tema: tudo tem uma causa | 0 | disputada | *Princípios* II.37; I.40–41 | A natureza é mecânica, mas a vontade é livre; ele diz não saber conciliar isso com a providência. |
| Tema: priorizar quem está pior | — | não documentada | — | Sem base encontrada. |
| Tema: a cópia do teletransporte seria você | — | não documentada | — | Sem base encontrada. |
| Tema: elétrons existem (realismo científico) | +1 | explícita | *Princípios* IV.201 | Explica tudo por partículas pequenas demais para serem vistas. |
| Tema: gosto se discute | — | não documentada | — | Sem base encontrada. |
| Tema: sentir dor basta para contar moralmente | -1 | explícita | *Discurso* V; carta a Newcastle, 23/11/1646 | Os animais são autômatos, sem pensamento. |

Cobertura: **10 de 12** afirmações e 3 de 6 temas.

---

## Baruch Espinosa
<a id="espinosa"></a>

**Recorte:** a *Ética* e o *Tratado Teológico-Político*. **Fontes gerais:** SEP `spinoza`, `spinoza-political`; *Ética*; *Tratado Teológico-Político* (TTP).

| Afirmação ou tema | Posição | Estado | Fonte | Justificativa |
|---|---:|---|---|---|
| 1. Tudo é físico | 0 | explícita | *Ética* II, prop. 7 e 13 | Uma única substância com dois atributos, pensamento e extensão; a mente é a ideia do corpo. Não é materialismo nem dualismo. |
| 2. Nossas escolhas são livres | -1 | explícita | *Ética* I, apêndice; II, prop. 35, escólio | Os homens se julgam livres porque ignoram as causas das suas ações. |
| 3. Dá para saber coisas só pensando | +1 | explícita | *Ética* II, prop. 40, escólio 2 | O terceiro gênero de conhecimento, intuitivo e racional, é o mais alto. |
| 4. A verdade não depende de nós | +1 | explícita | *Ética* II, prop. 43 | A verdade é norma de si mesma e do falso. |
| 5. É possível ter certeza | +1 | explícita | *Ética* II, prop. 43 | Quem tem uma ideia verdadeira sabe que a tem e não pode duvidar dela. |
| 6. Existe uma realidade divina | 0 | disputada | *Ética* IV, prefácio; SEP `spinoza` | "Deus, ou seja, a Natureza": lido como panteísmo por uns e como naturalismo ateu por outros. |
| 7. Há certo e errado para todos | 0 | disputada | *Ética* IV, prefácio | Bom e mau são modos de pensar, mas relativos a um modelo comum de natureza humana. |
| 8. O que importa é o resultado | +0,5 | disputada | *Ética* IV, prop. 18, escólio | A virtude é buscar o que é útil a si; é ética da perfeição, não um cálculo de resultados. |
| 9. Prazer é o centro da vida boa | 0 | disputada | *Ética* IV, prop. 41; V, prop. 42 | A alegria é boa em si, mas a beatitude é a própria virtude e o amor intelectual de Deus. |
| 10. O indivíduo vem antes do grupo | 0 | reconstruída | TTP 16, 20; *Ética* IV, prop. 37 | O fim do Estado é a liberdade, e o homem livre busca para os outros o bem que busca para si. |
| 11. O sentido da vida é criado por nós | +0,5 | explícita | *Ética* I, apêndice | A natureza não age em vista de fins; as causas finais são invenção humana. |
| 12. As instituições precisam mudar | 0 | disputada | TTP 16, 18, 20 | Defende liberdade de pensamento e democracia, mas avisa que derrubar governos raramente acaba com a tirania. |
| Tema: tudo tem uma causa | +1 | explícita | *Ética* I, prop. 29 | Nada na natureza é contingente; tudo é determinado. |
| Tema: priorizar quem está pior | — | não documentada | — | Sem base encontrada. |
| Tema: a cópia do teletransporte seria você | — | não documentada | — | Sem base encontrada. |
| Tema: elétrons existem (realismo científico) | — | não documentada | — | Sem base encontrada. |
| Tema: gosto se discute | -0,5 | explícita | *Ética* I, apêndice | Beleza e feiura são modos de imaginar, relativos à nossa constituição. |
| Tema: sentir dor basta para contar moralmente | -1 | explícita | *Ética* IV, prop. 37, escólio 1 | Podemos usar os animais como quisermos; não há laço moral com eles. |

Cobertura: **12 de 12** afirmações e 3 de 6 temas.

---

## John Locke
<a id="locke"></a>

**Recorte:** o *Ensaio sobre o Entendimento Humano* e o *Segundo Tratado*. **Fontes gerais:** SEP `locke`, `locke-political`; *Ensaio* (1689); *Dois Tratados sobre o Governo* (1689); *Alguns Pensamentos sobre a Educação* (1693).

| Afirmação ou tema | Posição | Estado | Fonte | Justificativa |
|---|---:|---|---|---|
| 1. Tudo é físico | 0 | explícita | *Ensaio* IV.3.6 | Não sabemos se a matéria pode pensar; a alma imaterial é só provável. |
| 2. Nossas escolhas são livres | +0,5 | explícita | *Ensaio* II.21.8–27 | Liberdade é o poder de agir conforme se quer; perguntar se a vontade é livre não tem sentido. |
| 3. Dá para saber coisas só pensando | 0 | reconstruída | *Ensaio* I; IV.2–3 | Não há ideias inatas, mas a matemática e a moral podem ser demonstradas comparando ideias. |
| 4. A verdade não depende de nós | +1 | reconstruída | *Ensaio* IV.5 | A verdade é juntar ou separar sinais conforme as coisas concordam ou não. |
| 5. É possível ter certeza | +0,5 | explícita | *Ensaio* IV.2.1 | O conhecimento intuitivo e o demonstrativo são certos; o resto é probabilidade. |
| 6. Existe uma realidade divina | +1 | explícita | *Ensaio* IV.10 | A existência de Deus pode ser demonstrada. |
| 7. Há certo e errado para todos | +1 | explícita | *Segundo Tratado* §6; *Ensaio* IV.3.18 | A lei de natureza obriga a todos; a moral é demonstrável. |
| 8. O que importa é o resultado | -0,5 | reconstruída | *Segundo Tratado* §6 | Os deveres vêm da lei de natureza dada por Deus. |
| 9. Prazer é o centro da vida boa | +0,5 | explícita | *Ensaio* II.21.42 | A felicidade, em toda a sua extensão, é o maior prazer de que somos capazes. |
| 10. O indivíduo vem antes do grupo | +1 | explícita | *Segundo Tratado* §§4, 95 | Os homens são por natureza livres e iguais; o governo vem do consentimento deles. |
| 11. O sentido da vida é criado por nós | -0,5 | reconstruída | *Segundo Tratado* §6 | Somos obra de Deus e feitos para durar enquanto Ele quiser. |
| 12. As instituições precisam mudar | +0,5 | explícita | *Segundo Tratado* §§222–243 | O povo tem direito de resistir e de mudar um governo que trai a confiança. |
| Tema: tudo tem uma causa | — | não documentada | — | Sem base encontrada. |
| Tema: priorizar quem está pior | 0 | disputada | *Segundo Tratado* §27; *Primeiro Tratado* §42 | Defende a propriedade pelo trabalho, mas o necessitado tem direito ao excedente alheio. |
| Tema: a cópia do teletransporte seria você | +0,5 | reconstruída | *Ensaio* II.27.9–16 | A pessoa vai até onde vai a consciência (o príncipe e o sapateiro); o corpo não decide. |
| Tema: elétrons existem (realismo científico) | 0 | disputada | *Ensaio* IV.3.25–26 | Aceita corpúsculos invisíveis, mas acha que suas essências reais nos são inacessíveis. |
| Tema: gosto se discute | — | não documentada | — | Sem base encontrada. |
| Tema: sentir dor basta para contar moralmente | -0,5 | explícita | *Alguns Pensamentos sobre a Educação* §116 | A crueldade com animais é má porque endurece as crianças contra os homens. |

Cobertura: **12 de 12** afirmações e 4 de 6 temas.

---

## David Hume
<a id="hume"></a>

**Recorte:** *Tratado*, *Investigações* e *Ensaios*. **Fontes gerais:** SEP `hume`, `hume-religion`, `hume-freewill`; *Tratado da Natureza Humana*; *Investigação sobre o Entendimento Humano*; *Investigação sobre os Princípios da Moral*; *Diálogos sobre a Religião Natural*; *Ensaios*.

| Afirmação ou tema | Posição | Estado | Fonte | Justificativa |
|---|---:|---|---|---|
| 1. Tudo é físico | 0 | explícita | *Tratado* 1.4.5–6 | A questão da substância da alma, material ou imaterial, é ininteligível; o eu é um feixe de percepções. |
| 2. Nossas escolhas são livres | +0,5 | explícita | *Investigação* VIII.23 | Liberdade é o poder de agir ou não conforme a vontade, e é compatível com a necessidade. |
| 3. Dá para saber coisas só pensando | 0 | reconstruída | *Investigação* IV.1 | A matemática (relações de ideias) se conhece só pensando; os fatos, só pela experiência. |
| 4. A verdade não depende de nós | +0,5 | reconstruída | *Tratado* 3.1.1 | A verdade é a concordância com relações reais de ideias ou com a existência real. |
| 5. É possível ter certeza | -0,5 | explícita | *Investigação* XII | Defende um ceticismo "mitigado": a razão não justifica a indução, mas a natureza nos faz crer. |
| 6. Existe uma realidade divina | -0,5 | disputada | *Diálogos* X–XII; SEP `hume-religion` | Critica os argumentos teístas, mas nunca se declarou ateu. |
| 7. Há certo e errado para todos | +0,5 | disputada | *Investigação sobre os Princípios da Moral*, "Um Diálogo" | A moral vem do sentimento, mas os princípios de aprovação são comuns à natureza humana. |
| 8. O que importa é o resultado | +0,5 | explícita | *Investigação sobre os Princípios da Moral* V | A utilidade é uma das principais fontes da aprovação moral. |
| 9. Prazer é o centro da vida boa | — | não documentada | — | Sem base encontrada. |
| 10. O indivíduo vem antes do grupo | — | não documentada | — | Sem base encontrada. |
| 11. O sentido da vida é criado por nós | — | não documentada | — | Sem base encontrada. |
| 12. As instituições precisam mudar | -0,5 | explícita | "Ideia de uma República Perfeita" (1777) | Um governo estabelecido tem uma vantagem infinita, mas o ensaio desenha uma reforma. |
| Tema: tudo tem uma causa | +1 | explícita | *Investigação* VIII; *Tratado* 2.3.1–2 | Doutrina da necessidade: as ações seguem dos motivos como os efeitos das causas. |
| Tema: priorizar quem está pior | -0,5 | explícita | *Investigação sobre os Princípios da Moral* III.2 | A igualdade perfeita de posses é impraticável e destrutiva. |
| Tema: a cópia do teletransporte seria você | +0,5 | disputada | *Tratado* 1.4.6; Parfit, *Reasons and Persons*, ap. J | A identidade pessoal é uma "ficção"; Parfit lê Hume como precursor da sua visão, mas a projeção é discutível. |
| Tema: elétrons existem (realismo científico) | — | não aplicável | — | Debate com conceitos modernos que não se projetam sobre o autor. |
| Tema: gosto se discute | +0,5 | explícita | "Do Padrão do Gosto" (1757) | Há um padrão do gosto, fixado pelo veredito de críticos qualificados. |
| Tema: sentir dor basta para contar moralmente | — | não documentada | — | Sem base encontrada. |

Cobertura: **9 de 12** afirmações e 4 de 6 temas.

---

## Jean-Jacques Rousseau
<a id="rousseau"></a>

**Recorte:** os *Discursos*, o *Contrato Social* e o *Emílio*. **Fontes gerais:** SEP `rousseau`; *Discurso sobre a Desigualdade* (1755); *Do Contrato Social* (1762); *Emílio* (1762); *Carta a Voltaire* (1756).

| Afirmação ou tema | Posição | Estado | Fonte | Justificativa |
|---|---:|---|---|---|
| 1. Tudo é físico | -0,5 | disputada | *Emílio* IV, "Profissão de fé do vigário saboiano" | O vigário defende duas substâncias, mas é um personagem; Rousseau não apresenta isso como tese sistemática. |
| 2. Nossas escolhas são livres | +1 | explícita | *Discurso sobre a Desigualdade* I | O ser humano se distingue dos animais por ser um agente livre. |
| 3. Dá para saber coisas só pensando | -0,5 | reconstruída | *Emílio* II–III | A educação começa pelos sentidos e pela experiência; a consciência moral é sentimento, não raciocínio. |
| 4. A verdade não depende de nós | +0,5 | reconstruída | *Emílio* IV | O vigário busca verdades que se impõem à boa-fé de qualquer um. |
| 5. É possível ter certeza | — | não documentada | — | Sem base encontrada. |
| 6. Existe uma realidade divina | +1 | explícita | *Carta a Voltaire* (1756); *Emílio* IV | Defende a providência e um Deus criador. |
| 7. Há certo e errado para todos | +1 | explícita | *Emílio* IV | Há no fundo das almas um princípio inato de justiça e de virtude. |
| 8. O que importa é o resultado | -0,5 | reconstruída | *Emílio* IV | A consciência julga as ações pelo bem e pelo mal, não pelo proveito. |
| 9. Prazer é o centro da vida boa | — | não documentada | — | Sem base encontrada. |
| 10. O indivíduo vem antes do grupo | -1 | explícita | *Contrato Social* I.6–7 | Cada um se entrega inteiramente à comunidade; quem recusar a vontade geral será forçado a ser livre. |
| 11. O sentido da vida é criado por nós | — | não documentada | — | Sem base encontrada. |
| 12. As instituições precisam mudar | +0,5 | disputada | *Contrato Social* II.8; *Discurso sobre a Desigualdade* | A crítica às instituições é radical, mas ele mesmo acha que povos já formados raramente suportam reformas profundas. |
| Tema: tudo tem uma causa | — | não documentada | — | Sem base encontrada. |
| Tema: priorizar quem está pior | +0,5 | explícita | *Contrato Social* II.11 | A legislação deve sempre tender a manter a igualdade. |
| Tema: a cópia do teletransporte seria você | — | não documentada | — | Sem base encontrada. |
| Tema: elétrons existem (realismo científico) | — | não documentada | — | Sem base encontrada. |
| Tema: gosto se discute | — | não documentada | — | Sem base encontrada. |
| Tema: sentir dor basta para contar moralmente | +0,5 | explícita | *Discurso sobre a Desigualdade*, prefácio | Os animais são sensíveis e por isso participam do direito natural: não devem ser maltratados sem necessidade. |

Cobertura: **9 de 12** afirmações e 2 de 6 temas.

---

## Immanuel Kant
<a id="kant"></a>

**Recorte:** as três *Críticas*, a *Fundamentação* e a *Metafísica dos Costumes*. **Fontes gerais:** SEP `kant`, `kant-moral`, `kant-transcendental-idealism`; *Crítica da Razão Pura* (CRP); *Fundamentação* (1785); *Crítica da Razão Prática* (CRPr); *Crítica do Juízo* (CJ); *Metafísica dos Costumes* (MC).

| Afirmação ou tema | Posição | Estado | Fonte | Justificativa |
|---|---:|---|---|---|
| 1. Tudo é físico | -0,5 | reconstruída | CRP B420; Paralogismos | Rejeita o materialismo, mas também a prova de uma alma imaterial. |
| 2. Nossas escolhas são livres | +1 | explícita | CRPr 5:30; *Fundamentação* III | Deves, logo podes: a lei moral pressupõe a liberdade. |
| 3. Dá para saber coisas só pensando | +1 | explícita | CRP B1–B18 | Há conhecimento sintético *a priori*, como na matemática. |
| 4. A verdade não depende de nós | 0 | disputada | CRP Bxvi–xviii | Os objetos se regulam pelo nosso conhecimento (idealismo transcendental), mas a verdade empírica é objetiva para todos. |
| 5. É possível ter certeza | +0,5 | reconstruída | CRP, Prefácio B; Dialética | Há certeza apodítica na matemática e nos princípios, mas não sobre as coisas em si. |
| 6. Existe uma realidade divina | +0,5 | explícita | CRPr 5:124–132; CRP A592 | Deus é um postulado da razão prática, não um objeto de prova teórica. |
| 7. Há certo e errado para todos | +1 | explícita | *Fundamentação* 4:389, 4:421 | A lei moral vale para todo ser racional. |
| 8. O que importa é o resultado | -1 | explícita | *Fundamentação* 4:394 | A boa vontade é boa em si, mesmo que não alcance nada. |
| 9. Prazer é o centro da vida boa | -1 | explícita | *Fundamentação* 4:393; CRPr 5:110 | Mais que ser feliz, importa ser digno de ser feliz. |
| 10. O indivíduo vem antes do grupo | +0,5 | reconstruída | *Fundamentação* 4:434–436 | Cada pessoa tem dignidade e é fim em si mesma; o direito protege a liberdade de cada um. |
| 11. O sentido da vida é criado por nós | -0,5 | reconstruída | CRPr 5:110–113 | O sumo bem é um fim necessário que a razão nos dá, não um sentido escolhido. |
| 12. As instituições precisam mudar | 0 | disputada | MC 6:320; *O Conflito das Faculdades* (1798) | Nega o direito de revolução, mas vê na Revolução Francesa um sinal de progresso moral. |
| Tema: tudo tem uma causa | +1 | explícita | CRP A189/B232 | No mundo dos fenômenos, tudo o que acontece tem uma causa (a Segunda Analogia). |
| Tema: priorizar quem está pior | +0,5 | explícita | MC 6:326 | O Estado pode cobrar impostos para sustentar quem não consegue se manter. |
| Tema: a cópia do teletransporte seria você | — | não documentada | — | Sem base encontrada. |
| Tema: elétrons existem (realismo científico) | — | não documentada | — | Sem base encontrada. |
| Tema: gosto se discute | +0,5 | explícita | CJ §§7–8, 33 | O juízo de gosto exige concordância de todos, mas não se prova por conceitos. |
| Tema: sentir dor basta para contar moralmente | -1 | explícita | MC 6:442–443 | Só há deveres para com seres racionais; a crueldade com animais é errada por embrutecer quem a pratica. |

Cobertura: **12 de 12** afirmações e 4 de 6 temas.

---

## Edmund Burke
<a id="burke"></a>

**Recorte:** as *Reflexões sobre a Revolução na França* (1790). **Fontes gerais:** SEP `burke`; *Uma Investigação sobre o Sublime e o Belo* (1757); *Reflexões* (1790); *Pensamentos e Detalhes sobre a Escassez* (1795).

| Afirmação ou tema | Posição | Estado | Fonte | Justificativa |
|---|---:|---|---|---|
| 1. Tudo é físico | — | não documentada | — | Sem base encontrada. |
| 2. Nossas escolhas são livres | — | não documentada | — | Sem base encontrada. |
| 3. Dá para saber coisas só pensando | -0,5 | reconstruída | *Reflexões* | Prefere a experiência acumulada (o "preconceito") a direitos deduzidos por pura razão. |
| 4. A verdade não depende de nós | — | não documentada | — | Sem base encontrada. |
| 5. É possível ter certeza | -0,5 | reconstruída | *Reflexões* | Desconfia das certezas da razão abstrata aplicadas à política. |
| 6. Existe uma realidade divina | +1 | explícita | *Reflexões* | O homem é por constituição um animal religioso, e a religião é a base da sociedade civil. |
| 7. Há certo e errado para todos | +0,5 | explícita | discursos no julgamento de Warren Hastings (1788) | Invoca leis eternas de justiça que valem em qualquer lugar. |
| 8. O que importa é o resultado | 0 | disputada | *Reflexões*; P. Stanlis, *Edmund Burke and the Natural Law* (1958) | Julga as instituições pela prudência e pelas consequências na circunstância; leitores do século XIX o leram como utilitarista, e Stanlis, como defensor da lei natural. |
| 9. Prazer é o centro da vida boa | — | não documentada | — | Sem base encontrada. |
| 10. O indivíduo vem antes do grupo | -1 | explícita | *Reflexões* | A sociedade é uma parceria entre mortos, vivos e quem vai nascer; o afeto começa no "pequeno pelotão". |
| 11. O sentido da vida é criado por nós | -0,5 | reconstruída | *Reflexões* | Cada sociedade é uma cláusula do "grande contrato primitivo da sociedade eterna", que liga o visível ao invisível segundo uma ordem que não escolhemos. Ele não discute o sentido da vida diretamente; por isso -0,5. |
| 12. As instituições precisam mudar | -1 | explícita | *Reflexões* | Defende a reforma gradual e a preservação da herança contra a ruptura revolucionária. |
| Tema: tudo tem uma causa | — | não documentada | — | Sem base encontrada. |
| Tema: priorizar quem está pior | -0,5 | explícita | *Pensamentos e Detalhes sobre a Escassez* (1795) | O governo não deve socorrer os pobres com intervenções no mercado. |
| Tema: a cópia do teletransporte seria você | — | não documentada | — | Sem base encontrada. |
| Tema: elétrons existem (realismo científico) | — | não documentada | — | Sem base encontrada. |
| Tema: gosto se discute | +0,5 | explícita | *Investigação sobre o Sublime e o Belo*, introdução | Os princípios do gosto são os mesmos em todos os seres humanos. |
| Tema: sentir dor basta para contar moralmente | — | não documentada | — | Sem base encontrada. |

Cobertura: **8 de 12** afirmações e 2 de 6 temas.

---

## Jeremy Bentham
<a id="bentham"></a>

**Recorte:** a *Introdução aos Princípios da Moral e da Legislação* e os escritos de reforma. **Fontes gerais:** SEP `bentham`; *Um Fragmento sobre o Governo* (1776); *Introdução aos Princípios da Moral e da Legislação* (IPML, 1789); *The Rationale of Reward* (1825); *Plan of Parliamentary Reform* (1817).

| Afirmação ou tema | Posição | Estado | Fonte | Justificativa |
|---|---:|---|---|---|
| 1. Tudo é físico | +0,5 | reconstruída | SEP `bentham` | Só corpos e percepções são entidades reais; o resto é "ficção" da linguagem. |
| 2. Nossas escolhas são livres | — | não documentada | — | Sem base encontrada. |
| 3. Dá para saber coisas só pensando | -0,5 | reconstruída | SEP `bentham` | A ciência moral deve ser empírica; o que não se verifica fica de fora. |
| 4. A verdade não depende de nós | — | não documentada | — | Sem base encontrada. |
| 5. É possível ter certeza | — | não documentada | — | Sem base encontrada. |
| 6. Existe uma realidade divina | -0,5 | disputada | SEP `bentham`; *Not Paul, but Jesus* (1823) | Critica a religião e a tira da ciência moral, mas não se declara ateu. |
| 7. Há certo e errado para todos | +0,5 | reconstruída | IPML I | O princípio de utilidade é um padrão único para todos; os "direitos naturais" seriam um disparate. |
| 8. O que importa é o resultado | +1 | explícita | IPML I.2 | Uma ação é aprovada conforme aumente ou diminua a felicidade dos afetados. |
| 9. Prazer é o centro da vida boa | +1 | explícita | IPML I.1 | A natureza nos pôs sob dois senhores: a dor e o prazer. |
| 10. O indivíduo vem antes do grupo | +0,5 | explícita | IPML I.4 | A comunidade é um corpo fictício; o interesse dela é só a soma dos interesses dos seus membros. |
| 11. O sentido da vida é criado por nós | — | não documentada | — | Sem base encontrada. |
| 12. As instituições precisam mudar | +1 | explícita | *Plan of Parliamentary Reform* (1817) | Propõe reformas radicais do Parlamento, do direito e das prisões. |
| Tema: tudo tem uma causa | — | não documentada | — | Sem base encontrada. |
| Tema: priorizar quem está pior | 0 | disputada | *Princípios do Código Civil* | A igualdade aumenta a felicidade total, mas cede quando conflita com a segurança da propriedade. |
| Tema: a cópia do teletransporte seria você | — | não documentada | — | Sem base encontrada. |
| Tema: elétrons existem (realismo científico) | — | não documentada | — | Sem base encontrada. |
| Tema: gosto se discute | -0,5 | explícita | *The Rationale of Reward* (1825) | Preconceito à parte, o jogo de alfinetes vale tanto quanto a poesia, se der o mesmo prazer. |
| Tema: sentir dor basta para contar moralmente | +1 | explícita | IPML 17 | A questão não é se podem raciocinar ou falar, mas se podem sofrer. |

Cobertura: **8 de 12** afirmações e 3 de 6 temas.

---

## G. W. F. Hegel
<a id="hegel"></a>

**Recorte:** a *Fenomenologia do Espírito* e a *Filosofia do Direito*. **Fontes gerais:** SEP `hegel`, `hegel-dialectics`; *Fenomenologia do Espírito* (1807); *Ciência da Lógica*; *Filosofia do Direito* (1820); *Cursos de Estética*.

| Afirmação ou tema | Posição | Estado | Fonte | Justificativa |
|---|---:|---|---|---|
| 1. Tudo é físico | -1 | reconstruída | *Fenomenologia*, prefácio | O verdadeiro é o espírito: a substância é também sujeito (idealismo absoluto). |
| 2. Nossas escolhas são livres | +1 | explícita | *Filosofia do Direito* §4 | A liberdade é a substância da vontade. |
| 3. Dá para saber coisas só pensando | +0,5 | disputada | *Ciência da Lógica*, introdução; *Fenomenologia* | A lógica é pensamento puro, mas a *Fenomenologia* mostra o saber se formando pela experiência da consciência. |
| 4. A verdade não depende de nós | 0 | disputada | *Fenomenologia*, prefácio | "O verdadeiro é o todo": a verdade é absoluta, mas só se alcança como resultado de um processo histórico. |
| 5. É possível ter certeza | +1 | explícita | *Fenomenologia* §808 | O percurso termina no saber absoluto. |
| 6. Existe uma realidade divina | +0,5 | disputada | SEP `hegel` | Deus é o Espírito absoluto; lido como cristão por uns e como panteísta ou humanista por outros. |
| 7. Há certo e errado para todos | 0 | disputada | *Filosofia do Direito* §§142–157 | A vida ética é histórica e própria de cada povo, mas é a realização da liberdade racional. |
| 8. O que importa é o resultado | -0,5 | reconstruída | *Filosofia do Direito* §§118–124 | A ação é julgada também pela intenção e pelo direito subjetivo, não só pela consequência. |
| 9. Prazer é o centro da vida boa | — | não documentada | — | Sem base encontrada. |
| 10. O indivíduo vem antes do grupo | -1 | explícita | *Filosofia do Direito* §258 | O Estado é a efetividade da ideia ética; o dever mais alto do indivíduo é ser membro dele. |
| 11. O sentido da vida é criado por nós | -1 | reconstruída | *Filosofia da História*, introdução | A história é o progresso da consciência da liberdade; o sentido está na razão que a conduz. |
| 12. As instituições precisam mudar | -0,5 | explícita | *Filosofia do Direito*, prefácio | A filosofia chega sempre tarde demais para dizer como o mundo deve ser. |
| Tema: tudo tem uma causa | — | não documentada | — | Sem base encontrada. |
| Tema: priorizar quem está pior | — | não documentada | — | Sem base encontrada. |
| Tema: a cópia do teletransporte seria você | — | não documentada | — | Sem base encontrada. |
| Tema: elétrons existem (realismo científico) | — | não documentada | — | Sem base encontrada. |
| Tema: gosto se discute | +0,5 | reconstruída | *Cursos de Estética*, introdução | A arte é a aparição sensível da Ideia; há critérios para julgá-la. |
| Tema: sentir dor basta para contar moralmente | -1 | reconstruída | *Filosofia do Direito* §§44, 47 | Os animais não têm direito sobre a própria vida; podem ser propriedade. |

Cobertura: **11 de 12** afirmações e 2 de 6 temas.

---

## Arthur Schopenhauer
<a id="schopenhauer"></a>

**Recorte:** *O Mundo como Vontade e Representação* e os ensaios de 1839–1840. **Fontes gerais:** SEP `schopenhauer`; MVR (1818/1844); *Sobre a Liberdade da Vontade* (1839); *Sobre o Fundamento da Moral* (1840); *Parerga e Paralipomena* (1851).

| Afirmação ou tema | Posição | Estado | Fonte | Justificativa |
|---|---:|---|---|---|
| 1. Tudo é físico | -0,5 | reconstruída | MVR I §§1, 18–19 | O mundo é representação, e o que está por trás é a vontade, não a matéria. |
| 2. Nossas escolhas são livres | -1 | explícita | *Sobre a Liberdade da Vontade*, cap. 3 | Podemos fazer o que queremos, mas não querer o que queremos. |
| 3. Dá para saber coisas só pensando | 0 | disputada | MVR I §§3–7 | Aceita as formas *a priori* de Kant, mas dá primazia à intuição sobre o pensamento abstrato. |
| 4. A verdade não depende de nós | -0,5 | reconstruída | MVR I §1 | "O mundo é minha representação": não há objeto sem sujeito. |
| 5. É possível ter certeza | — | não documentada | — | Sem base encontrada. |
| 6. Existe uma realidade divina | -1 | explícita | MVR II, cap. 17; *Parerga* II, "Sobre a Religião" | Rejeita o teísmo; a vontade cega não é um Deus. |
| 7. Há certo e errado para todos | +0,5 | reconstruída | *Sobre o Fundamento da Moral* §16 | A compaixão é a base da moral e vale para qualquer ser que sofre. |
| 8. O que importa é o resultado | — | não documentada | — | Sem base encontrada. |
| 9. Prazer é o centro da vida boa | -1 | explícita | MVR I §58 | A felicidade é só negativa, a cessação de uma dor; a saída é negar a vontade. |
| 10. O indivíduo vem antes do grupo | +0,5 | reconstruída | *Aforismos para a Sabedoria de Vida* V | Só se é livre na solidão; a sociedade exige renúncia. |
| 11. O sentido da vida é criado por nós | — | não documentada | — | Sem base encontrada. |
| 12. As instituições precisam mudar | -0,5 | reconstruída | SEP `schopenhauer` | Vê o Estado como mal necessário para conter o egoísmo; foi hostil à revolução de 1848. |
| Tema: tudo tem uma causa | +1 | explícita | *Sobre a Liberdade da Vontade*, cap. 3 | Toda ação segue necessariamente do caráter e dos motivos. |
| Tema: priorizar quem está pior | — | não documentada | — | Sem base encontrada. |
| Tema: a cópia do teletransporte seria você | — | não documentada | — | Sem base encontrada. |
| Tema: elétrons existem (realismo científico) | — | não documentada | — | Sem base encontrada. |
| Tema: gosto se discute | +0,5 | explícita | MVR I, livro III | A contemplação estética capta as Ideias, e a arte se mede por isso. |
| Tema: sentir dor basta para contar moralmente | +1 | explícita | *Sobre o Fundamento da Moral* §19 | A compaixão se estende aos animais; maltratá-los é cruel e errado. |

Cobertura: **9 de 12** afirmações e 3 de 6 temas.

---

## John Stuart Mill
<a id="mill"></a>

**Recorte:** *Sistema de Lógica*, *Sobre a Liberdade* e *Utilitarismo*. **Fontes gerais:** SEP `mill`, `mill-moral-political`; *Sistema de Lógica* (1843); *Princípios de Economia Política* (1848); *Sobre a Liberdade* (1859); *Utilitarismo* (1861); *Exame da Filosofia de Hamilton* (1865); *Três Ensaios sobre Religião* (1874).

| Afirmação ou tema | Posição | Estado | Fonte | Justificativa |
|---|---:|---|---|---|
| 1. Tudo é físico | 0 | reconstruída | *Exame da Filosofia de Hamilton*, cap. 11–12 | A matéria é a "possibilidade permanente de sensação": fenomenalismo, não materialismo nem dualismo. |
| 2. Nossas escolhas são livres | +0,5 | explícita | *Sistema de Lógica* VI.2 | As ações são causadas, mas isso não é fatalismo: podemos mudar o próprio caráter. |
| 3. Dá para saber coisas só pensando | -1 | explícita | *Sistema de Lógica* II.5–6 | Até a matemática vem de generalizações da experiência. |
| 4. A verdade não depende de nós | +0,5 | reconstruída | *Sistema de Lógica* I.5 | As proposições afirmam fatos sobre o mundo. |
| 5. É possível ter certeza | -0,5 | explícita | *Sobre a Liberdade* 2 | Nunca podemos ter certeza de que uma opinião é falsa; somos falíveis. |
| 6. Existe uma realidade divina | 0 | disputada | *Três Ensaios sobre Religião*, "Teísmo" | Acha provável um criador inteligente, mas não onipotente, e recomenda um ceticismo racional. |
| 7. Há certo e errado para todos | +0,5 | reconstruída | *Utilitarismo* 1, 4 | O princípio de utilidade é o primeiro princípio da moral para todos. |
| 8. O que importa é o resultado | +1 | explícita | *Utilitarismo* 2 | As ações são certas na medida em que promovem a felicidade. |
| 9. Prazer é o centro da vida boa | +0,5 | explícita | *Utilitarismo* 2 | A felicidade é prazer, mas há prazeres superiores. |
| 10. O indivíduo vem antes do grupo | +1 | explícita | *Sobre a Liberdade* 1 | Sobre si mesmo, o indivíduo é soberano. |
| 11. O sentido da vida é criado por nós | +0,5 | reconstruída | *Sobre a Liberdade* 3 | Quem deixa o mundo escolher seu plano de vida só precisa da faculdade de imitação. |
| 12. As instituições precisam mudar | +0,5 | explícita | *A Sujeição das Mulheres* (1869) | Defende mudanças profundas nas leis sobre as mulheres. |
| Tema: tudo tem uma causa | +1 | explícita | *Sistema de Lógica* VI.2 | Doutrina da necessidade: as ações seguem dos motivos e do caráter. |
| Tema: priorizar quem está pior | +0,5 | reconstruída | *Princípios de Economia Política* II.2 | Defende limitar as heranças; no fim da vida simpatizava com reformas socialistas. |
| Tema: a cópia do teletransporte seria você | — | não documentada | — | Sem base encontrada. |
| Tema: elétrons existem (realismo científico) | — | não documentada | — | Sem base encontrada. |
| Tema: gosto se discute | — | não documentada | — | Sem base encontrada. |
| Tema: sentir dor basta para contar moralmente | +1 | explícita | *Utilitarismo* 2; "Whewell on Moral Philosophy" (1852) | A felicidade de toda a criação senciente conta. |

Cobertura: **12 de 12** afirmações e 3 de 6 temas.

---

## Søren Kierkegaard
<a id="kierkegaard"></a>

**Recorte:** as obras pseudônimas de 1843–1849. **Fontes gerais:** SEP `kierkegaard`; *Ou-Ou* (1843); *Temor e Tremor* (1843); *Migalhas Filosóficas* (1844); *O Conceito de Angústia* (1844); *Pós-escrito* (1846); *A Doença para a Morte* (1849).

As obras são de pseudônimos que nem sempre falam por Kierkegaard (SEP). As posições abaixo seguem as teses que os intérpretes costumam atribuir a ele.

| Afirmação ou tema | Posição | Estado | Fonte | Justificativa |
|---|---:|---|---|---|
| 1. Tudo é físico | -0,5 | reconstruída | *A Doença para a Morte* I.A | O ser humano é espírito, uma relação que se relaciona consigo mesma. |
| 2. Nossas escolhas são livres | +1 | explícita | *O Conceito de Angústia* | A angústia é a vertigem da liberdade diante das possibilidades. |
| 3. Dá para saber coisas só pensando | — | não documentada | — | Sem base encontrada. |
| 4. A verdade não depende de nós | 0 | disputada | *Pós-escrito*, "A verdade é a subjetividade" | A verdade objetiva existe, mas a que importa para a existência é a apropriada subjetivamente. |
| 5. É possível ter certeza | -0,5 | explícita | *Pós-escrito* | A fé se mantém na incerteza objetiva. |
| 6. Existe uma realidade divina | +1 | explícita | *Temor e Tremor* | A fé em Deus é o mais alto, acima da ética. |
| 7. Há certo e errado para todos | +0,5 | disputada | *Temor e Tremor*, Problema I | A ética é "o universal", mas a fé pode suspendê-la (Abraão). |
| 8. O que importa é o resultado | -0,5 | reconstruída | *As Obras do Amor* (1847) | O amor ao próximo é um dever, independente do retorno. |
| 9. Prazer é o centro da vida boa | -1 | reconstruída | *Ou-Ou* | A vida estética, do prazer, acaba em desespero. |
| 10. O indivíduo vem antes do grupo | +1 | explícita | *O Ponto de Vista da Minha Obra*, "Aquele Indivíduo" | A multidão é a inverdade; a verdade está no indivíduo. |
| 11. O sentido da vida é criado por nós | 0 | disputada | *A Doença para a Morte* | O eu é uma tarefa a assumir, mas diante de Deus. |
| 12. As instituições precisam mudar | — | não documentada | — | Sem base encontrada. |
| Tema: tudo tem uma causa | -1 | explícita | *Migalhas Filosóficas*, Interlúdio | Tudo o que vem a existir vem por liberdade, não por necessidade. |
| Tema: priorizar quem está pior | — | não documentada | — | Sem base encontrada. |
| Tema: a cópia do teletransporte seria você | — | não documentada | — | Sem base encontrada. |
| Tema: elétrons existem (realismo científico) | — | não documentada | — | Sem base encontrada. |
| Tema: gosto se discute | — | não documentada | — | Sem base encontrada. |
| Tema: sentir dor basta para contar moralmente | — | não documentada | — | Sem base encontrada. |

Cobertura: **10 de 12** afirmações e 1 de 6 temas.

---

## Karl Marx
<a id="marx"></a>

**Recorte:** da *Ideologia Alemã* (1846) ao *Capital*. **Fontes gerais:** SEP `marx`; *Teses sobre Feuerbach* (1845); *A Ideologia Alemã* (1846); *Manifesto* (1848); *O 18 de Brumário* (1852); *Crítica do Programa de Gotha* (1875).

| Afirmação ou tema | Posição | Estado | Fonte | Justificativa |
|---|---:|---|---|---|
| 1. Tudo é físico | +1 | reconstruída | *A Ideologia Alemã*; *O Capital*, posfácio de 1873 | O ideal é o material transposto para a cabeça humana. |
| 2. Nossas escolhas são livres | 0 | explícita | *O 18 de Brumário* I | Os homens fazem a história, mas em circunstâncias que não escolheram. |
| 3. Dá para saber coisas só pensando | -0,5 | reconstruída | *A Ideologia Alemã* | A consciência nasce da vida material, não do pensamento puro. |
| 4. A verdade não depende de nós | -0,5 | disputada | *Teses sobre Feuerbach* II | A verdade de um pensamento se prova na prática; os intérpretes divergem sobre o quanto isso é pragmatismo. |
| 5. É possível ter certeza | — | não documentada | — | Sem base encontrada. |
| 6. Existe uma realidade divina | -1 | explícita | *Crítica da Filosofia do Direito de Hegel*, introdução (1844) | A religião é o ópio do povo; a crítica da religião é a premissa de toda crítica. |
| 7. Há certo e errado para todos | -0,5 | disputada | *A Ideologia Alemã*; *O Capital* I | A moral é ideologia de classe, mas a crítica à exploração tem força moral; o debate é antigo. |
| 8. O que importa é o resultado | — | não documentada | — | Sem base encontrada. |
| 9. Prazer é o centro da vida boa | — | não documentada | — | Sem base encontrada. |
| 10. O indivíduo vem antes do grupo | -1 | explícita | *Teses sobre Feuerbach* VI | A essência humana é o conjunto das relações sociais. |
| 11. O sentido da vida é criado por nós | — | não documentada | — | Sem base encontrada. |
| 12. As instituições precisam mudar | +1 | explícita | *Teses sobre Feuerbach* XI | O que importa é transformar o mundo. |
| Tema: tudo tem uma causa | +0,5 | disputada | *Contribuição à Crítica da Economia Política*, prefácio (1859) | As condições materiais determinam a consciência, mas o grau de determinismo da teoria é disputado. |
| Tema: priorizar quem está pior | +0,5 | disputada | *Crítica do Programa de Gotha* | "A cada um segundo suas necessidades", mas critica quem põe a distribuição no centro. |
| Tema: a cópia do teletransporte seria você | — | não documentada | — | Sem base encontrada. |
| Tema: elétrons existem (realismo científico) | — | não documentada | — | Sem base encontrada. |
| Tema: gosto se discute | — | não documentada | — | Sem base encontrada. |
| Tema: sentir dor basta para contar moralmente | — | não documentada | — | Sem base encontrada. |

Cobertura: **8 de 12** afirmações e 2 de 6 temas.

---

## William James
<a id="james"></a>

**Recorte:** dos *Princípios de Psicologia* (1890) ao *Pragmatismo* (1907). **Fontes gerais:** SEP `james`, `pragmatism`, `truth-pragmatic`; "O Dilema do Determinismo" (1884); "A Vontade de Crer" (1896); "O Filósofo Moral e a Vida Moral" (1891); *As Variedades da Experiência Religiosa* (1902); *Pragmatismo* (1907); *Ensaios de Empirismo Radical* (1912).

| Afirmação ou tema | Posição | Estado | Fonte | Justificativa |
|---|---:|---|---|---|
| 1. Tudo é físico | -0,5 | reconstruída | *Ensaios de Empirismo Radical* | A "experiência pura" não é nem mental nem física. |
| 2. Nossas escolhas são livres | +1 | explícita | "O Dilema do Determinismo" | Defende o indeterminismo e o livre-arbítrio. |
| 3. Dá para saber coisas só pensando | -0,5 | reconstruída | *Pragmatismo* II; *Princípios de Psicologia* 28 | Empirista radical, embora admita estruturas da mente que não vêm da experiência. |
| 4. A verdade não depende de nós | -0,5 | disputada | *Pragmatismo* VI | A verdade "acontece" a uma ideia que funciona; ele mantém que ela concorda com a realidade, o que gera leituras diferentes. |
| 5. É possível ter certeza | -0,5 | explícita | "A Vontade de Crer" V | Como empirista, não admite certeza infalível. |
| 6. Existe uma realidade divina | +0,5 | explícita | *Variedades*, conclusão | Há um "algo mais" com que a experiência religiosa nos põe em contato. |
| 7. Há certo e errado para todos | -0,5 | reconstruída | "O Filósofo Moral e a Vida Moral" | Não há uma ética pronta antes da experiência de todos; ela se constrói. |
| 8. O que importa é o resultado | +0,5 | explícita | "O Filósofo Moral e a Vida Moral" | Satisfazer o maior número de demandas possível. |
| 9. Prazer é o centro da vida boa | — | não documentada | — | Sem base encontrada. |
| 10. O indivíduo vem antes do grupo | — | não documentada | — | Sem base encontrada. |
| 11. O sentido da vida é criado por nós | +0,5 | explícita | "A Vida Vale a Pena?" (1895) | Crer que a vida vale a pena ajuda a criar esse fato. |
| 12. As instituições precisam mudar | — | não documentada | — | Sem base encontrada. |
| Tema: tudo tem uma causa | -1 | explícita | "O Dilema do Determinismo" | O universo tem possibilidades reais em aberto. |
| Tema: priorizar quem está pior | — | não documentada | — | Sem base encontrada. |
| Tema: a cópia do teletransporte seria você | — | não documentada | — | Sem base encontrada. |
| Tema: elétrons existem (realismo científico) | -0,5 | explícita | *Pragmatismo* II | As teorias são instrumentos, não cópias da realidade. |
| Tema: gosto se discute | — | não documentada | — | Sem base encontrada. |
| Tema: sentir dor basta para contar moralmente | — | não documentada | — | Sem base encontrada. |

Cobertura: **9 de 12** afirmações e 2 de 6 temas.

---

## Friedrich Nietzsche
<a id="nietzsche"></a>

**Recorte:** as obras de *A Gaia Ciência* (1882) ao *Crepúsculo dos Ídolos* (1889). **Fontes gerais:** SEP `nietzsche`, `nietzsche-moral-political`; *A Gaia Ciência*; *Assim Falou Zaratustra*; *Além do Bem e do Mal* (ABM); *Genealogia da Moral*; *Crepúsculo dos Ídolos*.

| Afirmação ou tema | Posição | Estado | Fonte | Justificativa |
|---|---:|---|---|---|
| 1. Tudo é físico | +0,5 | disputada | ABM 12, 36 | Recusa a alma e defende uma visão naturalista; a hipótese da "vontade de poder" é lida de formas diferentes. |
| 2. Nossas escolhas são livres | -1 | explícita | ABM 21; *Crepúsculo*, "Os quatro grandes erros" 7 | A vontade livre é um erro inventado para julgar e punir. |
| 3. Dá para saber coisas só pensando | -0,5 | reconstruída | ABM 11 | Zomba dos juízos sintéticos *a priori* de Kant: são crenças necessárias para viver, não verdades. |
| 4. A verdade não depende de nós | -1 | disputada | *Sobre Verdade e Mentira* (1873); fragmentos de 1886–87 | "Não há fatos, só interpretações"; estudiosos como Clark acham que o Nietzsche maduro aceita verdades factuais. |
| 5. É possível ter certeza | -0,5 | reconstruída | *Genealogia* III.12 | Só há um ver perspectivo; quanto mais olhos, mais completo, mas nunca absoluto. |
| 6. Existe uma realidade divina | -1 | explícita | *A Gaia Ciência* §125 | Deus está morto. |
| 7. Há certo e errado para todos | -1 | explícita | *Genealogia*, prefácio; ABM 202 | Os valores têm história; não existe uma moral única para todos. |
| 8. O que importa é o resultado | — | não documentada | — | Sem base encontrada. |
| 9. Prazer é o centro da vida boa | -0,5 | explícita | *Crepúsculo*, "Máximas e flechas" 12 | O homem não busca o prazer; só o inglês busca. |
| 10. O indivíduo vem antes do grupo | +1 | reconstruída | ABM 199, 212 | Critica a moral de rebanho e valoriza o indivíduo excepcional. |
| 11. O sentido da vida é criado por nós | +1 | explícita | *Zaratustra* I, "Das mil e uma metas"; *A Gaia Ciência* §335 | Os valores são criados; queremos ser os que dão leis a si mesmos. |
| 12. As instituições precisam mudar | +0,5 | disputada | *Ecce Homo*; SEP `nietzsche-moral-political` | Quer a transvaloração de todos os valores, mas despreza socialistas, democratas e revolucionários. |
| Tema: tudo tem uma causa | +0,5 | disputada | ABM 21 | Nega a vontade livre, mas chama a própria ideia de causa e efeito de ficção útil. |
| Tema: priorizar quem está pior | -0,5 | reconstruída | *Zaratustra* II, "Das tarântulas" | Ataca os pregadores da igualdade. |
| Tema: a cópia do teletransporte seria você | — | não documentada | — | Sem base encontrada. |
| Tema: elétrons existem (realismo científico) | — | não documentada | — | Sem base encontrada. |
| Tema: gosto se discute | -0,5 | explícita | *Crepúsculo*, "Incursões" 19–20 | Nada é belo em si: o homem projeta a própria imagem nas coisas. |
| Tema: sentir dor basta para contar moralmente | — | não documentada | — | Sem base encontrada. |

Cobertura: **11 de 12** afirmações e 3 de 6 temas.

---

## Bertrand Russell
<a id="russell"></a>

**Recorte:** de *Os Problemas da Filosofia* (1912) a *A Análise da Mente* (1921), com textos populares. **Fontes gerais:** SEP `russell`, `neutral-monism`, `russell-moral`; *Os Problemas da Filosofia* (1912); *Elements of Ethics* (1910); "A Free Man's Worship" (1903); *Roads to Freedom* (1918); *A Análise da Mente* (1921); *The Analysis of Matter* (1927).

Russell mudou de posição várias vezes, sobretudo em ética (SEP `russell-moral`). O recorte privilegia as obras citadas.

| Afirmação ou tema | Posição | Estado | Fonte | Justificativa |
|---|---:|---|---|---|
| 1. Tudo é físico | 0 | explícita | *A Análise da Mente* (1921) | Monismo neutro: mente e matéria são construídas de um material neutro. |
| 2. Nossas escolhas são livres | — | não documentada | — | Sem base encontrada. |
| 3. Dá para saber coisas só pensando | +0,5 | explícita | *Os Problemas da Filosofia* 7–8 | Há conhecimento *a priori* de lógica e matemática. |
| 4. A verdade não depende de nós | +1 | explícita | *Os Problemas da Filosofia* 12 | Uma crença é verdadeira quando corresponde a um fato. |
| 5. É possível ter certeza | -0,5 | explícita | *Os Problemas da Filosofia* 15 | O valor da filosofia está na própria incerteza. |
| 6. Existe uma realidade divina | -1 | disputada | "Am I an Atheist or an Agnostic?" (1947) | Diz-se agnóstico diante de filósofos, mas ateu "para fins práticos". |
| 7. Há certo e errado para todos | -0,5 | disputada | *Religião e Ciência* (1935), cap. 9; *Elements of Ethics* (1910) | Depois de 1913 passou a ver os juízos de valor como expressão de desejos; antes defendia um bem objetivo. |
| 8. O que importa é o resultado | +0,5 | explícita | *Elements of Ethics* (1910) | A ação certa é a que tem as melhores consequências prováveis. |
| 9. Prazer é o centro da vida boa | — | não documentada | — | Sem base encontrada. |
| 10. O indivíduo vem antes do grupo | — | não documentada | — | Sem base encontrada. |
| 11. O sentido da vida é criado por nós | +1 | explícita | "A Free Man's Worship" (1903) | O universo é indiferente; cabe a nós construir os nossos ideais. |
| 12. As instituições precisam mudar | +0,5 | explícita | *Roads to Freedom* (1918) | Defende reformas profundas rumo a um socialismo de guildas. |
| Tema: tudo tem uma causa | — | não documentada | — | Sem base encontrada. |
| Tema: priorizar quem está pior | +0,5 | reconstruída | *Roads to Freedom* (1918) | Defende que todos tenham o necessário garantido. |
| Tema: a cópia do teletransporte seria você | — | não documentada | — | Sem base encontrada. |
| Tema: elétrons existem (realismo científico) | +0,5 | reconstruída | *The Analysis of Matter* (1927) | A física conhece a estrutura do mundo, não a natureza intrínseca (realismo estrutural). |
| Tema: gosto se discute | — | não documentada | — | Sem base encontrada. |
| Tema: sentir dor basta para contar moralmente | — | não documentada | — | Sem base encontrada. |

Cobertura: **9 de 12** afirmações e 2 de 6 temas.

---

## Jean-Paul Sartre
<a id="sartre"></a>

**Recorte:** *O Ser e o Nada* (1943) e *O Existencialismo é um Humanismo* (1946). **Fontes gerais:** SEP `sartre`, `existentialism`; *O Ser e o Nada* (1943); *O Existencialismo é um Humanismo* (EH, 1946); "Materialismo e Revolução" (1946); *Crítica da Razão Dialética* (1960).

| Afirmação ou tema | Posição | Estado | Fonte | Justificativa |
|---|---:|---|---|---|
| 1. Tudo é físico | -0,5 | explícita | "Materialismo e Revolução" (1946) | Rejeita o materialismo; a consciência não é uma coisa. |
| 2. Nossas escolhas são livres | +1 | explícita | EH | O homem está condenado a ser livre. |
| 3. Dá para saber coisas só pensando | — | não documentada | — | Sem base encontrada. |
| 4. A verdade não depende de nós | — | não documentada | — | Sem base encontrada. |
| 5. É possível ter certeza | +0,5 | explícita | EH | Não pode haver outra verdade de partida senão "penso, logo existo". |
| 6. Existe uma realidade divina | -1 | explícita | EH | Não há Deus para definir a natureza humana. |
| 7. Há certo e errado para todos | -1 | explícita | EH | Não existem valores *a priori*; ao escolher, os criamos. |
| 8. O que importa é o resultado | — | não documentada | — | Sem base encontrada. |
| 9. Prazer é o centro da vida boa | — | não documentada | — | Sem base encontrada. |
| 10. O indivíduo vem antes do grupo | -0,5 | disputada | EH; *Crítica da Razão Dialética* | Ao escolher para mim escolho para todos; depois se aproxima do marxismo e do coletivo. |
| 11. O sentido da vida é criado por nós | +1 | explícita | EH | A existência precede a essência. |
| 12. As instituições precisam mudar | +1 | explícita | *Crítica da Razão Dialética*; SEP `sartre` | Defende o engajamento político e a revolução. |
| Tema: tudo tem uma causa | -1 | reconstruída | *O Ser e o Nada* IV.1 | A liberdade não é efeito de causas; os motivos só têm peso pela escolha. |
| Tema: priorizar quem está pior | +0,5 | reconstruída | *Crítica da Razão Dialética* | A escassez e a exploração devem ser superadas. |
| Tema: a cópia do teletransporte seria você | — | não documentada | — | Sem base encontrada. |
| Tema: elétrons existem (realismo científico) | — | não documentada | — | Sem base encontrada. |
| Tema: gosto se discute | — | não documentada | — | Sem base encontrada. |
| Tema: sentir dor basta para contar moralmente | — | não documentada | — | Sem base encontrada. |

Cobertura: **8 de 12** afirmações e 2 de 6 temas.

---

## Simone de Beauvoir
<a id="beauvoir"></a>

**Recorte:** *Por uma Moral da Ambiguidade* (1947) e *O Segundo Sexo* (1949). **Fontes gerais:** SEP `beauvoir`; *Por uma Moral da Ambiguidade* (MA, 1947); *O Segundo Sexo* (1949).

| Afirmação ou tema | Posição | Estado | Fonte | Justificativa |
|---|---:|---|---|---|
| 1. Tudo é físico | — | não documentada | — | Sem base encontrada. |
| 2. Nossas escolhas são livres | +0,5 | explícita | MA I; *O Segundo Sexo* | Somos livres, mas a liberdade é sempre situada, limitada pelo corpo e pela sociedade. |
| 3. Dá para saber coisas só pensando | — | não documentada | — | Sem base encontrada. |
| 4. A verdade não depende de nós | — | não documentada | — | Sem base encontrada. |
| 5. É possível ter certeza | — | não documentada | — | Sem base encontrada. |
| 6. Existe uma realidade divina | -1 | explícita | MA I | Parte da ausência de Deus: não há um juiz absoluto fora do mundo humano. |
| 7. Há certo e errado para todos | 0 | disputada | MA I, III | Não há valores prontos, mas a liberdade de todos é um valor que obriga cada um. |
| 8. O que importa é o resultado | 0 | explícita | MA III | O fim não justifica qualquer meio, e o meio não se julga sem o fim. |
| 9. Prazer é o centro da vida boa | — | não documentada | — | Sem base encontrada. |
| 10. O indivíduo vem antes do grupo | -0,5 | reconstruída | MA I | Querer-se livre é querer os outros livres: a liberdade de cada um depende da dos outros. |
| 11. O sentido da vida é criado por nós | +1 | explícita | MA I; *O Segundo Sexo* II | A existência não tem sentido dado; cabe a nós criá-lo. |
| 12. As instituições precisam mudar | +1 | explícita | *O Segundo Sexo*, conclusão | A condição das mulheres exige mudar as instituições. |
| Tema: tudo tem uma causa | -0,5 | reconstruída | *O Segundo Sexo* I, "Os dados da biologia"; MA I | Os fatos da biologia não fixam um destino: "ninguém nasce mulher, torna-se". O alvo é o determinismo biológico e social, não a causalidade em geral; por isso -0,5. |
| Tema: priorizar quem está pior | +0,5 | reconstruída | MA III | Querer a própria liberdade obriga a querer a dos oprimidos e a tomar o lado deles contra o opressor. Ela fala de opressão, não de distribuição de bens; por isso +0,5. |
| Tema: a cópia do teletransporte seria você | — | não documentada | — | Sem base encontrada. |
| Tema: elétrons existem (realismo científico) | — | não documentada | — | Sem base encontrada. |
| Tema: gosto se discute | — | não documentada | — | Sem base encontrada. |
| Tema: sentir dor basta para contar moralmente | — | não documentada | — | Sem base encontrada. |

Cobertura: **7 de 12** afirmações e 2 de 6 temas.

---

## Hannah Arendt
<a id="arendt"></a>

**Recorte:** *A Condição Humana* (1958), *Sobre a Revolução* (1963) e ensaios. **Fontes gerais:** SEP `arendt`; *A Condição Humana* (1958); *Entre o Passado e o Futuro* (1961); *Sobre a Revolução* (1963); *Eichmann em Jerusalém* (1963); "Verdade e Política" (1967).

| Afirmação ou tema | Posição | Estado | Fonte | Justificativa |
|---|---:|---|---|---|
| 1. Tudo é físico | — | não documentada | — | Sem base encontrada. |
| 2. Nossas escolhas são livres | +1 | explícita | *A Condição Humana* V; "O que é a Liberdade?" | Agir é começar algo novo; a liberdade aparece na ação. |
| 3. Dá para saber coisas só pensando | — | não documentada | — | Sem base encontrada. |
| 4. A verdade não depende de nós | +0,5 | explícita | "Verdade e Política" (1967) | As verdades de fato são teimosas e não dependem da opinião, embora sejam frágeis diante do poder. |
| 5. É possível ter certeza | — | não documentada | — | Sem base encontrada. |
| 6. Existe uma realidade divina | — | não documentada | — | Sem base encontrada. |
| 7. Há certo e errado para todos | +0,5 | reconstruída | *Eichmann em Jerusalém*, epílogo | Julga Eichmann por um padrão que não depende das leis do regime nazista. |
| 8. O que importa é o resultado | -0,5 | reconstruída | *A Condição Humana* VI | Critica o pensamento de meios e fins aplicado à política. |
| 9. Prazer é o centro da vida boa | — | não documentada | — | Sem base encontrada. |
| 10. O indivíduo vem antes do grupo | -0,5 | reconstruída | *A Condição Humana* V | A liberdade é pública e depende da pluralidade, da ação em conjunto. |
| 11. O sentido da vida é criado por nós | +0,5 | reconstruída | *A Condição Humana* V | O sentido de uma vida não é dado pela natureza: aparece pela ação entre os outros e pela história que se conta dela depois. Não é uma tese sobre o sentido da vida em geral; por isso +0,5. |
| 12. As instituições precisam mudar | 0 | disputada | *Sobre a Revolução*; "O que é Autoridade?" | Elogia a fundação de novas repúblicas, mas lamenta a perda da tradição e critica a revolução social. |
| Tema: tudo tem uma causa | -0,5 | reconstruída | "O que é a Liberdade?" (1961); *A Condição Humana* V | Agir é começar algo novo, que interrompe os processos automáticos como um "milagre"; a natalidade traz o imprevisível. Ela fala da ação, não da causalidade física; por isso -0,5. |
| Tema: priorizar quem está pior | -0,5 | explícita | *Sobre a Revolução* 2 | Pôr a pobreza no centro da política arruinou a Revolução Francesa. |
| Tema: a cópia do teletransporte seria você | — | não documentada | — | Sem base encontrada. |
| Tema: elétrons existem (realismo científico) | — | não documentada | — | Sem base encontrada. |
| Tema: gosto se discute | +0,5 | explícita | "A Crise na Cultura" (1961); *Lições sobre a Filosofia Política de Kant* | O juízo de gosto não se prova, mas se discute: busca o acordo dos outros e se apoia numa mentalidade alargada, como o juízo político. |
| Tema: sentir dor basta para contar moralmente | — | não documentada | — | Sem base encontrada. |

Cobertura: **7 de 12** afirmações e 3 de 6 temas.

---

## Albert Camus
<a id="camus"></a>

**Recorte:** *O Mito de Sísifo* (1942) e *O Homem Revoltado* (1951). **Fontes gerais:** SEP `camus`; IEP `camus`; *O Mito de Sísifo* (1942); *O Homem Revoltado* (1951).

| Afirmação ou tema | Posição | Estado | Fonte | Justificativa |
|---|---:|---|---|---|
| 1. Tudo é físico | — | não documentada | — | Sem base encontrada. |
| 2. Nossas escolhas são livres | 0 | explícita | *O Mito de Sísifo*, "A liberdade absurda" | Saber se o homem é livre em sentido metafísico não lhe interessa; só conhece a liberdade de pensamento e de ação que experimenta. Recusa a pergunta, não a liberdade vivida. |
| 3. Dá para saber coisas só pensando | -0,5 | reconstruída | *O Mito de Sísifo*, "Os muros absurdos" | Só pode dizer que conhece o próprio coração, que sente, e o mundo, que toca; "o resto é construção". A razão não alcança o que explicaria o mundo. |
| 4. A verdade não depende de nós | — | não documentada | — | Sem base encontrada. |
| 5. É possível ter certeza | 0 | explícita | *O Mito de Sísifo*, "Os muros absurdos" | Tem certeza de que existe e de que o mundo existe; todo o resto é construção. |
| 6. Existe uma realidade divina | -1 | explícita | *O Mito de Sísifo*, "O suicídio filosófico" | Recusa o "salto" para Deus de Kierkegaard e dos existencialistas religiosos. |
| 7. Há certo e errado para todos | +0,5 | explícita | *O Homem Revoltado* I | A revolta afirma um limite e uma natureza humana comum. |
| 8. O que importa é o resultado | -0,5 | explícita | *O Homem Revoltado* III–V | Recusa a lógica de que o fim justifica qualquer meio. |
| 9. Prazer é o centro da vida boa | — | não documentada | — | Sem base encontrada. |
| 10. O indivíduo vem antes do grupo | -0,5 | explícita | *O Homem Revoltado* I | "Eu me revolto, logo nós existimos". |
| 11. O sentido da vida é criado por nós | +1 | explícita | *O Mito de Sísifo* | O mundo não responde; é preciso viver sem apelo e imaginar Sísifo feliz. |
| 12. As instituições precisam mudar | 0 | explícita | *O Homem Revoltado* V | Defende a revolta e a reforma contra a revolução que justifica o assassinato. |
| Tema: tudo tem uma causa | — | não documentada | — | Sem base encontrada. |
| Tema: priorizar quem está pior | — | não documentada | — | Sem base encontrada. |
| Tema: a cópia do teletransporte seria você | — | não documentada | — | Sem base encontrada. |
| Tema: elétrons existem (realismo científico) | — | não documentada | — | Sem base encontrada. |
| Tema: gosto se discute | — | não documentada | — | Sem base encontrada. |
| Tema: sentir dor basta para contar moralmente | — | não documentada | — | Sem base encontrada. |

Cobertura: **9 de 12** afirmações e 0 de 6 temas.

---

## Ayn Rand
<a id="rand"></a>

**Recorte:** *A Revolta de Atlas* (1957) e os ensaios dos anos 1960. **Fontes gerais:** SEP `ayn-rand`; IEP `rand`; *A Revolta de Atlas* (1957); *A Virtude do Egoísmo* (1964); *Introdução à Epistemologia Objetivista* (IEO, 1966–67); *O Manifesto Romântico* (1969).

| Afirmação ou tema | Posição | Estado | Fonte | Justificativa |
|---|---:|---|---|---|
| 1. Tudo é físico | -0,5 | reconstruída | *A Revolta de Atlas*, discurso de Galt | A consciência é um axioma ao lado da existência; recusa o materialismo e o misticismo. |
| 2. Nossas escolhas são livres | +1 | explícita | "A Ética Objetivista" (1964) | O homem é um ser de consciência volitiva: pensar é uma escolha. |
| 3. Dá para saber coisas só pensando | -1 | explícita | IEO | Todo conhecimento começa pela percepção; rejeita a divisão entre verdades analíticas e sintéticas. |
| 4. A verdade não depende de nós | +1 | explícita | *A Revolta de Atlas*, discurso de Galt | A existência existe; a verdade é o reconhecimento da realidade. |
| 5. É possível ter certeza | +1 | reconstruída | IEO | A certeza é possível, dentro do contexto do conhecimento disponível. |
| 6. Existe uma realidade divina | -1 | explícita | *A Revolta de Atlas*, discurso de Galt | Rejeita o sobrenatural e a fé. |
| 7. Há certo e errado para todos | +1 | explícita | "A Ética Objetivista" (1964) | Os valores derivam da natureza objetiva do ser humano. |
| 8. O que importa é o resultado | — | não documentada | — | Sem base encontrada. |
| 9. Prazer é o centro da vida boa | -0,5 | explícita | "A Ética Objetivista" (1964) | A felicidade é o propósito, mas o hedonismo é rejeitado: o padrão é a vida. |
| 10. O indivíduo vem antes do grupo | +1 | explícita | *A Virtude do Egoísmo*; *Capitalismo: o Ideal Desconhecido* (1966) | A menor minoria da Terra é o indivíduo. |
| 11. O sentido da vida é criado por nós | 0 | disputada | "A Ética Objetivista" (1964) | Cada um escolhe os próprios valores, mas eles precisam se medir por um padrão objetivo. |
| 12. As instituições precisam mudar | +0,5 | explícita | *Capitalismo: o Ideal Desconhecido* (1966) | Diz-se "radical pelo capitalismo": quer mudar a economia mista existente. |
| Tema: tudo tem uma causa | — | não documentada | — | Sem base encontrada. |
| Tema: priorizar quem está pior | -1 | explícita | "Man's Rights" (1963) | Ninguém tem direito ao fruto do trabalho de outra pessoa. |
| Tema: a cópia do teletransporte seria você | — | não documentada | — | Sem base encontrada. |
| Tema: elétrons existem (realismo científico) | — | não documentada | — | Sem base encontrada. |
| Tema: gosto se discute | +1 | explícita | *O Manifesto Romântico* (1969) | Os juízos estéticos podem ser objetivos. |
| Tema: sentir dor basta para contar moralmente | -1 | reconstruída | "Man's Rights" (1963) | Só seres racionais têm direitos. |

Cobertura: **11 de 12** afirmações e 3 de 6 temas.

---

## John Rawls
<a id="rawls"></a>

**Recorte:** *Uma Teoria da Justiça* (1971) e *O Liberalismo Político* (1993). **Fontes gerais:** SEP `rawls`, `original-position`, `justice-distributive`; *Uma Teoria da Justiça* (TJ, 1971); *O Liberalismo Político* (1993).

O "liberalismo político" de Rawls se abstém de propósito de teses metafísicas e religiosas. Essas linhas ficam sem número, e isso é a posição dele, não falta de pesquisa. As exceções são a vida boa e o sentido, em que *Uma Teoria da Justiça* (1971), parte III, toma posição; o livro de 1993 não a retira, só deixa de apoiar nela a justiça.

| Afirmação ou tema | Posição | Estado | Fonte | Justificativa |
|---|---:|---|---|---|
| 1. Tudo é físico | — | não documentada | *O Liberalismo Político* (1993), I §§1–2 | Rawls evita de propósito tomar posição em teses metafísicas, religiosas e sobre a vida boa. |
| 2. Nossas escolhas são livres | — | não documentada | *O Liberalismo Político* (1993), I §§1–2 | Rawls evita de propósito tomar posição em teses metafísicas, religiosas e sobre a vida boa. |
| 3. Dá para saber coisas só pensando | — | não documentada | *O Liberalismo Político* (1993), I §§1–2 | Rawls evita de propósito tomar posição em teses metafísicas, religiosas e sobre a vida boa. |
| 4. A verdade não depende de nós | — | não documentada | *O Liberalismo Político* (1993), I §§1–2 | Rawls evita de propósito tomar posição em teses metafísicas, religiosas e sobre a vida boa. |
| 5. É possível ter certeza | — | não documentada | *O Liberalismo Político* (1993), I §§1–2 | Rawls evita de propósito tomar posição em teses metafísicas, religiosas e sobre a vida boa. |
| 6. Existe uma realidade divina | — | não documentada | *O Liberalismo Político* (1993), I §§1–2 | Rawls evita de propósito tomar posição em teses metafísicas, religiosas e sobre a vida boa. |
| 7. Há certo e errado para todos | +0,5 | disputada | TJ §§3–4; *O Liberalismo Político* III | Os princípios escolhidos valem para todos os cidadãos, mas ele os apresenta como construção, não como verdade moral. |
| 8. O que importa é o resultado | -1 | explícita | TJ §§5–6 | A justiça tem prioridade sobre o bem-estar total; o utilitarismo não leva a sério a diferença entre as pessoas. |
| 9. Prazer é o centro da vida boa | -0,5 | explícita | TJ §84 | Argumenta contra o hedonismo como fim dominante: o prazer não serve de medida única para escolher um plano de vida. Fica em -0,5 porque o livro de 1993 deixa a vida boa fora da teoria política. |
| 10. O indivíduo vem antes do grupo | +0,5 | explícita | TJ §1 | Cada pessoa tem uma inviolabilidade que nem o bem-estar da sociedade pode anular. |
| 11. O sentido da vida é criado por nós | +0,5 | reconstruída | TJ §§63–64 | O bem de cada pessoa é definido pelo plano de vida que ela escolheria com deliberação racional, não por um propósito dado. Não é uma tese existencialista sobre criar sentido; por isso só +0,5. |
| 12. As instituições precisam mudar | +0,5 | reconstruída | TJ §§55–59 | Defende reformas e a desobediência civil dentro de uma sociedade quase justa. |
| Tema: tudo tem uma causa | — | não documentada | — | Sem base encontrada. |
| Tema: priorizar quem está pior | +1 | explícita | TJ §13 | As desigualdades só são justas se beneficiam os menos favorecidos. |
| Tema: a cópia do teletransporte seria você | — | não documentada | — | Sem base encontrada. |
| Tema: elétrons existem (realismo científico) | — | não documentada | — | Sem base encontrada. |
| Tema: gosto se discute | — | não documentada | — | Sem base encontrada. |
| Tema: sentir dor basta para contar moralmente | -0,5 | explícita | TJ §77 | Os animais ficam fora da justiça, mas há deveres de compaixão para com eles. |

Cobertura: **6 de 12** afirmações e 2 de 6 temas.

---

## Michel Foucault
<a id="foucault"></a>

**Recorte:** de *Vigiar e Punir* (1975) às entrevistas de 1983–84. **Fontes gerais:** SEP `foucault`; *Vigiar e Punir* (1975); *História da Sexualidade I* (1976); "Verdade e Poder" (1977); "Sobre a Genealogia da Ética" (1983).

| Afirmação ou tema | Posição | Estado | Fonte | Justificativa |
|---|---:|---|---|---|
| 1. Tudo é físico | — | não documentada | — | Sem base encontrada. |
| 2. Nossas escolhas são livres | 0 | disputada | *Vigiar e Punir*; "A Ética do Cuidado de Si" (1984) | O sujeito é produzido pelo poder, mas nos últimos textos fala em práticas de liberdade. |
| 3. Dá para saber coisas só pensando | -0,5 | reconstruída | *As Palavras e as Coisas* (1966), prefácio; "O que são as Luzes?" (1984) | O que cada época pode pensar e saber depende de um "a priori histórico": regras que mudam com o tempo, não uma razão pura e atemporal. Ele inverte Kant, perguntando o que há de contingente no que parece necessário. A tese é sobre as condições do saber, não nega o raciocínio; por isso -0,5. |
| 4. A verdade não depende de nós | -0,5 | disputada | "Verdade e Poder" (1977) | Cada sociedade tem seu "regime de verdade"; ele estuda como a verdade é produzida sem negar que haja verdades. |
| 5. É possível ter certeza | — | não documentada | — | Sem base encontrada. |
| 6. Existe uma realidade divina | — | não documentada | — | Sem base encontrada. |
| 7. Há certo e errado para todos | -0,5 | disputada | *Genealogia*; "Confronting Governments: Human Rights" (1981) | As normas têm história e servem ao poder, mas ele defendeu direitos dos governados contra todo governo. |
| 8. O que importa é o resultado | — | não documentada | — | Sem base encontrada. |
| 9. Prazer é o centro da vida boa | — | não documentada | — | Sem base encontrada. |
| 10. O indivíduo vem antes do grupo | — | não documentada | — | Sem base encontrada. |
| 11. O sentido da vida é criado por nós | +1 | explícita | "Sobre a Genealogia da Ética" (1983) | Se o eu não é dado, devemos criar a nós mesmos como obra de arte. |
| 12. As instituições precisam mudar | +1 | reconstruída | "Verdade e Poder" (1977); Grupo de Informação sobre as Prisões | O problema político é mudar o regime de produção da verdade; atuou pela mudança das prisões. |
| Tema: tudo tem uma causa | — | não documentada | — | Sem base encontrada. |
| Tema: priorizar quem está pior | — | não documentada | — | Sem base encontrada. |
| Tema: a cópia do teletransporte seria você | — | não documentada | — | Sem base encontrada. |
| Tema: elétrons existem (realismo científico) | — | não documentada | — | Sem base encontrada. |
| Tema: gosto se discute | — | não documentada | — | Sem base encontrada. |
| Tema: sentir dor basta para contar moralmente | — | não documentada | — | Sem base encontrada. |

Cobertura: **6 de 12** afirmações e 0 de 6 temas.

---

## Peter Singer
<a id="singer"></a>

**Recorte:** de *Libertação Animal* (1975) a *The Point of View of the Universe* (2014). **Fontes gerais:** "Famine, Affluence, and Morality" (1972); *Libertação Animal* (1975); *Ética Prática* (1979); K. de Lazari-Radek e P. Singer, *The Point of View of the Universe* (2014).

Singer mudou de posição em metaética: até os anos 2000 era utilitarista de preferências e não cognitivista; desde 2014 defende o objetivismo moral e o utilitarismo hedonista. O dossiê segue a posição atual e marca essas linhas como disputadas.

| Afirmação ou tema | Posição | Estado | Fonte | Justificativa |
|---|---:|---|---|---|
| 1. Tudo é físico | — | não documentada | — | Sem base encontrada. |
| 2. Nossas escolhas são livres | — | não documentada | — | Sem base encontrada. |
| 3. Dá para saber coisas só pensando | +0,5 | disputada | *The Point of View of the Universe* (2014) | Hoje defende que a benevolência universal é uma verdade autoevidente para a razão; antes não aceitava isso. |
| 4. A verdade não depende de nós | +0,5 | disputada | *The Point of View of the Universe* (2014) | Defende que há verdades morais objetivas, que valem independentemente do que pensamos; antes, seguindo Hare, não aceitava isso. Fala de ética, não de verdade em geral; por isso +0,5. |
| 5. É possível ter certeza | — | não documentada | — | Sem base encontrada. |
| 6. Existe uma realidade divina | -1 | explícita | artigo de junho de 2008 sobre Deus e o sofrimento (reproduzido pelo IHU-Unisinos); debates com Dinesh D'Souza (Biola e Princeton, 2008) | O sofrimento no mundo torna mais razoável acreditar que ele não foi criado por nenhum deus; um criador não poderia ser ao mesmo tempo todo-poderoso e bom. |
| 7. Há certo e errado para todos | +1 | disputada | *The Point of View of the Universe* (2014) | Há verdades morais objetivas; antes, em *Ética Prática*, seguia Hare e não as aceitava. |
| 8. O que importa é o resultado | +1 | explícita | *Ética Prática* 1 | O certo é o que produz as melhores consequências para todos os afetados. |
| 9. Prazer é o centro da vida boa | +1 | disputada | *The Point of View of the Universe* (2014) | Hoje é hedonista; antes contava a satisfação de preferências. |
| 10. O indivíduo vem antes do grupo | -0,5 | reconstruída | *Ética Prática* 2 | O princípio de igual consideração de interesses soma os interesses de todos os afetados; um indivíduo pode ceder quando a soma do bem é maior. Ele não discute o tema nesses termos; por isso -0,5. |
| 11. O sentido da vida é criado por nós | — | não documentada | — | Sem base encontrada. |
| 12. As instituições precisam mudar | +1 | explícita | "Famine, Affluence, and Morality" (1972); *Libertação Animal* | Pede mudanças profundas no consumo, na doação e no tratamento dos animais. |
| Tema: tudo tem uma causa | — | não documentada | — | Sem base encontrada. |
| Tema: priorizar quem está pior | +1 | explícita | "Famine, Affluence, and Morality" (1972) | Se podemos evitar algo muito ruim sem sacrificar nada comparável, devemos fazê-lo. |
| Tema: a cópia do teletransporte seria você | — | não documentada | — | Sem base encontrada. |
| Tema: elétrons existem (realismo científico) | — | não documentada | — | Sem base encontrada. |
| Tema: gosto se discute | — | não documentada | — | Sem base encontrada. |
| Tema: sentir dor basta para contar moralmente | +1 | explícita | *Libertação Animal* 1 | Se um ser sofre, não há justificativa para não levar esse sofrimento em conta. |

Cobertura: **8 de 12** afirmações e 2 de 6 temas.

---

## Confúcio
<a id="confucio"></a>

**Recorte:** os *Analectos*. **Fontes gerais:** SEP `confucius`; *Analectos* (citados por livro e passagem).

Os *Analectos* foram compilados por discípulos ao longo de gerações (SEP). Vários debates do teste usam conceitos ocidentais ("físico", "livre-arbítrio") que não têm correspondente direto no texto.

| Afirmação ou tema | Posição | Estado | Fonte | Justificativa |
|---|---:|---|---|---|
| 1. Tudo é físico | — | não aplicável | — | O texto não trata a questão nesses termos, e Confúcio evitava falar de assuntos metafísicos (*Analectos* 7.21). |
| 2. Nossas escolhas são livres | — | não aplicável | — | O conceito ocidental de livre-arbítrio não tem correspondente direto no texto. |
| 3. Dá para saber coisas só pensando | -0,5 | explícita | *Analectos* 2.15, 15.31 | Pensar sem aprender é perigoso; passou um dia inteiro pensando e viu que era melhor estudar. |
| 4. A verdade não depende de nós | — | não documentada | — | Sem base encontrada. |
| 5. É possível ter certeza | — | não documentada | — | Sem base encontrada. |
| 6. Existe uma realidade divina | +0,5 | explícita | *Analectos* 7.23, 3.12 | "O Céu fez nascer a virtude em mim"; mas fala pouco de espíritos. |
| 7. Há certo e errado para todos | +0,5 | reconstruída | *Analectos* 9.3, 15.24 | A regra de ouro vale para todos, mas os ritos podem se ajustar. |
| 8. O que importa é o resultado | -0,5 | explícita | *Analectos* 4.16 | O nobre se orienta pelo que é justo; o mesquinho, pelo lucro. |
| 9. Prazer é o centro da vida boa | -0,5 | explícita | *Analectos* 7.16 | Com arroz simples e água há alegria; riqueza obtida sem justiça é como nuvem passageira. |
| 10. O indivíduo vem antes do grupo | -1 | explícita | *Analectos* 12.11; 1.2 | Cada um se define pelo seu papel; a piedade filial é a raiz. |
| 11. O sentido da vida é criado por nós | -0,5 | reconstruída | *Analectos* 2.4 | Aos cinquenta, conheceu o mandato do Céu. |
| 12. As instituições precisam mudar | -1 | explícita | *Analectos* 7.1 | Transmito, não invento: confio nos antigos. |
| Tema: tudo tem uma causa | — | não documentada | — | Sem base encontrada. |
| Tema: priorizar quem está pior | +0,5 | explícita | *Analectos* 16.1 | Não se preocupa com a escassez, mas com a distribuição desigual. |
| Tema: a cópia do teletransporte seria você | — | não aplicável | — | Debate com conceitos modernos que não se projetam sobre o autor. |
| Tema: elétrons existem (realismo científico) | — | não aplicável | — | Debate com conceitos modernos que não se projetam sobre o autor. |
| Tema: gosto se discute | +0,5 | explícita | *Analectos* 3.25 | A música Shao é perfeitamente bela e boa: há padrão de juízo. |
| Tema: sentir dor basta para contar moralmente | -0,5 | disputada | *Analectos* 10.17, 7.27 | No incêndio do estábulo perguntou só se alguém se feriu, sem falar dos cavalos; mas pescava com anzol e não com rede. |

Cobertura: **8 de 12** afirmações e 3 de 6 temas.

---

## Lao-Tsé
<a id="laotse"></a>

**Recorte:** o *Tao Te Ching*. **Fontes gerais:** SEP `laozi`, `daoism`; *Tao Te Ching* (citado por capítulo).

A autoria é tradicional e o texto se formou ao longo de um período (SEP `laozi`). Os conceitos de "físico" e de "livre-arbítrio" não se aplicam diretamente.

| Afirmação ou tema | Posição | Estado | Fonte | Justificativa |
|---|---:|---|---|---|
| 1. Tudo é físico | — | não aplicável | — | O Tao não é matéria nem mente; a pergunta não se projeta no texto. |
| 2. Nossas escolhas são livres | — | não aplicável | — | O conceito ocidental de livre-arbítrio não tem correspondente direto no texto. |
| 3. Dá para saber coisas só pensando | 0 | disputada | *Tao Te Ching* 47, 19, 48 | Desconfia dos sentidos ("sem sair pela porta, conhece-se o mundo") e também do estudo ("abandone o saber"). |
| 4. A verdade não depende de nós | — | não documentada | — | Sem base encontrada. |
| 5. É possível ter certeza | -0,5 | reconstruída | *Tao Te Ching* 1, 71 | O Tao que pode ser dito não é o Tao eterno; saber que não sabe é o melhor. |
| 6. Existe uma realidade divina | 0 | disputada | *Tao Te Ching* 25, 42 | O Tao é a origem de tudo, mas não é um Deus pessoal. |
| 7. Há certo e errado para todos | -0,5 | disputada | *Tao Te Ching* 2, 18 | Bem e mal se definem um pelo outro; a moral convencional surge quando o Tao se perde. |
| 8. O que importa é o resultado | — | não documentada | — | Sem base encontrada. |
| 9. Prazer é o centro da vida boa | -0,5 | explícita | *Tao Te Ching* 12, 19 | As cinco cores cegam o olho; reduza os desejos. |
| 10. O indivíduo vem antes do grupo | — | não documentada | — | Sem base encontrada. |
| 11. O sentido da vida é criado por nós | -0,5 | reconstruída | *Tao Te Ching* 25 | O ser humano segue a terra, a terra o céu, o céu o Tao. |
| 12. As instituições precisam mudar | 0 | disputada | *Tao Te Ching* 17, 57, 80 | Quer menos leis e governo, e a volta a comunidades simples, mais do que reformas. |
| Tema: tudo tem uma causa | — | não documentada | — | Sem base encontrada. |
| Tema: priorizar quem está pior | +0,5 | explícita | *Tao Te Ching* 77 | O caminho do céu tira de quem tem demais e dá a quem tem de menos. |
| Tema: a cópia do teletransporte seria você | — | não aplicável | — | Debate com conceitos modernos que não se projetam sobre o autor. |
| Tema: elétrons existem (realismo científico) | — | não aplicável | — | Debate com conceitos modernos que não se projetam sobre o autor. |
| Tema: gosto se discute | -0,5 | reconstruída | *Tao Te Ching* 2, 12 | Quando todos reconhecem o belo como belo, surge o feio: beleza e feiura se definem uma pela outra. As cinco cores cegam o olho. O texto não fala de discutir o gosto; por isso só -0,5. |
| Tema: sentir dor basta para contar moralmente | — | não documentada | — | Sem base encontrada. |

Cobertura: **7 de 12** afirmações e 2 de 6 temas.

---

## Buda
<a id="buda"></a>

**Recorte:** os discursos do cânone páli. **Fontes gerais:** SEP `buddha`; Cânone páli: *Dhammacakkappavattana Sutta* (SN 56.11), *Cula-Malunkyaputta Sutta* (MN 63), *Kalama Sutta* (AN 3.65), AN 6.63, SN 12.

O cânone foi fixado séculos depois da morte do Buda; atribuímos as teses aos discursos, como faz o SEP. Termos como "livre-arbítrio" e "Deus criador" são traduções aproximadas de debates indianos.

| Afirmação ou tema | Posição | Estado | Fonte | Justificativa |
|---|---:|---|---|---|
| 1. Tudo é físico | 0 | explícita | MN 63 | Recusa responder se a alma é o mesmo que o corpo: a questão não leva à libertação. |
| 2. Nossas escolhas são livres | +0,5 | reconstruída | AN 6.63; AN 3.137 | A intenção é o carma, e ele rejeita o fatalismo de Makkhali Gosala. |
| 3. Dá para saber coisas só pensando | -0,5 | explícita | AN 3.65 (*Kalama Sutta*) | Não aceite algo só por lógica ou tradição; conheça por si mesmo. |
| 4. A verdade não depende de nós | — | não documentada | — | Sem base encontrada. |
| 5. É possível ter certeza | — | não documentada | — | Sem base encontrada. |
| 6. Existe uma realidade divina | 0 | disputada | DN 1 (*Brahmajala Sutta*); SEP `buddha` | Há deuses na cosmologia, mas nenhum criador nem realidade divina última. |
| 7. Há certo e errado para todos | +0,5 | reconstruída | Os cinco preceitos | Os preceitos valem para todos, leigos e monges. |
| 8. O que importa é o resultado | -0,5 | reconstruída | AN 6.63 | O que conta é a intenção, que é o próprio carma. |
| 9. Prazer é o centro da vida boa | -0,5 | explícita | SN 56.11 | Evite os extremos da indulgência nos prazeres e da mortificação: o caminho do meio. |
| 10. O indivíduo vem antes do grupo | — | não documentada | — | Sem base encontrada. |
| 11. O sentido da vida é criado por nós | -0,5 | reconstruída | SN 56.11 | Há um caminho a seguir para o fim do sofrimento; não se inventa o fim. |
| 12. As instituições precisam mudar | — | não documentada | — | Sem base encontrada. |
| Tema: tudo tem uma causa | +0,5 | disputada | SN 12 (originação dependente) | "Isto existindo, aquilo vem a ser": tudo surge por condições, mas não é um determinismo estrito. |
| Tema: priorizar quem está pior | — | não documentada | — | Sem base encontrada. |
| Tema: a cópia do teletransporte seria você | +0,5 | disputada | SN 22.59; Parfit, *Reasons and Persons*, ap. J | Não há um eu fixo; Parfit lê o Buda como precursor da sua visão de identidade. |
| Tema: elétrons existem (realismo científico) | — | não aplicável | — | Debate com conceitos modernos que não se projetam sobre o autor. |
| Tema: gosto se discute | — | não documentada | — | Sem base encontrada. |
| Tema: sentir dor basta para contar moralmente | +1 | reconstruída | Os cinco preceitos; *Metta Sutta* (Sn 1.8) | Não matar seres vivos e estender a benevolência a todos os seres. |

Cobertura: **8 de 12** afirmações e 3 de 6 temas.

