# Dossiês dos filósofos

Posição de cada um dos 40 filósofos nas 12 afirmações da rosa e nos 18 temas fora dela (6 do Diálogo e mais 12 que só o Ensaio pergunta), com fonte e estado da atribuição. É a fonte do site: `npm run dados` lê este arquivo e gera `src/data/dossies.json`. Depois de editar, rode o script de novo. As perguntas que medem cada afirmação estão em [perguntas.md](perguntas.md) (Diálogo) e [perguntas-ensaio.md](perguntas-ensaio.md) (as 30 que o Ensaio acrescenta).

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
| o passado fixa todas as decisões | sob condições anteriores e leis exatamente iguais, a mesma decisão é necessária (determinismo sobre decisões) |
| Desigualdades devem favorecer os menos favorecidos | a estrutura econômica deve oferecer as melhores perspectivas possíveis aos menos favorecidos, dadas liberdades, oportunidades e poupança justa; não é ponderação de ganhos individuais de bem-estar |
| a pessoa acompanha a consciência | a mesma consciência da vida passada mantém a pessoa em outro corpo, num cenário sem duplicação |
| teorias descrevem entidades inobserváveis | aceitar uma boa teoria envolve acreditar em suas principais entidades inobserváveis (aproximação ao realismo científico) |
| Gosto se discute | juízos sobre beleza podem ter razões melhores ou piores |
| Sentir dor basta para contar moralmente | a capacidade de sofrer é suficiente para um ser merecer consideração por si mesmo |
| Crer exige evidência (Ensaio) | acreditar além do que a evidência sustenta é um erro, mesmo na religião |
| Há providência divina sobre a vida humana (Ensaio) | existe cuidado ou orientação divina que inclui a vida humana; a resposta é sobre a posição efetiva do autor, não sobre um deus hipotético nem sobre mudar sua vontade por orações |
| Algo continua após a morte (Ensaio) | a pessoa, ou algo dela, sobrevive à morte do corpo |
| Números e formas existem por si (Ensaio) | universais e objetos matemáticos existem independentemente das coisas e da mente (−1: são só nomes; quem os põe nas coisas, como Aristóteles, fica no meio) |
| Agir bem é questão de caráter (Ensaio) | a avaliação moral começa pelo caráter e pela sabedoria prática, não por regras ou resultados |
| a raiva deve ser superada (Ensaio) | o ideal é superar a raiva, mesmo quando se reconhece e combate uma injustiça; não eliminar todos os sentimentos |
| Devemos mais a quem é próximo (Ensaio) | família, amigos e concidadãos têm prioridade moral sobre desconhecidos |
| Obedecer à lei mesmo injusta (Ensaio) | a obrigação de obedecer vale mesmo diante de leis injustas |
| O que foi ganho com justiça é seu (Ensaio) | o que foi adquirido sem fraude nem dano não pode ser redistribuído sem injustiça |
| Ser livre é não depender de ninguém (Ensaio) | liberdade exige não estar sujeito à vontade arbitrária de outro, mesmo que ele não interfira (−1: liberdade é só ausência de interferência) |
| fins políticos podem justificar matar inocentes (Ensaio) | matar deliberadamente uma pessoa inocente como instrumento político pode ser justificado por um bem maior; não trata de toda violência ou de dano acidental |
| A natureza tem valor por si (Ensaio) | plantas e ecossistemas podem importar por si mesmos, além dos benefícios a humanos e outros seres sencientes |

**Liberdade e determinismo são independentes.** A afirmação 2 pergunta se as escolhas são livres; o tema "o passado fixa todas as decisões" pergunta pelo determinismo. Concordar com o determinismo não obriga a negar a liberdade. As atribuições de cada tema dependem das passagens registradas, não apenas do rótulo da escola.

**Abreviações de obras e verbetes:** SEP = Stanford Encyclopedia of Philosophy (`plato.stanford.edu/entries/<verbete>/`); IEP = Internet Encyclopedia of Philosophy; DL = Diógenes Laércio; *ST* = *Suma Teológica*; *EN* = *Ética a Nicômaco*; PH = *Hipotiposes Pirrônicas*; MVR = *O Mundo como Vontade e Representação*. Localizações de obras vêm do conhecimento padrão das obras e dos verbetes; nenhuma leitura integral é alegada, e passagens usadas como citação no site precisam ser conferidas numa edição identificada.

## Quadro-resumo

Filósofos com dossiê: **40 de 40**.

| Filósofo | Afirmações com posição (de 12) | Temas com posição (de 18) | Disputadas | Recorte |
|---|---:|---:|---:|---|
| [Sócrates](#socrates) | 11 | 4 | 5 | o Sócrates da *Apologia* e do *Críton* (Platão) |
| [Platão](#platao) | 12 | 8 | 1 | os diálogos médios e tardios (*República*, *Fédon*, *Leis*) |
| [Aristóteles](#aristoteles) | 12 | 8 | 2 | *Ética a Nicômaco*, *Política* e *Metafísica* |
| [Epicuro](#epicuro) | 12 | 10 | 0 | as cartas e as *Máximas Principais*, com Lucrécio como fonte auxiliar |
| [Diógenes](#diogenes) | 6 | 5 | 1 | as anedotas reunidas por Diógenes Laércio |
| [Sexto Empírico](#sexto) | 8 | 3 | 2 | as *Hipotiposes Pirrônicas* |
| [Sêneca](#seneca) | 12 | 7 | 2 | *Cartas a Lucílio* e diálogos morais |
| [Marco Aurélio](#marco-aurelio) | 10 | 4 | 2 | as *Meditações* |
| [Santo Agostinho](#agostinho) | 11 | 9 | 1 | *Confissões*, *Sobre o Livre-Arbítrio*, *A Cidade de Deus* |
| [Tomás de Aquino](#aquino) | 12 | 13 | 0 | a *Suma Teológica* |
| [Maquiavel](#maquiavel) | 8 | 3 | 3 | *O Príncipe* e os *Discursos* |
| [Montaigne](#montaigne) | 9 | 4 | 4 | os *Ensaios* (edição de 1595) |
| [Thomas Hobbes](#hobbes) | 12 | 6 | 5 | o *Leviatã* (1651) |
| [René Descartes](#descartes) | 10 | 6 | 1 | *Discurso do Método*, *Meditações* e cartas |
| [Baruch Espinosa](#espinosa) | 12 | 8 | 8 | a *Ética* e o *Tratado Teológico-Político* |
| [John Locke](#locke) | 12 | 8 | 1 | o *Ensaio sobre o Entendimento Humano* e o *Segundo Tratado* |
| [David Hume](#hume) | 9 | 9 | 2 | *Tratado*, *Investigações* e *Ensaios* |
| [Jean-Jacques Rousseau](#rousseau) | 9 | 7 | 2 | os *Discursos*, o *Contrato Social* e o *Emílio* |
| [Immanuel Kant](#kant) | 12 | 13 | 2 | as três *Críticas*, a *Fundamentação* e a *Metafísica dos Costumes* |
| [Edmund Burke](#burke) | 8 | 6 | 1 | as *Reflexões sobre a Revolução na França* (1790) |
| [Jeremy Bentham](#bentham) | 8 | 9 | 1 | a *Introdução aos Princípios da Moral e da Legislação* e os escritos de reforma |
| [G. W. F. Hegel](#hegel) | 11 | 5 | 4 | a *Fenomenologia do Espírito* e a *Filosofia do Direito* |
| [Arthur Schopenhauer](#schopenhauer) | 9 | 9 | 2 | *O Mundo como Vontade e Representação* e os ensaios de 1839–1840 |
| [John Stuart Mill](#mill) | 12 | 9 | 1 | *Sistema de Lógica*, *Sobre a Liberdade* e *Utilitarismo* |
| [Søren Kierkegaard](#kierkegaard) | 10 | 4 | 3 | as obras pseudônimas de 1843–1849 |
| [Karl Marx](#marx) | 8 | 5 | 2 | da *Ideologia Alemã* (1846) ao *Capital* |
| [William James](#james) | 9 | 5 | 1 | dos *Princípios de Psicologia* (1890) ao *Pragmatismo* (1907) |
| [Friedrich Nietzsche](#nietzsche) | 11 | 5 | 5 | as obras de *A Gaia Ciência* (1882) ao *Crepúsculo dos Ídolos* (1889) |
| [Bertrand Russell](#russell) | 9 | 5 | 3 | de *Os Problemas da Filosofia* (1912) a *A Análise da Mente* (1921), com textos populares |
| [Jean-Paul Sartre](#sartre) | 8 | 4 | 1 | *O Ser e o Nada* (1943) e *O Existencialismo é um Humanismo* (1946) |
| [Simone de Beauvoir](#beauvoir) | 7 | 4 | 1 | *Por uma Moral da Ambiguidade* (1947) e *O Segundo Sexo* (1949) |
| [Hannah Arendt](#arendt) | 7 | 3 | 1 | *A Condição Humana* (1958), *Sobre a Revolução* (1963) e ensaios |
| [Albert Camus](#camus) | 9 | 2 | 0 | *O Mito de Sísifo* (1942) e *O Homem Revoltado* (1951) |
| [Ayn Rand](#rand) | 11 | 10 | 1 | *A Revolta de Atlas* (1957) e os ensaios dos anos 1960 |
| [John Rawls](#rawls) | 6 | 4 | 1 | *Uma Teoria da Justiça* (1971) e *O Liberalismo Político* (1993) |
| [Michel Foucault](#foucault) | 6 | 2 | 3 | de *Vigiar e Punir* (1975) às entrevistas de 1983–84 |
| [Peter Singer](#singer) | 8 | 5 | 4 | de *Libertação Animal* (1975) a *The Point of View of the Universe* (2014) |
| [Confúcio](#confucio) | 8 | 5 | 0 | os *Analectos* |
| [Lao-Tsé](#laotse) | 7 | 4 | 5 | o *Tao Te Ching* |
| [Buda](#buda) | 8 | 8 | 2 | os discursos do cânone páli |

**Elegibilidade.** O código compara apenas dimensões respondidas e com posição numérica, exigindo pelo menos 6 dimensões em 3 áreas. Os números acima são cobertura documental, não certificação de toda a obra.

Revisão de seis temas em 03/11/2026: [escopo e fontes](../docs/revisao-2026-11-03.md). Posições retiradas conservam a referência anteriormente usada para explicar por que ela não basta; ela não sustenta uma posição numérica.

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
| Tema: o passado fixa todas as decisões | — | não documentada | — | Sem base encontrada. |
| Tema: desigualdades devem favorecer os menos favorecidos | — | não documentada | — | Sem base encontrada. |
| Tema: a pessoa acompanha a consciência | — | não aplicável | — | Debate com conceitos modernos que não se projetam sobre o autor. |
| Tema: teorias descrevem entidades inobserváveis | — | não aplicável | — | Debate com conceitos modernos que não se projetam sobre o autor. |
| Tema: gosto se discute | — | não documentada | — | Sem base encontrada. |
| Tema: sentir dor basta para contar moralmente | — | não documentada | — | Sem base encontrada. |
| Tema: crer exige evidência | — | não documentada | — | Sem base encontrada. |
| Tema: há providência divina sobre a vida humana | +1 | explícita | Platão, *Apologia* 41c–d | No recorte do Sócrates da Apologia, os deuses não descuidam do homem bom. Atribuição circunscrita ao personagem documentado por Platão. |
| Tema: algo continua após a morte | 0 | explícita | *Apologia* 40c–41c | A morte é um sono sem sonhos ou uma mudança de lugar; ele não decide. |
| Tema: números e formas existem por si | — | não documentada | — | Sem base encontrada. |
| Tema: agir bem é questão de caráter | +0,5 | reconstruída | *Apologia* 29d–30b; *Laques*, *Eutífron* | Procura o que as virtudes são e exorta a cuidar da alma; não oferece regras de conduta. |
| Tema: a raiva deve ser superada | — | não documentada | — | Sem base encontrada. |
| Tema: devemos mais a quem é próximo | — | não documentada | — | Sem base encontrada. |
| Tema: obedecer à lei mesmo injusta | +0,5 | disputada | *Críton* 50a–54d; *Apologia* 29c–d | No *Críton* recusa fugir de uma condenação injusta; na *Apologia* diz que não obedeceria a uma ordem de parar de filosofar. A tensão é um debate clássico. |
| Tema: o que foi ganho com justiça é seu | — | não documentada | — | Sem base encontrada. |
| Tema: ser livre é não depender de ninguém | — | não documentada | — | Sem base encontrada. |
| Tema: fins políticos podem justificar matar inocentes | — | não documentada | Críton 49a–d | O recorte é matar deliberadamente inocentes como meio político. Defesa da resistência, guerra, mentira ou violência em geral, recusa de crueldade e fala de personagem não bastam para decidir esse limite. Atribuição anterior retirada até pesquisa específica. |
| Tema: a natureza tem valor por si | — | não documentada | — | Sem base encontrada. |

Cobertura: **11 de 12** afirmações e 4 de 18 temas.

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
| Tema: o passado fixa todas as decisões | — | não documentada | — | Sem base encontrada. |
| Tema: desigualdades devem favorecer os menos favorecidos | — | não documentada | Leis V 744e | Socorro aos pobres, igualdade de posses, crítica da exploração e utilidade marginal não estabelecem adesão nem oposição ao princípio da diferença institucional de Rawls. O número anterior foi suspenso para este recorte até pesquisa específica. |
| Tema: a pessoa acompanha a consciência | — | não aplicável | — | Debate com conceitos modernos que não se projetam sobre o autor. |
| Tema: teorias descrevem entidades inobserváveis | — | não aplicável | — | Debate com conceitos modernos que não se projetam sobre o autor. |
| Tema: gosto se discute | +1 | explícita | *Banquete* 210e–211b | O Belo em si é eterno e o mesmo para todos. |
| Tema: sentir dor basta para contar moralmente | — | não documentada | — | Sem base encontrada. |
| Tema: crer exige evidência | — | não documentada | — | Distingue opinião e conhecimento, mas aceita mitos e a nobre mentira para quem não filosofa; sem posição segura. |
| Tema: há providência divina sobre a vida humana | +1 | explícita | *Leis* X, 899d–905d | O argumento combate a ideia de que os deuses descuidam dos assuntos humanos, inclusive dos detalhes. Não promete imunidade humana a dificuldades. |
| Tema: algo continua após a morte | +1 | explícita | *Fédon* 105c–107a; *República* X 614b–621d | A alma é imortal; o mito de Er descreve o destino dela. |
| Tema: números e formas existem por si | +1 | explícita | *República* VI 509d–511e; *Fédon* 74a–75d | O igual em si e as Formas existem à parte das coisas sensíveis, que só participam delas. |
| Tema: agir bem é questão de caráter | +1 | reconstruída | *República* IV 443c–e | A justiça é uma ordem da alma, não um conjunto de atos externos. |
| Tema: a raiva deve ser superada | — | não documentada | Fédon 64d–67a; República IV 441e–442b | O tema agora pergunta especificamente sobre superar a raiva. Afirmações gerais sobre paixões, desejo, ascese, entusiasmo ou afetos inevitáveis não bastam para conservar o número anterior. Atribuição suspensa até pesquisa específica. |
| Tema: devemos mais a quem é próximo | -0,5 | explícita | *República* V 457c–464d | Os guardiões não têm família própria, para que todos se tratem como parentes. |
| Tema: obedecer à lei mesmo injusta | +0,5 | reconstruída | *Leis* IV 715c–d; *Críton* | Os governantes devem ser servidores das leis; o *Críton* dá a voz às leis da cidade. |
| Tema: o que foi ganho com justiça é seu | -1 | explícita | *República* III 416d–417b; *Leis* V 744d–745a | Os guardiões não têm propriedade; nas *Leis*, a riqueza máxima é limitada a quatro vezes o lote mínimo. |
| Tema: ser livre é não depender de ninguém | — | não documentada | — | Sem base encontrada. |
| Tema: fins políticos podem justificar matar inocentes | — | não documentada | República III 389b, 414b–c; Político 293c–e | O recorte é matar deliberadamente inocentes como meio político. Defesa da resistência, guerra, mentira ou violência em geral, recusa de crueldade e fala de personagem não bastam para decidir esse limite. Atribuição anterior retirada até pesquisa específica. |
| Tema: a natureza tem valor por si | — | não documentada | — | Sem base encontrada. |

Cobertura: **12 de 12** afirmações e 8 de 18 temas.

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
| Tema: o passado fixa todas as decisões | — | não documentada | Metafísica VI.3; Da Interpretação 9 | A fonte antes citada não estabelece, sem passos adicionais, uma resposta única sobre decisões sob condições exatamente idênticas. Causalidade, condicionamento social, imprevisibilidade e suspensão do juízo não equivalem a uma posição determinada neste contrafactual. Atribuição suspensa até pesquisa específica. |
| Tema: desigualdades devem favorecer os menos favorecidos | — | não documentada | Política II.5 | Socorro aos pobres, igualdade de posses, crítica da exploração e utilidade marginal não estabelecem adesão nem oposição ao princípio da diferença institucional de Rawls. O número anterior foi suspenso para este recorte até pesquisa específica. |
| Tema: a pessoa acompanha a consciência | — | não aplicável | — | Debate com conceitos modernos que não se projetam sobre o autor. |
| Tema: teorias descrevem entidades inobserváveis | — | não aplicável | — | Debate com conceitos modernos que não se projetam sobre o autor. |
| Tema: gosto se discute | +0,5 | reconstruída | *Poética* 6–14 | Há critérios para uma boa tragédia (unidade, enredo, catarse). |
| Tema: sentir dor basta para contar moralmente | — | não documentada | Política I.8, 1256b | Ausência de fala, contratos, direitos iguais ou proibição absoluta de matar não implica ausência de consideração moral direta pelo sofrimento. A referência anterior não basta para essa conclusão; atribuição suspensa até pesquisa específica. |
| Tema: crer exige evidência | — | não documentada | — | A *EN* I.3 pede a precisão própria de cada assunto, mas isso não responde à pergunta. |
| Tema: há providência divina sobre a vida humana | — | não documentada | Metafísica XII.9 1074b; EN X.8 1179a | A referência anterior não estabelece uma posição determinada sobre providência humana efetiva neste recorte. Suspensão de juízo, hipótese condicional, origem divina, crítica de uma prova e ausência de um Deus criador não equivalem automaticamente à mesma resposta; atribuição suspensa até pesquisa específica. |
| Tema: algo continua após a morte | -0,5 | disputada | *Da alma* II.1 413a; III.5 430a | A alma é a forma do corpo e não se separa dele; só o intelecto agente seria imortal, e sem memória. |
| Tema: números e formas existem por si | -0,5 | explícita | *Metafísica* I.9; VII.13; XIII.3 | Critica as Formas separadas: os universais existem nas coisas, e os objetos matemáticos são abstraídos delas. Não é nominalista, por isso não fica em −1. |
| Tema: agir bem é questão de caráter | +1 | explícita | *EN* II.1–6 | A virtude é uma disposição formada pelo hábito, e a mediania é definida pelo homem prudente. |
| Tema: a raiva deve ser superada | -1 | explícita | *Ética a Nicômaco* IV.5, 1125b–1126a | Elogia sentir raiva com as pessoas, na ocasião e na medida certas; a ausência de raiva devida também é um defeito. |
| Tema: devemos mais a quem é próximo | +1 | explícita | *EN* VIII.9–12; IX.2 1165a | Os deveres variam com a relação: aos pais, aos amigos e aos concidadãos devemos coisas diferentes. |
| Tema: obedecer à lei mesmo injusta | — | não documentada | — | Sem base encontrada. |
| Tema: o que foi ganho com justiça é seu | +0,5 | explícita | *Política* II.5 1263a; II.7 | Defende a propriedade privada com uso comum, contra Platão, e critica igualar as propriedades. |
| Tema: ser livre é não depender de ninguém | +0,5 | reconstruída | *Retórica* I.9 1367a; *Política* III.5 | É sinal do homem livre não viver às ordens de outro; mas ele aceita a escravidão natural, por isso não chega a +1. |
| Tema: fins políticos podem justificar matar inocentes | — | não documentada | — | Sem base encontrada. |
| Tema: a natureza tem valor por si | — | não documentada | Política I.8 1256b | O tema separa o valor próprio da natureza dos benefícios a humanos e animais sencientes. Elogiar o natural, admitir seu uso, condenar crueldade ou prescrever uma regra monástica não basta para decidir esse recorte. Atribuição suspensa até pesquisa específica. |

Cobertura: **12 de 12** afirmações e 8 de 18 temas.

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
| Tema: o passado fixa todas as decisões | -1 | reconstruída | *Carta a Meneceu* 133–134 | Distingue necessidade, acaso e o que depende de nós, recusando um destino que governe tudo. A resposta ao contrafactual moderno de condições idênticas é uma reconstrução, não uma tese de que decisões são eventos sem causa. |
| Tema: desigualdades devem favorecer os menos favorecidos | — | não documentada | — | Sem base encontrada. |
| Tema: a pessoa acompanha a consciência | — | não documentada | — | Sem base encontrada. |
| Tema: teorias descrevem entidades inobserváveis | +0,5 | reconstruída | *Carta a Heródoto* 38–41 | Infere corpos elementares e vazio a partir dos fenômenos. É aproximação histórica à crença em entidades inobserváveis, não uma posição sobre elétrons ou uma adesão à ciência contemporânea. |
| Tema: gosto se discute | — | não documentada | — | Sem base encontrada. |
| Tema: sentir dor basta para contar moralmente | — | não documentada | KD 32 | Ausência de fala, contratos, direitos iguais ou proibição absoluta de matar não implica ausência de consideração moral direta pelo sofrimento. A referência anterior não basta para essa conclusão; atribuição suspensa até pesquisa específica. |
| Tema: crer exige evidência | +0,5 | reconstruída | *Carta a Heródoto* 38, 50–52 | O critério é o que os sentidos atestam; o que não é evidente se julga pelo que é. Mas aceita várias explicações quando a evidência não decide. |
| Tema: há providência divina sobre a vida humana | -1 | reconstruída | *Máximas Principais* 1; *Carta a Meneceu* 123–124 | A bem-aventurança divina exclui perturbação e administração dos acontecimentos humanos. Reconstrução da negação de providência humana; não nega a existência de deuses. |
| Tema: algo continua após a morte | -1 | explícita | *Carta a Meneceu* 124–125; *Máximas* 2 | A morte não é nada para nós: quando ela está, nós não estamos. |
| Tema: números e formas existem por si | -1 | reconstruída | *Carta a Heródoto* 39–40 | Só existem átomos e vazio. |
| Tema: agir bem é questão de caráter | -0,5 | reconstruída | *Carta a Meneceu* 132 | As virtudes são inseparáveis da vida agradável, mas valem como meio para o prazer. |
| Tema: a raiva deve ser superada | — | não documentada | Carta a Meneceu 127–128; Máximas 29 | O tema agora pergunta especificamente sobre superar a raiva. Afirmações gerais sobre paixões, desejo, ascese, entusiasmo ou afetos inevitáveis não bastam para conservar o número anterior. Atribuição suspensa até pesquisa específica. |
| Tema: devemos mais a quem é próximo | +0,5 | reconstruída | *Máximas* 27–28; *Sentenças Vaticanas* 23 | A amizade é o maior bem da vida sábia. |
| Tema: obedecer à lei mesmo injusta | 0 | reconstruída | *Máximas* 31–38 | A justiça é um pacto de não causar dano; uma lei que deixou de ser útil deixa de ser justa, mas o sábio não viola pactos, porque nunca terá certeza de escapar. |
| Tema: o que foi ganho com justiça é seu | — | não documentada | — | Sem base encontrada. |
| Tema: ser livre é não depender de ninguém | +0,5 | reconstruída | *Sentenças Vaticanas* 77; *Carta a Meneceu* 130 | O maior fruto da autossuficiência é a liberdade. É liberdade pessoal, não política. |
| Tema: fins políticos podem justificar matar inocentes | — | não documentada | — | Sem base encontrada. |
| Tema: a natureza tem valor por si | — | não documentada | — | Sem base encontrada. |

Cobertura: **12 de 12** afirmações e 10 de 18 temas.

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
| Tema: o passado fixa todas as decisões | — | não documentada | — | Sem base encontrada. |
| Tema: desigualdades devem favorecer os menos favorecidos | — | não documentada | — | Sem base encontrada. |
| Tema: a pessoa acompanha a consciência | — | não aplicável | — | Debate com conceitos modernos que não se projetam sobre o autor. |
| Tema: teorias descrevem entidades inobserváveis | — | não aplicável | — | Debate com conceitos modernos que não se projetam sobre o autor. |
| Tema: gosto se discute | — | não documentada | — | Sem base encontrada. |
| Tema: sentir dor basta para contar moralmente | — | não documentada | — | Sem base encontrada. |
| Tema: crer exige evidência | — | não documentada | — | Sem base encontrada. |
| Tema: há providência divina sobre a vida humana | — | não documentada | — | Sem base encontrada. |
| Tema: algo continua após a morte | — | não documentada | — | Sem base encontrada. |
| Tema: números e formas existem por si | -1 | explícita | DL VI.53 | A Platão: "vejo a mesa, mas não a 'mesidade'". |
| Tema: agir bem é questão de caráter | +0,5 | reconstruída | DL VI.70–71 | O treino (*askēsis*) do corpo e da alma é o caminho da virtude. |
| Tema: a raiva deve ser superada | — | não documentada | DL VI.70–71 | O tema agora pergunta especificamente sobre superar a raiva. Afirmações gerais sobre paixões, desejo, ascese, entusiasmo ou afetos inevitáveis não bastam para conservar o número anterior. Atribuição suspensa até pesquisa específica. |
| Tema: devemos mais a quem é próximo | -0,5 | reconstruída | DL VI.63 | Dizia-se "cidadão do mundo". |
| Tema: obedecer à lei mesmo injusta | -1 | reconstruída | DL VI.20–21, 71 | "Falsificar a moeda": recusar as convenções da cidade em nome da natureza. |
| Tema: o que foi ganho com justiça é seu | — | não documentada | — | Sem base encontrada. |
| Tema: ser livre é não depender de ninguém | +1 | reconstruída | DL VI.38, 74–75 | Pede a Alexandre que saia do seu sol; vendido como escravo, manda vendê-lo a quem precise de um senhor. |
| Tema: fins políticos podem justificar matar inocentes | — | não documentada | — | Sem base encontrada. |
| Tema: a natureza tem valor por si | — | não documentada | — | Sem base encontrada. |

Cobertura: **6 de 12** afirmações e 5 de 18 temas.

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
| Tema: o passado fixa todas as decisões | — | não documentada | PH III.13–29 | A fonte antes citada não estabelece, sem passos adicionais, uma resposta única sobre decisões sob condições exatamente idênticas. Causalidade, condicionamento social, imprevisibilidade e suspensão do juízo não equivalem a uma posição determinada neste contrafactual. Atribuição suspensa até pesquisa específica. |
| Tema: desigualdades devem favorecer os menos favorecidos | — | não documentada | — | Sem base encontrada. |
| Tema: a pessoa acompanha a consciência | — | não aplicável | — | Debate com conceitos modernos que não se projetam sobre o autor. |
| Tema: teorias descrevem entidades inobserváveis | — | não aplicável | — | Debate com conceitos modernos que não se projetam sobre o autor. |
| Tema: gosto se discute | — | não documentada | — | Sem base encontrada. |
| Tema: sentir dor basta para contar moralmente | — | não documentada | — | Sem base encontrada. |
| Tema: crer exige evidência | +0,5 | reconstruída | PH I.13 | Não dá assentimento ao que não é evidente; só às aparências. Não afirma que crer seja um erro, porque isso seria outro dogma. |
| Tema: há providência divina sobre a vida humana | — | não documentada | PH III.2–12 | A referência anterior não estabelece uma posição determinada sobre providência humana efetiva neste recorte. Suspensão de juízo, hipótese condicional, origem divina, crítica de uma prova e ausência de um Deus criador não equivalem automaticamente à mesma resposta; atribuição suspensa até pesquisa específica. |
| Tema: algo continua após a morte | — | não documentada | — | Sem base encontrada. |
| Tema: números e formas existem por si | 0 | reconstruída | PH II.219–227 | Suspende o juízo sobre gêneros e espécies. |
| Tema: agir bem é questão de caráter | — | não documentada | — | Sem base encontrada. |
| Tema: a raiva deve ser superada | — | não documentada | PH I.25–30 | O tema agora pergunta especificamente sobre superar a raiva. Afirmações gerais sobre paixões, desejo, ascese, entusiasmo ou afetos inevitáveis não bastam para conservar o número anterior. Atribuição suspensa até pesquisa específica. |
| Tema: devemos mais a quem é próximo | — | não documentada | — | Sem base encontrada. |
| Tema: obedecer à lei mesmo injusta | +0,5 | reconstruída | PH I.17, 23–24 | Segue as leis e os costumes do lugar como guia da vida, sem afirmar que são justos. |
| Tema: o que foi ganho com justiça é seu | — | não documentada | — | Sem base encontrada. |
| Tema: ser livre é não depender de ninguém | — | não documentada | — | Sem base encontrada. |
| Tema: fins políticos podem justificar matar inocentes | — | não documentada | — | Sem base encontrada. |
| Tema: a natureza tem valor por si | — | não documentada | — | Sem base encontrada. |

Cobertura: **8 de 12** afirmações e 3 de 18 temas.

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
| Tema: o passado fixa todas as decisões | +1 | reconstruída | *Sobre a Providência* 5.8 | A cadeia do destino ordena todos os acontecimentos públicos e privados segundo uma lei duradoura. A aplicação à hipótese moderna de repetir uma decisão sob condições idênticas é uma reconstrução da necessidade estoica, não simples inferência de que tudo tem alguma causa. |
| Tema: desigualdades devem favorecer os menos favorecidos | — | não documentada | — | Sem base encontrada. |
| Tema: a pessoa acompanha a consciência | — | não aplicável | — | Debate com conceitos modernos que não se projetam sobre o autor. |
| Tema: teorias descrevem entidades inobserváveis | — | não aplicável | — | Debate com conceitos modernos que não se projetam sobre o autor. |
| Tema: gosto se discute | — | não documentada | — | Sem base encontrada. |
| Tema: sentir dor basta para contar moralmente | — | não documentada | Cartas 108.17–22; Sobre a Ira I.3 | Ausência de fala, contratos, direitos iguais ou proibição absoluta de matar não implica ausência de consideração moral direta pelo sofrimento. A referência anterior não basta para essa conclusão; atribuição suspensa até pesquisa específica. |
| Tema: crer exige evidência | — | não documentada | — | Sem base encontrada. |
| Tema: há providência divina sobre a vida humana | +1 | explícita | *Sobre a Providência* I–II | A providência inclui o cuidado divino com os bons; as dificuldades podem ser entendidas como parte desse cuidado. Ordem racional estoica não recebe valor neutro só por diferir do teísmo pessoal moderno. |
| Tema: algo continua após a morte | 0 | disputada | *Cartas* 24, 65, 102; *Consolação a Márcia* 19, 25–26 | Ora diz que a morte é extinção ou passagem, ora descreve a alma subindo. |
| Tema: números e formas existem por si | -0,5 | reconstruída | *Cartas* 58, 65; SEP `stoicism` | Expõe as ideias de Platão, mas, para os estoicos, só os corpos existem e os universais são conceitos. |
| Tema: agir bem é questão de caráter | +1 | explícita | *Cartas* 94–95 | Preceitos não bastam sem as doutrinas e a disposição do sábio. |
| Tema: a raiva deve ser superada | +1 | explícita | *Da Ira* I.8–12 | Rejeita a utilidade da ira: o homem bom pode proteger o pai por dever sem sentir raiva. Não se atribui a eliminação de todos os sentimentos. |
| Tema: devemos mais a quem é próximo | -0,5 | reconstruída | *Do ócio* IV; *Cartas* 95.52 | Somos membros de um grande corpo; há duas repúblicas, e a maior é a do mundo. |
| Tema: obedecer à lei mesmo injusta | — | não documentada | — | Sem base encontrada. |
| Tema: o que foi ganho com justiça é seu | — | não documentada | — | Sem base encontrada. |
| Tema: ser livre é não depender de ninguém | — | não documentada | — | Sem base encontrada. |
| Tema: fins políticos podem justificar matar inocentes | — | não documentada | Da clemência I | O recorte é matar deliberadamente inocentes como meio político. Defesa da resistência, guerra, mentira ou violência em geral, recusa de crueldade e fala de personagem não bastam para decidir esse limite. Atribuição anterior retirada até pesquisa específica. |
| Tema: a natureza tem valor por si | — | não documentada | Cícero, Da natureza dos deuses II.154–162 | O tema separa o valor próprio da natureza dos benefícios a humanos e animais sencientes. Elogiar o natural, admitir seu uso, condenar crueldade ou prescrever uma regra monástica não basta para decidir esse recorte. Atribuição suspensa até pesquisa específica. |

Cobertura: **12 de 12** afirmações e 7 de 18 temas.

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
| Tema: o passado fixa todas as decisões | — | não documentada | Meditações 10.5 | A fonte antes citada não estabelece, sem passos adicionais, uma resposta única sobre decisões sob condições exatamente idênticas. Causalidade, condicionamento social, imprevisibilidade e suspensão do juízo não equivalem a uma posição determinada neste contrafactual. Atribuição suspensa até pesquisa específica. |
| Tema: desigualdades devem favorecer os menos favorecidos | — | não documentada | — | Sem base encontrada. |
| Tema: a pessoa acompanha a consciência | — | não aplicável | — | Debate com conceitos modernos que não se projetam sobre o autor. |
| Tema: teorias descrevem entidades inobserváveis | — | não aplicável | — | Debate com conceitos modernos que não se projetam sobre o autor. |
| Tema: gosto se discute | — | não documentada | — | Sem base encontrada. |
| Tema: sentir dor basta para contar moralmente | — | não documentada | Meditações 6.23 | Ausência de fala, contratos, direitos iguais ou proibição absoluta de matar não implica ausência de consideração moral direta pelo sofrimento. A referência anterior não basta para essa conclusão; atribuição suspensa até pesquisa específica. |
| Tema: crer exige evidência | — | não documentada | — | Sem base encontrada. |
| Tema: há providência divina sobre a vida humana | +0,5 | disputada | *Meditações* II.11; IV.3; VI.10; IX.39 | Afirma a providência, mas volta várias vezes ao dilema "providência ou átomos" e diz que a conduta não muda em nenhum dos casos. |
| Tema: algo continua após a morte | 0 | explícita | *Meditações* IV.21; VII.32 | A morte é dispersão ou mudança; não decide. |
| Tema: números e formas existem por si | — | não documentada | — | Sem base encontrada. |
| Tema: agir bem é questão de caráter | +1 | reconstruída | *Meditações* VI.30; XI.18 | Exorta a si mesmo a ser simples, bom, justo e piedoso, a exemplo de Antonino. |
| Tema: a raiva deve ser superada | — | não documentada | Meditações XI.18; VII.24 | O tema agora pergunta especificamente sobre superar a raiva. Afirmações gerais sobre paixões, desejo, ascese, entusiasmo ou afetos inevitáveis não bastam para conservar o número anterior. Atribuição suspensa até pesquisa específica. |
| Tema: devemos mais a quem é próximo | -0,5 | reconstruída | *Meditações* VI.44; IV.4 | "Como Antonino, minha cidade é Roma; como homem, o mundo." |
| Tema: obedecer à lei mesmo injusta | — | não documentada | — | Sem base encontrada. |
| Tema: o que foi ganho com justiça é seu | — | não documentada | — | Sem base encontrada. |
| Tema: ser livre é não depender de ninguém | — | não documentada | — | A liberdade de que fala é interior; não responde à pergunta política. |
| Tema: fins políticos podem justificar matar inocentes | — | não documentada | — | Sem base encontrada. |
| Tema: a natureza tem valor por si | — | não documentada | — | Sem base encontrada. |

Cobertura: **10 de 12** afirmações e 4 de 18 temas.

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
| Tema: o passado fixa todas as decisões | — | não documentada | — | Sem base encontrada. |
| Tema: desigualdades devem favorecer os menos favorecidos | — | não documentada | — | Sem base encontrada. |
| Tema: a pessoa acompanha a consciência | — | não aplicável | — | Debate com conceitos modernos que não se projetam sobre o autor. |
| Tema: teorias descrevem entidades inobserváveis | — | não aplicável | — | Debate com conceitos modernos que não se projetam sobre o autor. |
| Tema: gosto se discute | +1 | explícita | *Sobre a Verdadeira Religião* 32.59 | A beleza é unidade, número e ordem: tem medida objetiva. |
| Tema: sentir dor basta para contar moralmente | — | não documentada | A Cidade de Deus I.20 | Ausência de fala, contratos, direitos iguais ou proibição absoluta de matar não implica ausência de consideração moral direta pelo sofrimento. A referência anterior não basta para essa conclusão; atribuição suspensa até pesquisa específica. |
| Tema: crer exige evidência | -0,5 | explícita | *Sermão* 43.9; *Da utilidade de crer* | "Crê para compreender": crer pela autoridade vem antes de entender, e é razoável. |
| Tema: há providência divina sobre a vida humana | +1 | explícita | *Confissões* III.11.19 | Apresenta Deus como quem cuida de cada pessoa e de todas; no episódio, o cuidado não depende de o autor já reconhecer Deus. |
| Tema: algo continua após a morte | +1 | explícita | *Cidade de Deus* XIII; XXII | Alma imortal e ressurreição do corpo. |
| Tema: números e formas existem por si | +1 | explícita | *Oitenta e três questões* q.46 | As ideias são formas eternas e imutáveis na mente de Deus. |
| Tema: agir bem é questão de caráter | +0,5 | reconstruída | *Tratado sobre a 1ª carta de João* 7.8 | "Ama e faz o que quiseres": a ordem do amor vem antes das regras. |
| Tema: a raiva deve ser superada | — | não documentada | Cidade de Deus XIV.9 | O tema agora pergunta especificamente sobre superar a raiva. Afirmações gerais sobre paixões, desejo, ascese, entusiasmo ou afetos inevitáveis não bastam para conservar o número anterior. Atribuição suspensa até pesquisa específica. |
| Tema: devemos mais a quem é próximo | +0,5 | explícita | *Da doutrina cristã* I.28.29 | Todos devem ser amados igualmente, mas, como não se pode ajudar a todos, cuida-se primeiro de quem a circunstância aproximou. |
| Tema: obedecer à lei mesmo injusta | -0,5 | explícita | *Do livre-arbítrio* I.5.11; *Cidade de Deus* XIX.17 | "Uma lei injusta não parece ser lei"; mas pede obediência à paz terrena. |
| Tema: o que foi ganho com justiça é seu | -0,5 | reconstruída | *Tratados sobre João* 6.25–26 | A propriedade existe por direito humano, dado pelos imperadores, não por natureza. |
| Tema: ser livre é não depender de ninguém | — | não documentada | — | Sem base encontrada. |
| Tema: fins políticos podem justificar matar inocentes | — | não documentada | Contra Fausto XXII.74–75; Contra a mentira | O recorte é matar deliberadamente inocentes como meio político. Defesa da resistência, guerra, mentira ou violência em geral, recusa de crueldade e fala de personagem não bastam para decidir esse limite. Atribuição anterior retirada até pesquisa específica. |
| Tema: a natureza tem valor por si | — | não documentada | Cidade de Deus XII.4; I.20 | O tema separa o valor próprio da natureza dos benefícios a humanos e animais sencientes. Elogiar o natural, admitir seu uso, condenar crueldade ou prescrever uma regra monástica não basta para decidir esse recorte. Atribuição suspensa até pesquisa específica. |

Cobertura: **11 de 12** afirmações e 9 de 18 temas.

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
| Tema: o passado fixa todas as decisões | -0,5 | reconstruída | *ST* I, q.115, a.4; I, q.83, a.1 | A influência dos corpos celestes não determina a vontade; o juízo racional permite escolhas não fixadas pelo instinto. É aproximação ao debate moderno, sem negar a providência. |
| Tema: desigualdades devem favorecer os menos favorecidos | — | não documentada | ST II-II, q.66, a.7 | Socorro aos pobres, igualdade de posses, crítica da exploração e utilidade marginal não estabelecem adesão nem oposição ao princípio da diferença institucional de Rawls. O número anterior foi suspenso para este recorte até pesquisa específica. |
| Tema: a pessoa acompanha a consciência | — | não aplicável | — | Debate com conceitos modernos que não se projetam sobre o autor. |
| Tema: teorias descrevem entidades inobserváveis | — | não aplicável | — | Debate com conceitos modernos que não se projetam sobre o autor. |
| Tema: gosto se discute | +0,5 | explícita | *ST* I, q.5, a.4, ad 1; q.39, a.8 | O belo tem condições objetivas: integridade, proporção e clareza. |
| Tema: sentir dor basta para contar moralmente | -1 | reconstruída | *Suma contra os Gentios* III.112, §§12–13, tradução de Vernon J. Bourke | A passagem explica proibições de crueldade animal por seus efeitos sobre os humanos ou por razões simbólicas. Aplicação reconstruída ao critério de consideração direta do teste; não se deduz ausência de sofrimento da ausência de razão. |
| Tema: crer exige evidência | -0,5 | explícita | *ST* II-II q.1 a.4; q.2 a.1, a.9 | A fé assente ao que não se vê, movida pela vontade e pela graça; há motivos de credibilidade, mas não evidência da coisa crida. |
| Tema: há providência divina sobre a vida humana | +1 | explícita | *ST* I, q.22, a.2; II-II, q.83, a.2 | A providência inclui particulares e atos humanos. A oração pode integrar as causas dispostas por ela sem mudar a vontade divina; isso não torna sua posição disputada entre providência e ausência de providência. |
| Tema: algo continua após a morte | +1 | explícita | *ST* I q.75 a.6; *Suma contra os gentios* IV.79 | A alma é incorruptível, e o corpo ressuscita. |
| Tema: números e formas existem por si | +0,5 | reconstruída | *ST* I q.15; q.85 a.1 | Os universais existem nas coisas e como ideias em Deus; o intelecto humano os abstrai. |
| Tema: agir bem é questão de caráter | +0,5 | explícita | *ST* I-II q.55–67; q.94 | Grande teoria das virtudes, mas também da lei natural. |
| Tema: a raiva deve ser superada | -1 | explícita | *ST* II-II, q.158, a.1 | A ira dirigida pela razão contra o vício pode ser boa e louvável; não se condena toda ira. |
| Tema: devemos mais a quem é próximo | +1 | explícita | *ST* II-II q.26 a.6–8; q.31 a.3 | A ordem da caridade manda amar mais e ajudar primeiro os mais próximos. |
| Tema: obedecer à lei mesmo injusta | -0,5 | explícita | *ST* I-II q.96 a.4 | Leis injustas não obrigam em consciência, salvo para evitar escândalo ou desordem. |
| Tema: o que foi ganho com justiça é seu | -0,5 | explícita | *ST* II-II q.66 a.2, a.7 | A posse privada é lícita, mas o uso deve ser comum; na necessidade extrema, tomar o alheio não é furto. |
| Tema: ser livre é não depender de ninguém | — | não documentada | — | Sem base encontrada. |
| Tema: fins políticos podem justificar matar inocentes | -1 | explícita | *ST* II-II, q.64, a.6 | Rejeita matar o inocente. A pergunta trata de morte deliberadamente escolhida como meio; não confunde isso com dano acidental ou com a discussão do duplo efeito. |
| Tema: a natureza tem valor por si | — | não documentada | Suma contra os gentios III.112; ST II-II q.64 a.1 | O tema separa o valor próprio da natureza dos benefícios a humanos e animais sencientes. Elogiar o natural, admitir seu uso, condenar crueldade ou prescrever uma regra monástica não basta para decidir esse recorte. Atribuição suspensa até pesquisa específica. |

Cobertura: **12 de 12** afirmações e 13 de 18 temas.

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
| Tema: o passado fixa todas as decisões | — | não documentada | O Príncipe 25 | A fonte antes citada não estabelece, sem passos adicionais, uma resposta única sobre decisões sob condições exatamente idênticas. Causalidade, condicionamento social, imprevisibilidade e suspensão do juízo não equivalem a uma posição determinada neste contrafactual. Atribuição suspensa até pesquisa específica. |
| Tema: desigualdades devem favorecer os menos favorecidos | — | não documentada | — | Sem base encontrada. |
| Tema: a pessoa acompanha a consciência | — | não aplicável | — | Debate com conceitos modernos que não se projetam sobre o autor. |
| Tema: teorias descrevem entidades inobserváveis | — | não aplicável | — | Debate com conceitos modernos que não se projetam sobre o autor. |
| Tema: gosto se discute | — | não documentada | — | Sem base encontrada. |
| Tema: sentir dor basta para contar moralmente | — | não documentada | — | Sem base encontrada. |
| Tema: crer exige evidência | — | não documentada | — | Sem base encontrada. |
| Tema: há providência divina sobre a vida humana | — | não documentada | — | Sem base encontrada. |
| Tema: algo continua após a morte | — | não documentada | — | Sem base encontrada. |
| Tema: números e formas existem por si | — | não documentada | — | Sem base encontrada. |
| Tema: agir bem é questão de caráter | -0,5 | reconstruída | *O Príncipe* 15 | O príncipe precisa aprender a poder não ser bom; a *virtù* política não é a virtude moral. |
| Tema: a raiva deve ser superada | — | não documentada | — | Sem base encontrada. |
| Tema: devemos mais a quem é próximo | — | não documentada | — | Sem base encontrada. |
| Tema: obedecer à lei mesmo injusta | — | não documentada | — | Sem base encontrada. |
| Tema: o que foi ganho com justiça é seu | 0 | disputada | *O Príncipe* 17; *Discursos* I.37 | Manda o príncipe não tocar nos bens dos súditos, mas elogia as repúblicas que mantêm o público rico e os cidadãos pobres. |
| Tema: ser livre é não depender de ninguém | +0,5 | reconstruída | *Discursos* I.16; II.2; SEP `republicanism` | A liberdade das cidades é não viver sob a vontade de outro; a leitura republicana de Skinner e Pettit parte dele. |
| Tema: fins políticos podem justificar matar inocentes | — | não documentada | O Príncipe 8, 15, 18; Discursos I.9 | O recorte é matar deliberadamente inocentes como meio político. Defesa da resistência, guerra, mentira ou violência em geral, recusa de crueldade e fala de personagem não bastam para decidir esse limite. Atribuição anterior retirada até pesquisa específica. |
| Tema: a natureza tem valor por si | — | não documentada | — | Sem base encontrada. |

Cobertura: **8 de 12** afirmações e 3 de 18 temas.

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
| Tema: o passado fixa todas as decisões | — | não documentada | — | Sem base encontrada. |
| Tema: desigualdades devem favorecer os menos favorecidos | — | não documentada | — | Sem base encontrada. |
| Tema: a pessoa acompanha a consciência | — | não aplicável | — | Debate com conceitos modernos que não se projetam sobre o autor. |
| Tema: teorias descrevem entidades inobserváveis | — | não aplicável | — | Debate com conceitos modernos que não se projetam sobre o autor. |
| Tema: gosto se discute | — | não documentada | — | Sem base encontrada. |
| Tema: sentir dor basta para contar moralmente | +0,5 | reconstruída | *Ensaios* II.11, final | A condenação da crueldade e a benevolência para com animais sustentam consideração por eles. Aproximação ao critério de sofrimento, sem atribuir uma teoria moderna de condições necessárias e suficientes. |
| Tema: crer exige evidência | 0 | disputada | *Ensaios* II.12; III.11 | Na "Apologia de Raymond Sebond", a fé vem da graça, não da razão (fideísmo); em "Dos coxos", pede prova antes de condenar feiticeiras: "é dar um preço alto às próprias conjecturas queimar um homem vivo por elas". |
| Tema: há providência divina sobre a vida humana | — | não documentada | — | Sem base encontrada. |
| Tema: algo continua após a morte | — | não documentada | — | Sem base encontrada. |
| Tema: números e formas existem por si | — | não documentada | — | Sem base encontrada. |
| Tema: agir bem é questão de caráter | — | não documentada | — | Sem base encontrada. |
| Tema: a raiva deve ser superada | — | não documentada | Ensaios III.10; III.13 | O tema agora pergunta especificamente sobre superar a raiva. Afirmações gerais sobre paixões, desejo, ascese, entusiasmo ou afetos inevitáveis não bastam para conservar o número anterior. Atribuição suspensa até pesquisa específica. |
| Tema: devemos mais a quem é próximo | — | não documentada | — | Sem base encontrada. |
| Tema: obedecer à lei mesmo injusta | +1 | explícita | *Ensaios* I.23; III.13 | "As leis mantêm o crédito não por serem justas, mas por serem leis"; desconfia de toda inovação. |
| Tema: o que foi ganho com justiça é seu | — | não documentada | — | Sem base encontrada. |
| Tema: ser livre é não depender de ninguém | — | não documentada | — | Sem base encontrada. |
| Tema: fins políticos podem justificar matar inocentes | — | não documentada | Ensaios III.1 | O recorte é matar deliberadamente inocentes como meio político. Defesa da resistência, guerra, mentira ou violência em geral, recusa de crueldade e fala de personagem não bastam para decidir esse limite. Atribuição anterior retirada até pesquisa específica. |
| Tema: a natureza tem valor por si | +0,5 | reconstruída | *Ensaios* II.11, final | Estende um dever de humanidade e respeito a árvores e plantas. Aproximação limitada ao valor para além dos seres sencientes; não lhe atribui uma teoria moderna do valor dos ecossistemas. |

Cobertura: **9 de 12** afirmações e 4 de 18 temas.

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
| Tema: o passado fixa todas as decisões | — | não documentada | Of Liberty and Necessity | A fonte antes citada não estabelece, sem passos adicionais, uma resposta única sobre decisões sob condições exatamente idênticas. Causalidade, condicionamento social, imprevisibilidade e suspensão do juízo não equivalem a uma posição determinada neste contrafactual. Atribuição suspensa até pesquisa específica. |
| Tema: desigualdades devem favorecer os menos favorecidos | — | não documentada | Leviatã 30 | Socorro aos pobres, igualdade de posses, crítica da exploração e utilidade marginal não estabelecem adesão nem oposição ao princípio da diferença institucional de Rawls. O número anterior foi suspenso para este recorte até pesquisa específica. |
| Tema: a pessoa acompanha a consciência | — | não documentada | — | Sem base encontrada. |
| Tema: teorias descrevem entidades inobserváveis | — | não aplicável | — | Debate com conceitos modernos que não se projetam sobre o autor. |
| Tema: gosto se discute | — | não documentada | — | Sem base encontrada. |
| Tema: sentir dor basta para contar moralmente | — | não documentada | Leviatã 14 | Ausência de fala, contratos, direitos iguais ou proibição absoluta de matar não implica ausência de consideração moral direta pelo sofrimento. A referência anterior não basta para essa conclusão; atribuição suspensa até pesquisa específica. |
| Tema: crer exige evidência | — | não documentada | — | Sem base encontrada. |
| Tema: há providência divina sobre a vida humana | — | não documentada | — | Deus é incompreensível; Hobbes evita atributos que respondam à pergunta. |
| Tema: algo continua após a morte | +0,5 | disputada | *Leviatã* 38, 44 | Nega a imortalidade natural da alma, mas aceita a ressurreição (mortalismo cristão); há quem leia isso como prudência. |
| Tema: números e formas existem por si | -1 | explícita | *Leviatã* 4 | Não há nada universal além dos nomes. |
| Tema: agir bem é questão de caráter | -0,5 | reconstruída | *Leviatã* 15 | As virtudes morais são as leis de natureza, meios para a paz. |
| Tema: a raiva deve ser superada | — | não documentada | Leviatã 6, 11 | O tema agora pergunta especificamente sobre superar a raiva. Afirmações gerais sobre paixões, desejo, ascese, entusiasmo ou afetos inevitáveis não bastam para conservar o número anterior. Atribuição suspensa até pesquisa específica. |
| Tema: devemos mais a quem é próximo | — | não documentada | — | Sem base encontrada. |
| Tema: obedecer à lei mesmo injusta | +1 | explícita | *Leviatã* 18, 21 | O soberano não comete injustiça contra os súditos; a exceção é a própria preservação. |
| Tema: o que foi ganho com justiça é seu | -1 | explícita | *Leviatã* 24, 29 | A propriedade existe pelo soberano, e o súdito não a tem contra ele. |
| Tema: ser livre é não depender de ninguém | -1 | explícita | *Leviatã* 21 | Liberdade é ausência de impedimentos externos; o cidadão de Luca não é mais livre que o de Constantinopla por isso. |
| Tema: fins políticos podem justificar matar inocentes | — | não documentada | Leviatã 18 | O recorte é matar deliberadamente inocentes como meio político. Defesa da resistência, guerra, mentira ou violência em geral, recusa de crueldade e fala de personagem não bastam para decidir esse limite. Atribuição anterior retirada até pesquisa específica. |
| Tema: a natureza tem valor por si | — | não documentada | — | Sem base encontrada. |

Cobertura: **12 de 12** afirmações e 6 de 18 temas.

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
| 5. É possível ter certeza | +1 | explícita | *Meditações* II | "Eu sou, eu existo" é necessariamente verdadeiro cada vez que o penso, e resiste a qualquer dúvida. |
| 6. Existe uma realidade divina | +1 | explícita | *Meditações* III, V | Prova a existência de Deus por dois argumentos. |
| 7. Há certo e errado para todos | +0,5 | reconstruída | *Discurso* III; carta a Elisabeth, 4/8/1645 | Busca uma moral firme e universal, ainda que provisória. |
| 8. O que importa é o resultado | -0,5 | reconstruída | carta a Elisabeth, 4/8/1645 | O bem supremo é a resolução firme de fazer o melhor; o resultado não depende de nós. |
| 9. Prazer é o centro da vida boa | -0,5 | disputada | cartas a Elisabeth (1645); *As Paixões da Alma* §212 | A virtude é o bem supremo, mas a satisfação e as alegrias das paixões fazem parte da vida feliz. |
| 10. O indivíduo vem antes do grupo | — | não documentada | — | Sem base encontrada. |
| 11. O sentido da vida é criado por nós | — | não documentada | — | Sem base encontrada. |
| 12. As instituições precisam mudar | -1 | explícita | *Discurso* II, III | Obedecer às leis e aos costumes do país; não pretende reformar o Estado. |
| Tema: o passado fixa todas as decisões | — | não documentada | Princípios II.37; I.40–41 | A fonte antes citada não estabelece, sem passos adicionais, uma resposta única sobre decisões sob condições exatamente idênticas. Causalidade, condicionamento social, imprevisibilidade e suspensão do juízo não equivalem a uma posição determinada neste contrafactual. Atribuição suspensa até pesquisa específica. |
| Tema: desigualdades devem favorecer os menos favorecidos | — | não documentada | — | Sem base encontrada. |
| Tema: a pessoa acompanha a consciência | — | não documentada | — | Sem base encontrada. |
| Tema: teorias descrevem entidades inobserváveis | +0,5 | reconstruída | *Princípios da Filosofia* IV.201–206 | Afirma partículas imperceptíveis, mas distingue certeza moral e certeza metafísica e admite mecanismos particulares alternativos. A aproximação ao realismo contemporâneo é limitada; não é uma tese sobre elétrons. |
| Tema: gosto se discute | — | não documentada | — | Sem base encontrada. |
| Tema: sentir dor basta para contar moralmente | — | não documentada | Discurso V; carta a Newcastle, 23/11/1646 | Ausência de fala, contratos, direitos iguais ou proibição absoluta de matar não implica ausência de consideração moral direta pelo sofrimento. A referência anterior não basta para essa conclusão; atribuição suspensa até pesquisa específica. |
| Tema: crer exige evidência | +0,5 | explícita | *Meditações* IV | O erro vem de julgar além do que se percebe clara e distintamente; mas ele exclui as verdades da fé (*Discurso* III). |
| Tema: há providência divina sobre a vida humana | — | não documentada | Meditações IV; Princípios I.28 | A referência anterior não estabelece uma posição determinada sobre providência humana efetiva neste recorte. Suspensão de juízo, hipótese condicional, origem divina, crítica de uma prova e ausência de um Deus criador não equivalem automaticamente à mesma resposta; atribuição suspensa até pesquisa específica. |
| Tema: algo continua após a morte | +0,5 | explícita | Sinopse das *Meditações* | A distinção entre mente e corpo basta para esperar a imortalidade, embora não a demonstre. |
| Tema: números e formas existem por si | +1 | explícita | *Meditações* V | O triângulo tem uma natureza verdadeira e imutável, que não depende da minha mente, exista ou não um triângulo no mundo. |
| Tema: agir bem é questão de caráter | +0,5 | explícita | *As paixões da alma* 153, 161; *Discurso* III | A generosidade é "a chave de todas as outras virtudes" (art. 161); a moral provisória é feita de máximas de conduta. |
| Tema: a raiva deve ser superada | — | não documentada | As paixões da alma 211–212 | O tema agora pergunta especificamente sobre superar a raiva. Afirmações gerais sobre paixões, desejo, ascese, entusiasmo ou afetos inevitáveis não bastam para conservar o número anterior. Atribuição suspensa até pesquisa específica. |
| Tema: devemos mais a quem é próximo | — | não documentada | — | Sem base encontrada. |
| Tema: obedecer à lei mesmo injusta | +0,5 | explícita | *Discurso* III | A primeira máxima é obedecer às leis e aos costumes do país. |
| Tema: o que foi ganho com justiça é seu | — | não documentada | — | Sem base encontrada. |
| Tema: ser livre é não depender de ninguém | — | não documentada | — | Sem base encontrada. |
| Tema: fins políticos podem justificar matar inocentes | — | não documentada | — | Sem base encontrada. |
| Tema: a natureza tem valor por si | — | não documentada | Discurso VI | O tema separa o valor próprio da natureza dos benefícios a humanos e animais sencientes. Elogiar o natural, admitir seu uso, condenar crueldade ou prescrever uma regra monástica não basta para decidir esse recorte. Atribuição suspensa até pesquisa específica. |

Cobertura: **10 de 12** afirmações e 6 de 18 temas.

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
| Tema: o passado fixa todas as decisões | +1 | explícita | *Ética* I, prop. 29 | Nada na natureza é contingente: os acontecimentos são determinados pela necessidade da natureza divina. |
| Tema: desigualdades devem favorecer os menos favorecidos | — | não documentada | — | Sem base encontrada. |
| Tema: a pessoa acompanha a consciência | — | não documentada | — | Sem base encontrada. |
| Tema: teorias descrevem entidades inobserváveis | — | não documentada | — | Sem base encontrada. |
| Tema: gosto se discute | — | não documentada | Ética I, apêndice | Negar um belo independente do observador, adotar o prazer como critério ou observar contrastes culturais não basta para concluir que razões nunca qualificam melhor uma avaliação estética. A atribuição negativa anterior foi retirada. |
| Tema: sentir dor basta para contar moralmente | — | não documentada | Ética IV, prop. 37, escólio 1 | Ausência de fala, contratos, direitos iguais ou proibição absoluta de matar não implica ausência de consideração moral direta pelo sofrimento. A referência anterior não basta para essa conclusão; atribuição suspensa até pesquisa específica. |
| Tema: crer exige evidência | 0 | disputada | *Tratado teológico-político* XIV–XV | Para a filosofia, só ideias adequadas; mas a fé pede apenas obediência e piedade, não verdade, e ele a deixa livre. |
| Tema: há providência divina sobre a vida humana | -1 | explícita | *Ética* I, apêndice | Rejeita uma natureza orientada por fins e interesses humanos. A necessidade natural não equivale ao cuidado providencial definido no teste; não se usa apenas a frase de que Deus não tem paixões. |
| Tema: algo continua após a morte | 0 | disputada | *Ética* V prop. 21, 23 | Algo da mente é eterno, mas sem memória nem imaginação; os intérpretes divergem sobre o que sobra da pessoa. |
| Tema: números e formas existem por si | 0 | disputada | *Ética* II prop. 40 esc. 1; *Tratado da emenda do intelecto* 95–96 | Universais como "homem" e "cavalo" nascem de imagens confusas, mas as essências (como a do círculo) são eternas em Deus. |
| Tema: agir bem é questão de caráter | +0,5 | reconstruída | *Ética* IV prop. 18 esc.; prop. 67–73 | A ética descreve o "homem livre", guiado pela razão, mais do que regras. |
| Tema: a raiva deve ser superada | — | não documentada | Ética V prop. 3 | O tema agora pergunta especificamente sobre superar a raiva. Afirmações gerais sobre paixões, desejo, ascese, entusiasmo ou afetos inevitáveis não bastam para conservar o número anterior. Atribuição suspensa até pesquisa específica. |
| Tema: devemos mais a quem é próximo | — | não documentada | — | Sem base encontrada. |
| Tema: obedecer à lei mesmo injusta | +0,5 | explícita | *Tratado teológico-político* XX | Agir conforme as leis do soberano, com liberdade de pensar e de dizer o que pensa. |
| Tema: o que foi ganho com justiça é seu | — | não documentada | — | Sem base encontrada. |
| Tema: ser livre é não depender de ninguém | +0,5 | explícita | *Tratado político* II.9–11 | Distingue quem está "sob o próprio direito" de quem está "sob o direito de outro". |
| Tema: fins políticos podem justificar matar inocentes | — | não documentada | — | Sem base encontrada. |
| Tema: a natureza tem valor por si | — | não documentada | Ética IV prop. 37 esc. 1 | O tema separa o valor próprio da natureza dos benefícios a humanos e animais sencientes. Elogiar o natural, admitir seu uso, condenar crueldade ou prescrever uma regra monástica não basta para decidir esse recorte. Atribuição suspensa até pesquisa específica. |

Cobertura: **12 de 12** afirmações e 8 de 18 temas.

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
| Tema: o passado fixa todas as decisões | — | não documentada | — | Sem base encontrada. |
| Tema: desigualdades devem favorecer os menos favorecidos | — | não documentada | Segundo Tratado §27; Primeiro Tratado §42 | Socorro aos pobres, igualdade de posses, crítica da exploração e utilidade marginal não estabelecem adesão nem oposição ao princípio da diferença institucional de Rawls. O número anterior foi suspenso para este recorte até pesquisa específica. |
| Tema: a pessoa acompanha a consciência | +1 | explícita | *Ensaio sobre o Entendimento Humano* II.27.15 | No exemplo do príncipe e do sapateiro, a consciência da vida passada acompanha a mesma pessoa em outro corpo. Isso não resolve o caso de cópias simultâneas nem endossa qualquer teletransportador. |
| Tema: teorias descrevem entidades inobserváveis | — | não documentada | Ensaio IV.3.25–26 | A fonte anteriormente usada não basta para uma posição neste recorte: falar de instrumentos, limitar o conhecimento das essências ou defender uma forma particular de realismo exige distinguir crença, conhecimento e aceitação de teorias. Atribuição suspensa até pesquisa específica. |
| Tema: gosto se discute | — | não documentada | — | Sem base encontrada. |
| Tema: sentir dor basta para contar moralmente | — | não documentada | Alguns Pensamentos sobre a Educação §116 | Ausência de fala, contratos, direitos iguais ou proibição absoluta de matar não implica ausência de consideração moral direta pelo sofrimento. A referência anterior não basta para essa conclusão; atribuição suspensa até pesquisa específica. |
| Tema: crer exige evidência | +1 | explícita | *Ensaio* IV.19.1; IV.18 | O amor à verdade é não receber nenhuma proposição com mais segurança do que as provas permitem; mesmo a revelação é julgada pela razão. |
| Tema: há providência divina sobre a vida humana | — | não documentada | Segundo tratado II.6 | A referência anterior não estabelece uma posição determinada sobre providência humana efetiva neste recorte. Suspensão de juízo, hipótese condicional, origem divina, crítica de uma prova e ausência de um Deus criador não equivalem automaticamente à mesma resposta; atribuição suspensa até pesquisa específica. |
| Tema: algo continua após a morte | +1 | explícita | *Ensaio* II.27.26; IV.18.7 | Ressurreição e juízo, onde a pessoa responde pelo que fez. |
| Tema: números e formas existem por si | -1 | explícita | *Ensaio* III.3.11 | Gerais e universais são criaturas do entendimento. |
| Tema: agir bem é questão de caráter | 0 | disputada | *Ensaio* II.28; *Alguns pensamentos sobre a educação* §§33, 135 | A moral é obediência a uma lei; mas, na educação, a virtude formada pelo hábito vem em primeiro lugar. |
| Tema: a raiva deve ser superada | — | não documentada | — | Sem base encontrada. |
| Tema: devemos mais a quem é próximo | — | não documentada | — | Sem base encontrada. |
| Tema: obedecer à lei mesmo injusta | -1 | explícita | *Segundo tratado* XIX | O povo tem direito de resistir ao governo que viola a confiança recebida. |
| Tema: o que foi ganho com justiça é seu | +0,5 | explícita | *Segundo tratado* V; XI.138–140 | A propriedade nasce do trabalho, e impostos só com o consentimento da maioria; mas há a ressalva de deixar "o bastante e tão bom" aos outros. |
| Tema: ser livre é não depender de ninguém | +0,5 | explícita | *Segundo tratado* IV.22; VI.57 | Liberdade é não estar sujeito à vontade inconstante, incerta e arbitrária de outro homem. |
| Tema: fins políticos podem justificar matar inocentes | — | não documentada | — | Sem base encontrada. |
| Tema: a natureza tem valor por si | — | não documentada | Segundo tratado V.37, 42 | O tema separa o valor próprio da natureza dos benefícios a humanos e animais sencientes. Elogiar o natural, admitir seu uso, condenar crueldade ou prescrever uma regra monástica não basta para decidir esse recorte. Atribuição suspensa até pesquisa específica. |

Cobertura: **12 de 12** afirmações e 8 de 18 temas.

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
| Tema: o passado fixa todas as decisões | +1 | reconstruída | *Investigação sobre o Entendimento Humano* VIII.1 | Defende a necessidade das ações pela uniformidade da relação entre motivos, caráter e condutas. A tradução para a hipótese de repetição exata é uma reconstrução; não lhe atribui uma necessidade metafísica além de sua análise da causalidade. |
| Tema: desigualdades devem favorecer os menos favorecidos | — | não documentada | Investigação sobre os Princípios da Moral III.2 | Socorro aos pobres, igualdade de posses, crítica da exploração e utilidade marginal não estabelecem adesão nem oposição ao princípio da diferença institucional de Rawls. O número anterior foi suspenso para este recorte até pesquisa específica. |
| Tema: a pessoa acompanha a consciência | — | não documentada | Tratado 1.4.6; Parfit, Reasons and Persons, ap. J | A crítica a um eu permanente não determina a resposta à transferência da consciência nem à identidade de uma cópia. Atribuição anterior retirada; falta base específica para este cenário. |
| Tema: teorias descrevem entidades inobserváveis | — | não aplicável | — | Debate com conceitos modernos que não se projetam sobre o autor. |
| Tema: gosto se discute | +0,5 | explícita | “Do Padrão do Gosto” (1757) | A base sentimental da beleza não iguala todos os julgamentos: prática, comparação, delicadeza e afastamento de preconceitos qualificam a apreciação. Admite diferenças de temperamento e contexto que não se eliminam por um padrão único. |
| Tema: sentir dor basta para contar moralmente | — | não documentada | — | Sem base encontrada. |
| Tema: crer exige evidência | +1 | explícita | *Investigação sobre o entendimento* X | O sábio proporciona sua crença à evidência. |
| Tema: há providência divina sobre a vida humana | — | não documentada | Diálogos sobre a religião natural XI–XII | A referência anterior não estabelece uma posição determinada sobre providência humana efetiva neste recorte. Suspensão de juízo, hipótese condicional, origem divina, crítica de uma prova e ausência de um Deus criador não equivalem automaticamente à mesma resposta; atribuição suspensa até pesquisa específica. |
| Tema: algo continua após a morte | -1 | explícita | "Da imortalidade da alma" (1777) | Os argumentos pela imortalidade não se sustentam. |
| Tema: números e formas existem por si | -1 | explícita | *Tratado* 1.1.7 | Toda ideia abstrata é uma ideia particular usada de modo geral. |
| Tema: agir bem é questão de caráter | +1 | explícita | *Tratado* 3.2.1; 3.3.1 | As ações só têm mérito como sinais do caráter; a virtude é uma qualidade da mente aprovada por quem a observa. |
| Tema: a raiva deve ser superada | — | não documentada | Tratado 2.3.3 | O tema agora pergunta especificamente sobre superar a raiva. Afirmações gerais sobre paixões, desejo, ascese, entusiasmo ou afetos inevitáveis não bastam para conservar o número anterior. Atribuição suspensa até pesquisa específica. |
| Tema: devemos mais a quem é próximo | +0,5 | explícita | *Tratado* 3.2.2; 3.3.3 | A generosidade humana é limitada e começa pelos próximos; a moral corrige isso, mas parte daí. |
| Tema: obedecer à lei mesmo injusta | +0,5 | explícita | *Tratado* 3.2.10; "Do contrato original" | Resistir só em casos extremos de tirania. |
| Tema: o que foi ganho com justiça é seu | +0,5 | explícita | *Investigação sobre os princípios da moral* III | A igualdade perfeita de bens é impraticável e destruiria a indústria; a estabilidade da posse é base da justiça. |
| Tema: ser livre é não depender de ninguém | — | não documentada | — | Sem base encontrada. |
| Tema: fins políticos podem justificar matar inocentes | — | não documentada | — | Sem base encontrada. |
| Tema: a natureza tem valor por si | — | não documentada | — | Sem base encontrada. |

Cobertura: **9 de 12** afirmações e 9 de 18 temas.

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
| Tema: o passado fixa todas as decisões | — | não documentada | — | Sem base encontrada. |
| Tema: desigualdades devem favorecer os menos favorecidos | — | não documentada | Contrato Social II.11 | Socorro aos pobres, igualdade de posses, crítica da exploração e utilidade marginal não estabelecem adesão nem oposição ao princípio da diferença institucional de Rawls. O número anterior foi suspenso para este recorte até pesquisa específica. |
| Tema: a pessoa acompanha a consciência | — | não documentada | — | Sem base encontrada. |
| Tema: teorias descrevem entidades inobserváveis | — | não documentada | — | Sem base encontrada. |
| Tema: gosto se discute | — | não documentada | — | Sem base encontrada. |
| Tema: sentir dor basta para contar moralmente | +1 | explícita | *Discurso sobre a Origem e os Fundamentos da Desigualdade*, prefácio | A sensibilidade, em vez da razão, fundamenta a participação dos animais no direito natural e obrigações humanas para com eles. Essa proteção não exclui conflitos de autopreservação. |
| Tema: crer exige evidência | -0,5 | explícita | *Emílio* IV ("Profissão de fé do vigário saboiano") | O sentimento interior guia onde a razão não decide. |
| Tema: há providência divina sobre a vida humana | +0,5 | reconstruída | Carta a Voltaire sobre a Providência (18/08/1756) | Defende providência geral e uma ordem benfazeja, sem convertê-las em favores particulares ou garantia de que cada acontecimento beneficie uma pessoa. Aproximação ao cuidado providencial humano, com esse limite. |
| Tema: algo continua após a morte | +0,5 | explícita | *Emílio* IV | O vigário espera a imortalidade da alma, sem a demonstrar. |
| Tema: números e formas existem por si | — | não documentada | — | Sem base encontrada. |
| Tema: agir bem é questão de caráter | — | não documentada | — | Sem base encontrada. |
| Tema: a raiva deve ser superada | — | não documentada | Emílio IV | O tema agora pergunta especificamente sobre superar a raiva. Afirmações gerais sobre paixões, desejo, ascese, entusiasmo ou afetos inevitáveis não bastam para conservar o número anterior. Atribuição suspensa até pesquisa específica. |
| Tema: devemos mais a quem é próximo | +0,5 | explícita | *Emílio* I | Desconfiar dos cosmopolitas que buscam nos livros os deveres que desdenham em casa. |
| Tema: obedecer à lei mesmo injusta | — | não documentada | — | Uma lei da vontade geral não pode ser injusta por definição (*Contrato* II.6), o que não responde à pergunta. |
| Tema: o que foi ganho com justiça é seu | -1 | explícita | *Discurso sobre a desigualdade* II; *Contrato social* I.9 | "O primeiro que, tendo cercado um terreno, disse 'isto é meu'…"; o Estado é senhor dos bens dos membros. |
| Tema: ser livre é não depender de ninguém | +1 | explícita | *Contrato social* II.11; *Emílio* II | Nenhum cidadão tão rico que possa comprar outro, nem tão pobre que precise se vender; a dependência dos homens é a que corrompe. |
| Tema: fins políticos podem justificar matar inocentes | — | não documentada | — | Sem base encontrada. |
| Tema: a natureza tem valor por si | — | não documentada | Emílio I | O tema separa o valor próprio da natureza dos benefícios a humanos e animais sencientes. Elogiar o natural, admitir seu uso, condenar crueldade ou prescrever uma regra monástica não basta para decidir esse recorte. Atribuição suspensa até pesquisa específica. |

Cobertura: **9 de 12** afirmações e 7 de 18 temas.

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
| Tema: o passado fixa todas as decisões | — | não documentada | CRP A189/B232 | A fonte antes citada não estabelece, sem passos adicionais, uma resposta única sobre decisões sob condições exatamente idênticas. Causalidade, condicionamento social, imprevisibilidade e suspensão do juízo não equivalem a uma posição determinada neste contrafactual. Atribuição suspensa até pesquisa específica. |
| Tema: desigualdades devem favorecer os menos favorecidos | — | não documentada | MC 6:326 | Socorro aos pobres, igualdade de posses, crítica da exploração e utilidade marginal não estabelecem adesão nem oposição ao princípio da diferença institucional de Rawls. O número anterior foi suspenso para este recorte até pesquisa específica. |
| Tema: a pessoa acompanha a consciência | — | não documentada | — | Sem base encontrada. |
| Tema: teorias descrevem entidades inobserváveis | — | não documentada | — | Sem base encontrada. |
| Tema: gosto se discute | +0,5 | reconstruída | *Crítica do Juízo* §§33 e 56–57 | O juízo de gosto não se decide por provas conceituais, mas admite discussão e pretensão à concordância. Aproximação limitada à possibilidade de fundamentar melhor uma apreciação, não demonstração objetiva da beleza. |
| Tema: sentir dor basta para contar moralmente | -1 | reconstruída | *Metafísica dos Costumes* 6:443, §17 | A proibição de crueldade animal é apresentada como dever do agente para consigo, porque afeta sua disposição moral. É reconstrução para o critério de relevância direta do sofrimento; não exige fala atual dos pacientes morais. |
| Tema: crer exige evidência | -0,5 | reconstruída | *Crítica da razão pura* B xxx; *Crítica da razão prática* 5:122–132 | "Tive de suprimir o saber para dar lugar à fé": crer em Deus e na imortalidade se justifica pela razão prática, não por evidência. |
| Tema: há providência divina sobre a vida humana | +0,5 | reconstruída | *Crítica da razão prática* 5:124–132 | Postula um Deus moral que proporciona a felicidade à virtude, sem conhecimento teórico dele. |
| Tema: algo continua após a morte | +0,5 | explícita | *Crítica da razão prática* 5:122 | A imortalidade é um postulado, não um conhecimento. |
| Tema: números e formas existem por si | 0 | reconstruída | *Crítica da razão pura* A713/B741 | Os objetos da matemática são construídos na intuição pura: nem coisas em si, nem só nomes. |
| Tema: agir bem é questão de caráter | -1 | explícita | *Fundamentação* 4:393, 4:398 | Só a boa vontade é boa sem restrição; o mérito está em agir por dever, mesmo sem inclinação. |
| Tema: a raiva deve ser superada | — | não documentada | Metafísica dos costumes 6:407–409; Antropologia §§73–74 | O tema agora pergunta especificamente sobre superar a raiva. Afirmações gerais sobre paixões, desejo, ascese, entusiasmo ou afetos inevitáveis não bastam para conservar o número anterior. Atribuição suspensa até pesquisa específica. |
| Tema: devemos mais a quem é próximo | 0 | explícita | *Metafísica dos costumes* 6:451–452 | Os deveres de amor podem ter graus conforme a proximidade, mas a lei moral é a mesma para todos. |
| Tema: obedecer à lei mesmo injusta | +1 | explícita | *Metafísica dos costumes* 6:318–323; "Teoria e prática" 8:299 | Não há direito de resistência ao soberano. |
| Tema: o que foi ganho com justiça é seu | -0,5 | explícita | *Metafísica dos costumes* 6:326 | O Estado pode tributar os ricos para sustentar quem não consegue se manter. |
| Tema: ser livre é não depender de ninguém | +1 | explícita | *Metafísica dos costumes* 6:237; 6:314 | O direito inato é a independência em relação ao arbítrio coercitivo de outro. |
| Tema: fins políticos podem justificar matar inocentes | -1 | reconstruída | *Fundamentação da Metafísica dos Costumes* 4:429 | Usar deliberadamente a morte de uma pessoa inocente como instrumento político a trata apenas como meio. É aplicação da fórmula da humanidade ao cenário do site. |
| Tema: a natureza tem valor por si | -0,5 | reconstruída | *Metafísica dos Costumes* 6:443, §17 | Condena destruir a beleza natural por um dever para consigo e pelo efeito sobre a disposição moral. Aproximação limitada ao polo de deveres indiretos; não autoriza a destruição nem equivale à ética de Singer. |

Cobertura: **12 de 12** afirmações e 13 de 18 temas.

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
| Tema: o passado fixa todas as decisões | — | não documentada | — | Sem base encontrada. |
| Tema: desigualdades devem favorecer os menos favorecidos | — | não documentada | Pensamentos e Detalhes sobre a Escassez (1795) | Socorro aos pobres, igualdade de posses, crítica da exploração e utilidade marginal não estabelecem adesão nem oposição ao princípio da diferença institucional de Rawls. O número anterior foi suspenso para este recorte até pesquisa específica. |
| Tema: a pessoa acompanha a consciência | — | não documentada | — | Sem base encontrada. |
| Tema: teorias descrevem entidades inobserváveis | — | não documentada | — | Sem base encontrada. |
| Tema: gosto se discute | +0,5 | explícita | *Investigação sobre o Sublime e o Belo*, introdução | Os princípios do gosto são os mesmos em todos os seres humanos. |
| Tema: sentir dor basta para contar moralmente | — | não documentada | — | Sem base encontrada. |
| Tema: crer exige evidência | -0,5 | explícita | *Reflexões* | Defende o "preconceito justo": em vez de descartá-lo por não ter razões explícitas, guardá-lo, porque ele faz da virtude um hábito. |
| Tema: há providência divina sobre a vida humana | — | não documentada | — | Sem base encontrada. |
| Tema: algo continua após a morte | — | não documentada | — | Sem base encontrada. |
| Tema: números e formas existem por si | — | não documentada | — | Sem base encontrada. |
| Tema: agir bem é questão de caráter | +0,5 | reconstruída | *Reflexões* | A prudência vale mais que princípios abstratos. |
| Tema: a raiva deve ser superada | — | não documentada | — | Sem base encontrada. |
| Tema: devemos mais a quem é próximo | +1 | explícita | *Reflexões* | Amar o "pequeno pelotão" a que pertencemos é o primeiro princípio dos afetos públicos. |
| Tema: obedecer à lei mesmo injusta | +0,5 | reconstruída | *Reflexões* | A Revolução de 1688 só se justificou por uma "necessidade grave e imperiosa". |
| Tema: o que foi ganho com justiça é seu | +1 | explícita | *Reflexões*; "Pensamentos e detalhes sobre a escassez" (1795) | Condena o confisco dos bens da Igreja; defende a herança e o mercado livre de cereais. |
| Tema: ser livre é não depender de ninguém | — | não documentada | — | Sem base encontrada. |
| Tema: fins políticos podem justificar matar inocentes | — | não documentada | Reflexões | O recorte é matar deliberadamente inocentes como meio político. Defesa da resistência, guerra, mentira ou violência em geral, recusa de crueldade e fala de personagem não bastam para decidir esse limite. Atribuição anterior retirada até pesquisa específica. |
| Tema: a natureza tem valor por si | — | não documentada | — | Sem base encontrada. |

Cobertura: **8 de 12** afirmações e 6 de 18 temas.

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
| 7. Há certo e errado para todos | +0,5 | reconstruída | IPML I; *Falácias anárquicas* (c. 1796) | O princípio de utilidade é um padrão único para todos; os direitos naturais seriam um "disparate sobre pernas de pau". |
| 8. O que importa é o resultado | +1 | explícita | IPML I.2 | Uma ação é aprovada conforme aumente ou diminua a felicidade dos afetados. |
| 9. Prazer é o centro da vida boa | +1 | explícita | IPML I.1 | A natureza nos pôs sob dois senhores: a dor e o prazer. |
| 10. O indivíduo vem antes do grupo | +0,5 | explícita | IPML I.4 | A comunidade é um corpo fictício; o interesse dela é só a soma dos interesses dos seus membros. |
| 11. O sentido da vida é criado por nós | — | não documentada | — | Sem base encontrada. |
| 12. As instituições precisam mudar | +1 | explícita | *Plan of Parliamentary Reform* (1817) | Propõe reformas radicais do Parlamento, do direito e das prisões. |
| Tema: o passado fixa todas as decisões | — | não documentada | — | Sem base encontrada. |
| Tema: desigualdades devem favorecer os menos favorecidos | -0,5 | reconstruída | *Introdução aos Princípios da Moral e da Legislação* I.2–7 | O princípio de utilidade avalia ações de governo pelo saldo total de felicidade. Reconstrução do contraste com uma prioridade institucional ao grupo menos favorecido; não implica igual utilidade marginal do dinheiro nem rejeição de socorro aos pobres. |
| Tema: a pessoa acompanha a consciência | — | não documentada | — | Sem base encontrada. |
| Tema: teorias descrevem entidades inobserváveis | — | não documentada | — | Sem base encontrada. |
| Tema: gosto se discute | — | não documentada | The Rationale of Reward (1825) | Negar um belo independente do observador, adotar o prazer como critério ou observar contrastes culturais não basta para concluir que razões nunca qualificam melhor uma avaliação estética. A atribuição negativa anterior foi retirada. |
| Tema: sentir dor basta para contar moralmente | +1 | explícita | *Introdução aos Princípios da Moral e da Legislação* XVII, §1, nota sobre animais | A capacidade de sofrer, em vez de falar ou raciocinar, fundamenta a consideração de interesses. Isso não estabelece direitos ou tratamentos idênticos em todos os casos. |
| Tema: crer exige evidência | — | não documentada | — | Escreveu contra a religião natural, mas sem a tese da ética da crença. |
| Tema: há providência divina sobre a vida humana | — | não documentada | — | Sem base encontrada. |
| Tema: algo continua após a morte | — | não documentada | — | Sem base encontrada. |
| Tema: números e formas existem por si | -1 | explícita | *Fragmento sobre a ontologia* | Distingue entidades reais das "fictícias", que só existem na linguagem. |
| Tema: agir bem é questão de caráter | -1 | explícita | *Introdução aos princípios* X | Nenhum motivo é bom ou mau em si; só as consequências contam. |
| Tema: a raiva deve ser superada | — | não documentada | — | Sem base encontrada. |
| Tema: devemos mais a quem é próximo | -1 | reconstruída | Mill, *Utilitarismo* V | "Cada um conta como um, ninguém como mais de um", fórmula que Mill atribui a ele. |
| Tema: obedecer à lei mesmo injusta | +0,5 | explícita | *Fragmento sobre o governo*, prefácio; IV.21 | "Obedecer pontualmente, censurar livremente"; resistir só quando o dano da obediência superar o da resistência. |
| Tema: o que foi ganho com justiça é seu | +0,5 | explícita | *Princípios do código civil* I | A segurança da propriedade vem antes da igualdade, embora a igualdade aumente a utilidade. |
| Tema: ser livre é não depender de ninguém | -1 | reconstruída | SEP `liberty-positive-negative`; Pettit, *Republicanism* | É uma das origens da ideia de liberdade como simples ausência de coerção. |
| Tema: fins políticos podem justificar matar inocentes | +0,5 | reconstruída | *Introdução aos Princípios da Moral e da Legislação* I.2–7 | O princípio de utilidade avalia todas as ações, inclusive as de governo, pelo saldo de felicidade e sofrimento. Uma exceção ao limite contra matar inocentes é uma aplicação editorial possível, condicionada a todas as consequências, não uma aprovação textual do cenário. |
| Tema: a natureza tem valor por si | — | não documentada | — | Sem base encontrada. |

Cobertura: **8 de 12** afirmações e 9 de 18 temas.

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
| Tema: o passado fixa todas as decisões | — | não documentada | — | Sem base encontrada. |
| Tema: desigualdades devem favorecer os menos favorecidos | — | não documentada | — | Sem base encontrada. |
| Tema: a pessoa acompanha a consciência | — | não documentada | — | Sem base encontrada. |
| Tema: teorias descrevem entidades inobserváveis | — | não documentada | — | Sem base encontrada. |
| Tema: gosto se discute | +0,5 | reconstruída | *Cursos de Estética*, introdução | A arte é a aparição sensível da Ideia; há critérios para julgá-la. |
| Tema: sentir dor basta para contar moralmente | — | não documentada | Filosofia do Direito §§44, 47 | Ausência de fala, contratos, direitos iguais ou proibição absoluta de matar não implica ausência de consideração moral direta pelo sofrimento. A referência anterior não basta para essa conclusão; atribuição suspensa até pesquisa específica. |
| Tema: crer exige evidência | — | não documentada | — | Sem base encontrada. |
| Tema: há providência divina sobre a vida humana | — | não documentada | Filosofia da religião; SEP hegel | A referência anterior não estabelece uma posição determinada sobre providência humana efetiva neste recorte. Suspensão de juízo, hipótese condicional, origem divina, crítica de uma prova e ausência de um Deus criador não equivalem automaticamente à mesma resposta; atribuição suspensa até pesquisa específica. |
| Tema: algo continua após a morte | — | não documentada | — | Sem base encontrada. |
| Tema: números e formas existem por si | — | não documentada | — | Sem base encontrada. |
| Tema: agir bem é questão de caráter | +0,5 | reconstruída | *Filosofia do direito* §§135, 150 | Critica o formalismo do dever kantiano; a virtude é a retidão dentro da vida ética da comunidade. |
| Tema: a raiva deve ser superada | — | não documentada | Filosofia da história, introdução | O tema agora pergunta especificamente sobre superar a raiva. Afirmações gerais sobre paixões, desejo, ascese, entusiasmo ou afetos inevitáveis não bastam para conservar o número anterior. Atribuição suspensa até pesquisa específica. |
| Tema: devemos mais a quem é próximo | +0,5 | explícita | *Filosofia do direito* §§158–181 | A família é o primeiro momento da vida ética. |
| Tema: obedecer à lei mesmo injusta | +0,5 | reconstruída | *Filosofia do direito* §§257–268 | O Estado é a efetivação da liberdade; não há um direito de resistência. |
| Tema: o que foi ganho com justiça é seu | +0,5 | explícita | *Filosofia do direito* §§41–49; 241–245 | A propriedade é a existência exterior da liberdade; mas a pobreza é um problema que a sociedade civil não resolve sozinha. |
| Tema: ser livre é não depender de ninguém | — | não documentada | — | Sem base encontrada. |
| Tema: fins políticos podem justificar matar inocentes | — | não documentada | Filosofia da história, introdução | O recorte é matar deliberadamente inocentes como meio político. Defesa da resistência, guerra, mentira ou violência em geral, recusa de crueldade e fala de personagem não bastam para decidir esse limite. Atribuição anterior retirada até pesquisa específica. |
| Tema: a natureza tem valor por si | — | não documentada | Filosofia do direito §44 | O tema separa o valor próprio da natureza dos benefícios a humanos e animais sencientes. Elogiar o natural, admitir seu uso, condenar crueldade ou prescrever uma regra monástica não basta para decidir esse recorte. Atribuição suspensa até pesquisa específica. |

Cobertura: **11 de 12** afirmações e 5 de 18 temas.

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
| Tema: o passado fixa todas as decisões | +1 | explícita | *Parerga e Paralipomena*, ensaios sobre a liberdade e o fatalismo; *Sobre a Liberdade da Vontade* 3 | Mantidos o caráter e as circunstâncias, a pessoa não pode agir de outro modo. Texto consultado: tradução de T. Bailey Saunders, *On Human Nature*, seção “Free-Will and Fatalism”. |
| Tema: desigualdades devem favorecer os menos favorecidos | — | não documentada | — | Sem base encontrada. |
| Tema: a pessoa acompanha a consciência | — | não documentada | — | Sem base encontrada. |
| Tema: teorias descrevem entidades inobserváveis | — | não documentada | — | Sem base encontrada. |
| Tema: gosto se discute | +0,5 | explícita | MVR I, livro III | A contemplação estética capta as Ideias, e a arte se mede por isso. |
| Tema: sentir dor basta para contar moralmente | +1 | explícita | *Sobre o Fundamento da Moral* §19 | A compaixão que fundamenta a moral estende-se aos animais; rejeita que a conduta para com eles não tenha significado moral. |
| Tema: crer exige evidência | — | não documentada | — | Sem base encontrada. |
| Tema: há providência divina sobre a vida humana | -1 | reconstruída | *Parerga* II, "Sobre a religião" | Nega Deus pessoal; o fundo do mundo é uma vontade cega. |
| Tema: algo continua após a morte | -0,5 | disputada | MVR I §54; II cap. 41 | O indivíduo acaba; a vontade, que é o em-si, não. Há quem leia isso como uma forma de continuidade. |
| Tema: números e formas existem por si | +0,5 | explícita | MVR I §30–32 | As Ideias, no sentido de Platão, são o objeto da arte. |
| Tema: agir bem é questão de caráter | +0,5 | reconstruída | *Sobre o fundamento da moral* §§16–19; MVR I §55 | A moral nasce da compaixão, não de regras; o caráter não muda. |
| Tema: a raiva deve ser superada | — | não documentada | MVR I §68 | O tema agora pergunta especificamente sobre superar a raiva. Afirmações gerais sobre paixões, desejo, ascese, entusiasmo ou afetos inevitáveis não bastam para conservar o número anterior. Atribuição suspensa até pesquisa específica. |
| Tema: devemos mais a quem é próximo | -0,5 | reconstruída | *Sobre o fundamento da moral* §§16–19 | A compaixão alcança todo ser que sofre, sem distinção. |
| Tema: obedecer à lei mesmo injusta | — | não documentada | — | Sem base encontrada. |
| Tema: o que foi ganho com justiça é seu | +0,5 | explícita | MVR I §62 | A propriedade fundada no trabalho é legítima. |
| Tema: ser livre é não depender de ninguém | — | não documentada | — | Sem base encontrada. |
| Tema: fins políticos podem justificar matar inocentes | — | não documentada | — | Sem base encontrada. |
| Tema: a natureza tem valor por si | — | não documentada | MVR II; Sobre o fundamento da moral §19 | O tema separa o valor próprio da natureza dos benefícios a humanos e animais sencientes. Elogiar o natural, admitir seu uso, condenar crueldade ou prescrever uma regra monástica não basta para decidir esse recorte. Atribuição suspensa até pesquisa específica. |

Cobertura: **9 de 12** afirmações e 9 de 18 temas.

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
| Tema: o passado fixa todas as decisões | +1 | explícita | *Sistema de Lógica* VI.2, §§1–3 | Dados o caráter e todos os motivos, a conduta poderia ser inferida sem erro. Isso não elimina a formação do caráter nem equivale a fatalismo. |
| Tema: desigualdades devem favorecer os menos favorecidos | — | não documentada | Princípios de Economia Política II.2 | Socorro aos pobres, igualdade de posses, crítica da exploração e utilidade marginal não estabelecem adesão nem oposição ao princípio da diferença institucional de Rawls. O número anterior foi suspenso para este recorte até pesquisa específica. |
| Tema: a pessoa acompanha a consciência | — | não documentada | — | Sem base encontrada. |
| Tema: teorias descrevem entidades inobserváveis | — | não documentada | — | Sem base encontrada. |
| Tema: gosto se discute | — | não documentada | — | Sem base encontrada. |
| Tema: sentir dor basta para contar moralmente | +1 | explícita | *Utilitarismo* II | O padrão moral inclui, tanto quanto a natureza das coisas permite, toda a criação senciente; não apenas pessoas capazes de cumprir deveres. |
| Tema: crer exige evidência | +0,5 | explícita | "Teísmo" (1874), parte V | Avalia a religião pela evidência e conclui pelo ceticismo, mas admite a esperança. |
| Tema: há providência divina sobre a vida humana | — | não documentada | "Teísmo"; "Natureza" | A referência anterior não estabelece uma posição determinada sobre providência humana efetiva neste recorte. Suspensão de juízo, hipótese condicional, origem divina, crítica de uma prova e ausência de um Deus criador não equivalem automaticamente à mesma resposta; atribuição suspensa até pesquisa específica. |
| Tema: algo continua após a morte | 0 | explícita | "Teísmo" | Não há evidência a favor nem contra; a esperança é permitida. |
| Tema: números e formas existem por si | -1 | explícita | *Sistema de lógica* II.5–6 | As verdades da matemática são generalizações da experiência. |
| Tema: agir bem é questão de caráter | -0,5 | explícita | *Utilitarismo* II | O motivo não muda a moralidade do ato, embora mude o mérito de quem age. |
| Tema: a raiva deve ser superada | — | não documentada | Sobre a liberdade III | O tema agora pergunta especificamente sobre superar a raiva. Afirmações gerais sobre paixões, desejo, ascese, entusiasmo ou afetos inevitáveis não bastam para conservar o número anterior. Atribuição suspensa até pesquisa específica. |
| Tema: devemos mais a quem é próximo | -0,5 | explícita | *Utilitarismo* II | O utilitarismo pede imparcialidade de espectador desinteressado e benevolente. |
| Tema: obedecer à lei mesmo injusta | — | não documentada | — | Sem base encontrada. |
| Tema: o que foi ganho com justiça é seu | -0,5 | explícita | *Princípios de economia política* II.2 §4 | Propõe limitar o quanto cada um pode receber por herança. |
| Tema: ser livre é não depender de ninguém | +0,5 | explícita | *A sujeição das mulheres* II | A esposa sob um marido bom continua sujeita: a bondade dele não muda a condição de dependência. |
| Tema: fins políticos podem justificar matar inocentes | — | não documentada | — | Sem base encontrada. |
| Tema: a natureza tem valor por si | — | não documentada | "Natureza"; Princípios IV.6 | O tema separa o valor próprio da natureza dos benefícios a humanos e animais sencientes. Elogiar o natural, admitir seu uso, condenar crueldade ou prescrever uma regra monástica não basta para decidir esse recorte. Atribuição suspensa até pesquisa específica. |

Cobertura: **12 de 12** afirmações e 9 de 18 temas.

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
| Tema: o passado fixa todas as decisões | — | não documentada | Migalhas Filosóficas, Interlúdio | A fonte antes citada não estabelece, sem passos adicionais, uma resposta única sobre decisões sob condições exatamente idênticas. Causalidade, condicionamento social, imprevisibilidade e suspensão do juízo não equivalem a uma posição determinada neste contrafactual. Atribuição suspensa até pesquisa específica. |
| Tema: desigualdades devem favorecer os menos favorecidos | — | não documentada | — | Sem base encontrada. |
| Tema: a pessoa acompanha a consciência | — | não documentada | — | Sem base encontrada. |
| Tema: teorias descrevem entidades inobserváveis | — | não documentada | — | Sem base encontrada. |
| Tema: gosto se discute | — | não documentada | — | Sem base encontrada. |
| Tema: sentir dor basta para contar moralmente | — | não documentada | — | Sem base encontrada. |
| Tema: crer exige evidência | -1 | explícita | *Pós-escrito conclusivo* | A fé é a incerteza objetiva apropriada com a paixão mais interior. |
| Tema: há providência divina sobre a vida humana | +1 | reconstruída | *As obras do amor*; *Discursos edificantes* | Deus pessoal, diante de quem cada indivíduo está sozinho. |
| Tema: algo continua após a morte | +1 | reconstruída | *Discursos cristãos*; *As obras do amor* | A imortalidade como juízo sobre o indivíduo. |
| Tema: números e formas existem por si | — | não documentada | — | Sem base encontrada. |
| Tema: agir bem é questão de caráter | — | não documentada | — | Sem base encontrada. |
| Tema: a raiva deve ser superada | — | não documentada | Temor e tremor; Pós-escrito | O tema agora pergunta especificamente sobre superar a raiva. Afirmações gerais sobre paixões, desejo, ascese, entusiasmo ou afetos inevitáveis não bastam para conservar o número anterior. Atribuição suspensa até pesquisa específica. |
| Tema: devemos mais a quem é próximo | -0,5 | explícita | *As obras do amor* II | O "próximo" é todo ser humano; o amor preferencial é amor de si. |
| Tema: obedecer à lei mesmo injusta | — | não documentada | — | Sem base encontrada. |
| Tema: o que foi ganho com justiça é seu | — | não documentada | — | Sem base encontrada. |
| Tema: ser livre é não depender de ninguém | — | não documentada | — | Sem base encontrada. |
| Tema: fins políticos podem justificar matar inocentes | — | não documentada | — | Sem base encontrada. |
| Tema: a natureza tem valor por si | — | não documentada | — | Sem base encontrada. |

Cobertura: **10 de 12** afirmações e 4 de 18 temas.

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
| Tema: o passado fixa todas as decisões | — | não documentada | Contribuição à Crítica da Economia Política, prefácio (1859) | A fonte antes citada não estabelece, sem passos adicionais, uma resposta única sobre decisões sob condições exatamente idênticas. Causalidade, condicionamento social, imprevisibilidade e suspensão do juízo não equivalem a uma posição determinada neste contrafactual. Atribuição suspensa até pesquisa específica. |
| Tema: desigualdades devem favorecer os menos favorecidos | — | não documentada | Crítica do Programa de Gotha | Socorro aos pobres, igualdade de posses, crítica da exploração e utilidade marginal não estabelecem adesão nem oposição ao princípio da diferença institucional de Rawls. O número anterior foi suspenso para este recorte até pesquisa específica. |
| Tema: a pessoa acompanha a consciência | — | não documentada | — | Sem base encontrada. |
| Tema: teorias descrevem entidades inobserváveis | — | não documentada | — | Sem base encontrada. |
| Tema: gosto se discute | — | não documentada | — | Sem base encontrada. |
| Tema: sentir dor basta para contar moralmente | — | não documentada | — | Sem base encontrada. |
| Tema: crer exige evidência | — | não documentada | — | Sem base encontrada. |
| Tema: há providência divina sobre a vida humana | -1 | reconstruída | *Crítica da filosofia do direito de Hegel*, introdução | A religião é o "ópio do povo"; não há divino. |
| Tema: algo continua após a morte | -1 | reconstruída | *A ideologia alemã* | Materialismo. |
| Tema: números e formas existem por si | — | não documentada | — | Sem base encontrada. |
| Tema: agir bem é questão de caráter | — | não documentada | — | Sem base encontrada. |
| Tema: a raiva deve ser superada | — | não documentada | — | Sem base encontrada. |
| Tema: devemos mais a quem é próximo | — | não documentada | — | Sem base encontrada. |
| Tema: obedecer à lei mesmo injusta | -1 | reconstruída | *Manifesto comunista* IV | Os fins só se alcançam pela derrubada da ordem existente. |
| Tema: o que foi ganho com justiça é seu | -1 | explícita | *Manifesto comunista* II | Abolição da propriedade burguesa e do direito de herança. |
| Tema: ser livre é não depender de ninguém | +1 | explícita | *O Capital* I cap. 6; *Trabalho assalariado e capital* | O trabalhador é livre para vender sua força de trabalho e obrigado a vendê-la. |
| Tema: fins políticos podem justificar matar inocentes | — | não documentada | O Capital I, "A chamada acumulação primitiva"; Manifesto IV | O recorte é matar deliberadamente inocentes como meio político. Defesa da resistência, guerra, mentira ou violência em geral, recusa de crueldade e fala de personagem não bastam para decidir esse limite. Atribuição anterior retirada até pesquisa específica. |
| Tema: a natureza tem valor por si | — | não documentada | Manuscritos de 1844; O Capital III cap. 46 | O tema separa o valor próprio da natureza dos benefícios a humanos e animais sencientes. Elogiar o natural, admitir seu uso, condenar crueldade ou prescrever uma regra monástica não basta para decidir esse recorte. Atribuição suspensa até pesquisa específica. |

Cobertura: **8 de 12** afirmações e 5 de 18 temas.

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
| Tema: o passado fixa todas as decisões | -1 | explícita | “O Dilema do Determinismo” (1884), exemplo dos caminhos Divinity Avenue e Oxford Street | Defende alternativas reais que o restante do mundo não fixa em uma única possibilidade. |
| Tema: desigualdades devem favorecer os menos favorecidos | — | não documentada | — | Sem base encontrada. |
| Tema: a pessoa acompanha a consciência | — | não documentada | — | Sem base encontrada. |
| Tema: teorias descrevem entidades inobserváveis | — | não documentada | Pragmatismo II | A fonte anteriormente usada não basta para uma posição neste recorte: falar de instrumentos, limitar o conhecimento das essências ou defender uma forma particular de realismo exige distinguir crença, conhecimento e aceitação de teorias. Atribuição suspensa até pesquisa específica. |
| Tema: gosto se discute | — | não documentada | — | Sem base encontrada. |
| Tema: sentir dor basta para contar moralmente | +0,5 | reconstruída | “The Moral Philosopher and the Moral Life”, em *The Will to Believe* | Sem seres sencientes não há exigências morais; a existência de sentimentos e reivindicações faz surgir a dimensão moral. Aproximação ao sofrimento como razão moral direta, não uma lista de direitos de cada espécie. |
| Tema: crer exige evidência | -1 | explícita | "A vontade de crer" (1896) | Diante de uma opção viva, forçada e importante que a razão não decide, a natureza passional pode e deve decidir. |
| Tema: há providência divina sobre a vida humana | +0,5 | explícita | *Um universo pluralista*; *Pragmatismo* VIII | Um Deus finito, que coopera conosco. |
| Tema: algo continua após a morte | 0 | explícita | "A imortalidade humana" (1898) | Defende só que a imortalidade não é impossível. |
| Tema: números e formas existem por si | — | não documentada | — | Sem base encontrada. |
| Tema: agir bem é questão de caráter | — | não documentada | — | Sem base encontrada. |
| Tema: a raiva deve ser superada | — | não documentada | "A vontade de crer"; "O sentimento de racionalidade" | O tema agora pergunta especificamente sobre superar a raiva. Afirmações gerais sobre paixões, desejo, ascese, entusiasmo ou afetos inevitáveis não bastam para conservar o número anterior. Atribuição suspensa até pesquisa específica. |
| Tema: devemos mais a quem é próximo | — | não documentada | — | Sem base encontrada. |
| Tema: obedecer à lei mesmo injusta | — | não documentada | — | Sem base encontrada. |
| Tema: o que foi ganho com justiça é seu | — | não documentada | — | Sem base encontrada. |
| Tema: ser livre é não depender de ninguém | — | não documentada | — | Sem base encontrada. |
| Tema: fins políticos podem justificar matar inocentes | — | não documentada | "O equivalente moral da guerra" (1910) | O recorte é matar deliberadamente inocentes como meio político. Defesa da resistência, guerra, mentira ou violência em geral, recusa de crueldade e fala de personagem não bastam para decidir esse limite. Atribuição anterior retirada até pesquisa específica. |
| Tema: a natureza tem valor por si | — | não documentada | — | Sem base encontrada. |

Cobertura: **9 de 12** afirmações e 5 de 18 temas.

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
| Tema: o passado fixa todas as decisões | — | não documentada | ABM 21 | A fonte antes citada não estabelece, sem passos adicionais, uma resposta única sobre decisões sob condições exatamente idênticas. Causalidade, condicionamento social, imprevisibilidade e suspensão do juízo não equivalem a uma posição determinada neste contrafactual. Atribuição suspensa até pesquisa específica. |
| Tema: desigualdades devem favorecer os menos favorecidos | — | não documentada | Zaratustra II, "Das tarântulas" | Socorro aos pobres, igualdade de posses, crítica da exploração e utilidade marginal não estabelecem adesão nem oposição ao princípio da diferença institucional de Rawls. O número anterior foi suspenso para este recorte até pesquisa específica. |
| Tema: a pessoa acompanha a consciência | — | não documentada | — | Sem base encontrada. |
| Tema: teorias descrevem entidades inobserváveis | — | não documentada | — | Sem base encontrada. |
| Tema: gosto se discute | — | não documentada | Crepúsculo, "Incursões" 19–20 | Negar um belo independente do observador, adotar o prazer como critério ou observar contrastes culturais não basta para concluir que razões nunca qualificam melhor uma avaliação estética. A atribuição negativa anterior foi retirada. |
| Tema: sentir dor basta para contar moralmente | — | não documentada | — | Sem base encontrada. |
| Tema: crer exige evidência | +0,5 | disputada | *O Anticristo* 50–52; *Genealogia da moral* III.24 | "Fé significa não querer saber o que é verdade"; mas ele também questiona o valor da verdade. |
| Tema: há providência divina sobre a vida humana | -1 | reconstruída | *A gaia ciência* 125 | "Deus está morto." |
| Tema: algo continua após a morte | -1 | explícita | *O Anticristo* 43; *Assim falou Zaratustra* I | A imortalidade pessoal é a grande mentira que tira o centro de gravidade da vida. |
| Tema: números e formas existem por si | -1 | explícita | *Crepúsculo dos ídolos*, "Como o 'mundo verdadeiro' acabou virando fábula" | Não há um mundo verdadeiro por trás do aparente. |
| Tema: agir bem é questão de caráter | +0,5 | disputada | *Genealogia da moral* I; SEP `nietzsche-moral-political` | Avalia tipos de pessoa e não regras; há quem o leia como ético das virtudes, e quem não. |
| Tema: a raiva deve ser superada | — | não documentada | Crepúsculo dos ídolos, "A moral como antinatureza" 1 | O tema agora pergunta especificamente sobre superar a raiva. Afirmações gerais sobre paixões, desejo, ascese, entusiasmo ou afetos inevitáveis não bastam para conservar o número anterior. Atribuição suspensa até pesquisa específica. |
| Tema: devemos mais a quem é próximo | — | não documentada | — | Sem base encontrada. |
| Tema: obedecer à lei mesmo injusta | — | não documentada | — | Sem base encontrada. |
| Tema: o que foi ganho com justiça é seu | — | não documentada | — | Sem base encontrada. |
| Tema: ser livre é não depender de ninguém | — | não documentada | — | Sem base encontrada. |
| Tema: fins políticos podem justificar matar inocentes | — | não documentada | — | Sem base encontrada. |
| Tema: a natureza tem valor por si | — | não documentada | — | Sem base encontrada. |

Cobertura: **11 de 12** afirmações e 5 de 18 temas.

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
| Tema: o passado fixa todas as decisões | — | não documentada | — | Sem base encontrada. |
| Tema: desigualdades devem favorecer os menos favorecidos | — | não documentada | Roads to Freedom (1918) | Socorro aos pobres, igualdade de posses, crítica da exploração e utilidade marginal não estabelecem adesão nem oposição ao princípio da diferença institucional de Rawls. O número anterior foi suspenso para este recorte até pesquisa específica. |
| Tema: a pessoa acompanha a consciência | — | não documentada | — | Sem base encontrada. |
| Tema: teorias descrevem entidades inobserváveis | — | não documentada | The Analysis of Matter (1927) | A fonte anteriormente usada não basta para uma posição neste recorte: falar de instrumentos, limitar o conhecimento das essências ou defender uma forma particular de realismo exige distinguir crença, conhecimento e aceitação de teorias. Atribuição suspensa até pesquisa específica. |
| Tema: gosto se discute | — | não documentada | — | Sem base encontrada. |
| Tema: sentir dor basta para contar moralmente | — | não documentada | — | Sem base encontrada. |
| Tema: crer exige evidência | +1 | explícita | *Ensaios céticos* (1928), introdução | É indesejável acreditar numa proposição quando não há base alguma para supô-la verdadeira. |
| Tema: há providência divina sobre a vida humana | — | não documentada | Por que não sou cristão (1927) | A referência anterior não estabelece uma posição determinada sobre providência humana efetiva neste recorte. Suspensão de juízo, hipótese condicional, origem divina, crítica de uma prova e ausência de um Deus criador não equivalem automaticamente à mesma resposta; atribuição suspensa até pesquisa específica. |
| Tema: algo continua após a morte | -1 | explícita | "Sobrevivemos à morte?" (1936) | A memória e o caráter dependem do cérebro. |
| Tema: números e formas existem por si | +1 | disputada | *Os problemas da filosofia* cap. 9–10 | Os universais existem e não dependem da mente; mais tarde ele mudou de posição. |
| Tema: agir bem é questão de caráter | — | não documentada | — | Sem base encontrada. |
| Tema: a raiva deve ser superada | — | não documentada | — | Sem base encontrada. |
| Tema: devemos mais a quem é próximo | — | não documentada | — | Sem base encontrada. |
| Tema: obedecer à lei mesmo injusta | -0,5 | explícita | Prisão em 1918 e em 1961 | Foi preso por pacifismo e por desobediência civil contra as armas nucleares. |
| Tema: o que foi ganho com justiça é seu | -0,5 | reconstruída | *Caminhos para a liberdade* (1918) | Defende um socialismo de guildas. |
| Tema: ser livre é não depender de ninguém | — | não documentada | — | Sem base encontrada. |
| Tema: fins políticos podem justificar matar inocentes | — | não documentada | Princípios de reconstrução social (1916) | O recorte é matar deliberadamente inocentes como meio político. Defesa da resistência, guerra, mentira ou violência em geral, recusa de crueldade e fala de personagem não bastam para decidir esse limite. Atribuição anterior retirada até pesquisa específica. |
| Tema: a natureza tem valor por si | — | não documentada | — | Sem base encontrada. |

Cobertura: **9 de 12** afirmações e 5 de 18 temas.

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
| Tema: o passado fixa todas as decisões | — | não documentada | O Ser e o Nada IV.1 | A fonte antes citada não estabelece, sem passos adicionais, uma resposta única sobre decisões sob condições exatamente idênticas. Causalidade, condicionamento social, imprevisibilidade e suspensão do juízo não equivalem a uma posição determinada neste contrafactual. Atribuição suspensa até pesquisa específica. |
| Tema: desigualdades devem favorecer os menos favorecidos | — | não documentada | Crítica da Razão Dialética | Socorro aos pobres, igualdade de posses, crítica da exploração e utilidade marginal não estabelecem adesão nem oposição ao princípio da diferença institucional de Rawls. O número anterior foi suspenso para este recorte até pesquisa específica. |
| Tema: a pessoa acompanha a consciência | — | não documentada | — | Sem base encontrada. |
| Tema: teorias descrevem entidades inobserváveis | — | não documentada | — | Sem base encontrada. |
| Tema: gosto se discute | — | não documentada | — | Sem base encontrada. |
| Tema: sentir dor basta para contar moralmente | — | não documentada | — | Sem base encontrada. |
| Tema: crer exige evidência | — | não documentada | — | Sem base encontrada. |
| Tema: há providência divina sobre a vida humana | -1 | reconstruída | *O Existencialismo é um Humanismo* (1946) | Apresenta seu existencialismo como ateu; a rejeição de providência decorre dessa posição efetiva. Não lhe atribui uma resposta a como seria um deus caso existisse. |
| Tema: algo continua após a morte | -1 | reconstruída | *O ser e o nada* IV.1 | A morte é o fim das possibilidades, vinda de fora. |
| Tema: números e formas existem por si | — | não documentada | — | Sem base encontrada. |
| Tema: agir bem é questão de caráter | — | não documentada | — | Sem base encontrada. |
| Tema: a raiva deve ser superada | — | não documentada | — | Sem base encontrada. |
| Tema: devemos mais a quem é próximo | — | não documentada | — | Sem base encontrada. |
| Tema: obedecer à lei mesmo injusta | -1 | reconstruída | Prefácio a *Os condenados da terra* (1961) | Apoio à luta anticolonial contra a ordem legal francesa. |
| Tema: o que foi ganho com justiça é seu | -0,5 | reconstruída | *Crítica da razão dialética* | Adere ao marxismo como "filosofia insuperável do nosso tempo". |
| Tema: ser livre é não depender de ninguém | — | não documentada | — | Sem base encontrada. |
| Tema: fins políticos podem justificar matar inocentes | — | não documentada | As mãos sujas (1948); prefácio a Os condenados da terra | O recorte é matar deliberadamente inocentes como meio político. Defesa da resistência, guerra, mentira ou violência em geral, recusa de crueldade e fala de personagem não bastam para decidir esse limite. Atribuição anterior retirada até pesquisa específica. |
| Tema: a natureza tem valor por si | — | não documentada | — | Sem base encontrada. |

Cobertura: **8 de 12** afirmações e 4 de 18 temas.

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
| Tema: o passado fixa todas as decisões | — | não documentada | O Segundo Sexo I, "Os dados da biologia"; MA I | A fonte antes citada não estabelece, sem passos adicionais, uma resposta única sobre decisões sob condições exatamente idênticas. Causalidade, condicionamento social, imprevisibilidade e suspensão do juízo não equivalem a uma posição determinada neste contrafactual. Atribuição suspensa até pesquisa específica. |
| Tema: desigualdades devem favorecer os menos favorecidos | — | não documentada | MA III | Socorro aos pobres, igualdade de posses, crítica da exploração e utilidade marginal não estabelecem adesão nem oposição ao princípio da diferença institucional de Rawls. O número anterior foi suspenso para este recorte até pesquisa específica. |
| Tema: a pessoa acompanha a consciência | — | não documentada | — | Sem base encontrada. |
| Tema: teorias descrevem entidades inobserváveis | — | não documentada | — | Sem base encontrada. |
| Tema: gosto se discute | — | não documentada | — | Sem base encontrada. |
| Tema: sentir dor basta para contar moralmente | — | não documentada | — | Sem base encontrada. |
| Tema: crer exige evidência | — | não documentada | — | Sem base encontrada. |
| Tema: há providência divina sobre a vida humana | -1 | reconstruída | *Memórias de uma moça bem-comportada* | Perdeu a fé na adolescência e não a recuperou. |
| Tema: algo continua após a morte | -1 | reconstruída | *Uma morte muito suave* (1964) | Trata a morte como fim absoluto. |
| Tema: números e formas existem por si | — | não documentada | — | Sem base encontrada. |
| Tema: agir bem é questão de caráter | — | não documentada | — | Sem base encontrada. |
| Tema: a raiva deve ser superada | — | não documentada | — | Sem base encontrada. |
| Tema: devemos mais a quem é próximo | — | não documentada | — | Sem base encontrada. |
| Tema: obedecer à lei mesmo injusta | -0,5 | explícita | "Manifesto dos 121" (1960) | Assinou o apoio à recusa de lutar na Argélia. |
| Tema: o que foi ganho com justiça é seu | — | não documentada | — | Sem base encontrada. |
| Tema: ser livre é não depender de ninguém | +1 | explícita | *O segundo sexo* II, "A mulher independente" | A dependência econômica é a base da opressão; só a independência abre caminho para a liberdade. |
| Tema: fins políticos podem justificar matar inocentes | — | não documentada | Por uma moral da ambiguidade III | O recorte é matar deliberadamente inocentes como meio político. Defesa da resistência, guerra, mentira ou violência em geral, recusa de crueldade e fala de personagem não bastam para decidir esse limite. Atribuição anterior retirada até pesquisa específica. |
| Tema: a natureza tem valor por si | — | não documentada | — | Sem base encontrada. |

Cobertura: **7 de 12** afirmações e 4 de 18 temas.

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
| Tema: o passado fixa todas as decisões | — | não documentada | "O que é a Liberdade?" (1961); A Condição Humana V | A fonte antes citada não estabelece, sem passos adicionais, uma resposta única sobre decisões sob condições exatamente idênticas. Causalidade, condicionamento social, imprevisibilidade e suspensão do juízo não equivalem a uma posição determinada neste contrafactual. Atribuição suspensa até pesquisa específica. |
| Tema: desigualdades devem favorecer os menos favorecidos | — | não documentada | Sobre a Revolução 2 | Socorro aos pobres, igualdade de posses, crítica da exploração e utilidade marginal não estabelecem adesão nem oposição ao princípio da diferença institucional de Rawls. O número anterior foi suspenso para este recorte até pesquisa específica. |
| Tema: a pessoa acompanha a consciência | — | não documentada | — | Sem base encontrada. |
| Tema: teorias descrevem entidades inobserváveis | — | não documentada | — | Sem base encontrada. |
| Tema: gosto se discute | +0,5 | explícita | "A Crise na Cultura" (1961); *Lições sobre a Filosofia Política de Kant* | O juízo de gosto não se prova, mas se discute: busca o acordo dos outros e se apoia numa mentalidade alargada, como o juízo político. |
| Tema: sentir dor basta para contar moralmente | — | não documentada | — | Sem base encontrada. |
| Tema: crer exige evidência | — | não documentada | — | Sem base encontrada. |
| Tema: há providência divina sobre a vida humana | — | não documentada | — | Sem base encontrada. |
| Tema: algo continua após a morte | — | não documentada | — | Sem base encontrada. |
| Tema: números e formas existem por si | — | não documentada | — | Sem base encontrada. |
| Tema: agir bem é questão de caráter | — | não documentada | — | Sem base encontrada. |
| Tema: a raiva deve ser superada | — | não documentada | — | Sem base encontrada. |
| Tema: devemos mais a quem é próximo | — | não documentada | — | Sem base encontrada. |
| Tema: obedecer à lei mesmo injusta | -0,5 | explícita | "Desobediência civil" (1970); *Eichmann em Jerusalém* | Defende a desobediência civil organizada; em política, obedecer é apoiar. |
| Tema: o que foi ganho com justiça é seu | +0,5 | reconstruída | *A condição humana* §8 | A propriedade privada é um lugar próprio no mundo, distinto da riqueza acumulada. |
| Tema: ser livre é não depender de ninguém | — | não documentada | — | Sem base encontrada. |
| Tema: fins políticos podem justificar matar inocentes | — | não documentada | Sobre a violência (1970) | O recorte é matar deliberadamente inocentes como meio político. Defesa da resistência, guerra, mentira ou violência em geral, recusa de crueldade e fala de personagem não bastam para decidir esse limite. Atribuição anterior retirada até pesquisa específica. |
| Tema: a natureza tem valor por si | — | não documentada | — | Sem base encontrada. |

Cobertura: **7 de 12** afirmações e 3 de 18 temas.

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
| Tema: o passado fixa todas as decisões | — | não documentada | — | Sem base encontrada. |
| Tema: desigualdades devem favorecer os menos favorecidos | — | não documentada | — | Sem base encontrada. |
| Tema: a pessoa acompanha a consciência | — | não documentada | — | Sem base encontrada. |
| Tema: teorias descrevem entidades inobserváveis | — | não documentada | — | Sem base encontrada. |
| Tema: gosto se discute | — | não documentada | — | Sem base encontrada. |
| Tema: sentir dor basta para contar moralmente | — | não documentada | — | Sem base encontrada. |
| Tema: crer exige evidência | — | não documentada | — | Sem base encontrada. |
| Tema: há providência divina sobre a vida humana | — | não documentada | O mito de Sísifo | A referência anterior não estabelece uma posição determinada sobre providência humana efetiva neste recorte. Suspensão de juízo, hipótese condicional, origem divina, crítica de uma prova e ausência de um Deus criador não equivalem automaticamente à mesma resposta; atribuição suspensa até pesquisa específica. |
| Tema: algo continua após a morte | -1 | explícita | *O mito de Sísifo* | Recusa a esperança num além. |
| Tema: números e formas existem por si | — | não documentada | — | Sem base encontrada. |
| Tema: agir bem é questão de caráter | — | não documentada | — | Sem base encontrada. |
| Tema: a raiva deve ser superada | — | não documentada | — | Sem base encontrada. |
| Tema: devemos mais a quem é próximo | +0,5 | explícita | Entrevista em Estocolmo (1957) | "Acredito na justiça, mas defenderei minha mãe antes da justiça." |
| Tema: obedecer à lei mesmo injusta | — | não documentada | — | Sem base encontrada. |
| Tema: o que foi ganho com justiça é seu | — | não documentada | — | Sem base encontrada. |
| Tema: ser livre é não depender de ninguém | — | não documentada | — | Sem base encontrada. |
| Tema: fins políticos podem justificar matar inocentes | — | não documentada | O homem revoltado (1951); Os justos (1949); "Nem vítimas nem carrascos" (1946) | O recorte é matar deliberadamente inocentes como meio político. Defesa da resistência, guerra, mentira ou violência em geral, recusa de crueldade e fala de personagem não bastam para decidir esse limite. Atribuição anterior retirada até pesquisa específica. |
| Tema: a natureza tem valor por si | — | não documentada | — | Sem base encontrada. |

Cobertura: **9 de 12** afirmações e 2 de 18 temas.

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
| Tema: o passado fixa todas as decisões | — | não documentada | — | Sem base encontrada. |
| Tema: desigualdades devem favorecer os menos favorecidos | -1 | reconstruída | “Man’s Rights”; excertos em *The Virtue of Selfishness* e Ayn Rand Institute, verbete Property Rights | A defesa dos direitos individuais de propriedade não os condiciona a maximizar as perspectivas dos menos favorecidos. É aplicação reconstruída ao princípio institucional, não oposição a ajudar alguém voluntariamente. |
| Tema: a pessoa acompanha a consciência | — | não documentada | — | Sem base encontrada. |
| Tema: teorias descrevem entidades inobserváveis | — | não documentada | — | Sem base encontrada. |
| Tema: gosto se discute | +1 | explícita | “Art and Sense of Life”, *O Manifesto Romântico*, p. 42; Ayn Rand Lexicon, Esthetic Judgment | Distingue preferência pessoal e avaliação estética: esta exige identificar a proposta da obra e avaliar como seus meios a realizam. Não é preciso gostar da obra ou concordar com o artista para avaliá-la. |
| Tema: sentir dor basta para contar moralmente | — | não documentada | "Man's Rights" (1963) | Ausência de fala, contratos, direitos iguais ou proibição absoluta de matar não implica ausência de consideração moral direta pelo sofrimento. A referência anterior não basta para essa conclusão; atribuição suspensa até pesquisa específica. |
| Tema: crer exige evidência | +1 | explícita | "Fé e força" (1960) | A fé é a rejeição da razão. |
| Tema: há providência divina sobre a vida humana | -1 | reconstruída | "Fé e força" | Ateísmo. |
| Tema: algo continua após a morte | -1 | reconstruída | "A ética objetivista" | A vida é o padrão de valor, e ela acaba. |
| Tema: números e formas existem por si | 0 | explícita | *Introdução à epistemologia objetivista* | Recusa o realismo e o nominalismo: os conceitos são integrações mentais com base na realidade. |
| Tema: agir bem é questão de caráter | +0,5 | reconstruída | *A virtude do egoísmo* | Organiza a ética em virtudes: racionalidade, independência, integridade, produtividade. |
| Tema: a raiva deve ser superada | — | não documentada | — | Sem base encontrada. |
| Tema: devemos mais a quem é próximo | +0,5 | explícita | "A ética das emergências", *A virtude do egoísmo* | Ajudar quem amamos antes de estranhos é coerente com os próprios valores. |
| Tema: obedecer à lei mesmo injusta | — | não documentada | — | Sem base encontrada. |
| Tema: o que foi ganho com justiça é seu | +1 | explícita | *A virtude do egoísmo*; *Capitalismo: o ideal desconhecido* | O direito de propriedade é a condição dos outros direitos. |
| Tema: ser livre é não depender de ninguém | -1 | reconstruída | "Os direitos do homem", *A virtude do egoísmo* | Só a força física viola a liberdade. |
| Tema: fins políticos podem justificar matar inocentes | — | não documentada | — | Sem base encontrada. |
| Tema: a natureza tem valor por si | — | não documentada | "A revolução anti-industrial" (1971) | O tema separa o valor próprio da natureza dos benefícios a humanos e animais sencientes. Elogiar o natural, admitir seu uso, condenar crueldade ou prescrever uma regra monástica não basta para decidir esse recorte. Atribuição suspensa até pesquisa específica. |

Cobertura: **11 de 12** afirmações e 10 de 18 temas.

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
| Tema: o passado fixa todas as decisões | — | não documentada | — | Sem base encontrada. |
| Tema: desigualdades devem favorecer os menos favorecidos | +1 | explícita | *Uma Teoria da Justiça*, edição revista (1999), §§13, 46 | O princípio da diferença exige o maior benefício possível dos menos favorecidos, respeitadas as prioridades das liberdades, da igualdade justa de oportunidades e da poupança justa. Refere-se à estrutura básica e a bens primários sociais, não a ganhos individuais idênticos de bem-estar. |
| Tema: a pessoa acompanha a consciência | — | não documentada | — | Sem base encontrada. |
| Tema: teorias descrevem entidades inobserváveis | — | não documentada | — | Sem base encontrada. |
| Tema: gosto se discute | — | não documentada | — | Sem base encontrada. |
| Tema: sentir dor basta para contar moralmente | +0,5 | reconstruída | *Uma Teoria da Justiça*, edição revista (1999), §77, p. 448 | Reconhece que a capacidade de sentir prazer e dor e as formas de vida animais impõem deveres de compaixão e humanidade, embora fora de sua teoria da justiça. Aproximação limitada ao polo de consideração direta, sem lhe atribuir uma teoria completa do estatuto animal. |
| Tema: crer exige evidência | — | não documentada | — | Sem base encontrada. |
| Tema: há providência divina sobre a vida humana | — | não documentada | — | Sem base encontrada. |
| Tema: algo continua após a morte | — | não documentada | — | Sem base encontrada. |
| Tema: números e formas existem por si | — | não documentada | — | Sem base encontrada. |
| Tema: agir bem é questão de caráter | — | não documentada | — | Sem base encontrada. |
| Tema: a raiva deve ser superada | — | não documentada | — | Sem base encontrada. |
| Tema: devemos mais a quem é próximo | — | não documentada | — | Sem base encontrada. |
| Tema: obedecer à lei mesmo injusta | 0 | explícita | *Uma teoria da justiça* §§53, 55–59 | Numa sociedade quase justa, há dever de cumprir leis injustas dentro de certos limites; além deles, a desobediência civil se justifica. |
| Tema: o que foi ganho com justiça é seu | -1 | explícita | *Uma teoria da justiça* §§12–13, 43 | Os talentos e a sorte não são merecidos; o princípio da diferença e o imposto sobre heranças. |
| Tema: ser livre é não depender de ninguém | — | não documentada | — | Sem base encontrada. |
| Tema: fins políticos podem justificar matar inocentes | — | não documentada | — | Sem base encontrada. |
| Tema: a natureza tem valor por si | — | não documentada | — | Sem base encontrada. |

Cobertura: **6 de 12** afirmações e 4 de 18 temas.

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
| Tema: o passado fixa todas as decisões | — | não documentada | — | Sem base encontrada. |
| Tema: desigualdades devem favorecer os menos favorecidos | — | não documentada | — | Sem base encontrada. |
| Tema: a pessoa acompanha a consciência | — | não documentada | — | Sem base encontrada. |
| Tema: teorias descrevem entidades inobserváveis | — | não documentada | — | Sem base encontrada. |
| Tema: gosto se discute | — | não documentada | — | Sem base encontrada. |
| Tema: sentir dor basta para contar moralmente | — | não documentada | — | Sem base encontrada. |
| Tema: crer exige evidência | — | não documentada | — | Sem base encontrada. |
| Tema: há providência divina sobre a vida humana | — | não documentada | — | Sem base encontrada. |
| Tema: algo continua após a morte | — | não documentada | — | Sem base encontrada. |
| Tema: números e formas existem por si | — | não documentada | — | Sem base encontrada. |
| Tema: agir bem é questão de caráter | +0,5 | explícita | *História da sexualidade* II–III; "Sobre a genealogia da ética" (1983) | A ética como cuidado de si e "estética da existência", não como código. |
| Tema: a raiva deve ser superada | — | não documentada | — | Sem base encontrada. |
| Tema: devemos mais a quem é próximo | — | não documentada | — | Sem base encontrada. |
| Tema: obedecer à lei mesmo injusta | -0,5 | explícita | "O que é a crítica?" (1978) | A crítica é a arte de não ser governado tanto, nem desse jeito. |
| Tema: o que foi ganho com justiça é seu | — | não documentada | — | Sem base encontrada. |
| Tema: ser livre é não depender de ninguém | — | não documentada | — | Sem base encontrada. |
| Tema: fins políticos podem justificar matar inocentes | — | não documentada | — | Sem base encontrada. |
| Tema: a natureza tem valor por si | — | não documentada | — | Sem base encontrada. |

Cobertura: **6 de 12** afirmações e 2 de 18 temas.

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
| Tema: o passado fixa todas as decisões | — | não documentada | — | Sem base encontrada. |
| Tema: desigualdades devem favorecer os menos favorecidos | — | não documentada | "Famine, Affluence, and Morality" (1972) | Socorro aos pobres, igualdade de posses, crítica da exploração e utilidade marginal não estabelecem adesão nem oposição ao princípio da diferença institucional de Rawls. O número anterior foi suspenso para este recorte até pesquisa específica. |
| Tema: a pessoa acompanha a consciência | — | não documentada | — | Sem base encontrada. |
| Tema: teorias descrevem entidades inobserváveis | — | não documentada | — | Sem base encontrada. |
| Tema: gosto se discute | — | não documentada | — | Sem base encontrada. |
| Tema: sentir dor basta para contar moralmente | +1 | explícita | “All Animals Are Equal”, em *Animal Rights and Human Obligations*, 2ª ed. (1989) | O sofrimento é fundamento de interesses que devem ser considerados independentemente da espécie. Igual consideração não exige tratamento idêntico nem identifica toda questão sobre a vida com uma questão sobre dor. |
| Tema: crer exige evidência | — | não documentada | — | Sem base encontrada. |
| Tema: há providência divina sobre a vida humana | — | não documentada | Ética prática | A referência anterior não estabelece uma posição determinada sobre providência humana efetiva neste recorte. Suspensão de juízo, hipótese condicional, origem divina, crítica de uma prova e ausência de um Deus criador não equivalem automaticamente à mesma resposta; atribuição suspensa até pesquisa específica. |
| Tema: algo continua após a morte | — | não documentada | — | Sem base encontrada. |
| Tema: números e formas existem por si | — | não documentada | — | Sem base encontrada. |
| Tema: agir bem é questão de caráter | -1 | reconstruída | *Ética prática* cap. 1 | O utilitarismo de preferências julga pelas consequências. |
| Tema: a raiva deve ser superada | — | não documentada | — | Sem base encontrada. |
| Tema: devemos mais a quem é próximo | -1 | explícita | "Famine, Affluence, and Morality" (1972) | A distância não muda o dever de salvar a criança. |
| Tema: obedecer à lei mesmo injusta | — | não documentada | — | Sem base encontrada. |
| Tema: o que foi ganho com justiça é seu | -1 | explícita | *Ética prática* cap. 8 | Quem vive na abundância deve dar até perto do ponto em que daria sofrimento comparável. |
| Tema: ser livre é não depender de ninguém | — | não documentada | — | Sem base encontrada. |
| Tema: fins políticos podem justificar matar inocentes | — | não documentada | — | Sem base encontrada. |
| Tema: a natureza tem valor por si | -0,5 | reconstruída | *Ética Prática*, 2ª ed. (1993), cap. 10; SEP `ethics-environmental`, seção 4 | Considera interesses de humanos e outros seres sencientes; a leitura adotada não atribui interesses próprios a árvores e ecossistemas. Reconstrução para o cenário, apoiada no verbete; não implica indiferença ambiental. A íntegra da edição não foi conferida nesta revisão. |

Cobertura: **8 de 12** afirmações e 5 de 18 temas.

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
| Tema: o passado fixa todas as decisões | — | não documentada | — | Sem base encontrada. |
| Tema: desigualdades devem favorecer os menos favorecidos | — | não documentada | Analectos 16.1 | Socorro aos pobres, igualdade de posses, crítica da exploração e utilidade marginal não estabelecem adesão nem oposição ao princípio da diferença institucional de Rawls. O número anterior foi suspenso para este recorte até pesquisa específica. |
| Tema: a pessoa acompanha a consciência | — | não aplicável | — | Debate com conceitos modernos que não se projetam sobre o autor. |
| Tema: teorias descrevem entidades inobserváveis | — | não aplicável | — | Debate com conceitos modernos que não se projetam sobre o autor. |
| Tema: gosto se discute | +0,5 | explícita | *Analectos* 3.25 | A música Shao é perfeitamente bela e boa: há padrão de juízo. |
| Tema: sentir dor basta para contar moralmente | — | não documentada | Analectos 10.17, 7.27 | Ausência de fala, contratos, direitos iguais ou proibição absoluta de matar não implica ausência de consideração moral direta pelo sofrimento. A referência anterior não basta para essa conclusão; atribuição suspensa até pesquisa específica. |
| Tema: crer exige evidência | — | não documentada | — | Sem base encontrada. |
| Tema: há providência divina sobre a vida humana | — | não documentada | Analectos 6.22; 7.23; 11.12 | A referência anterior não estabelece uma posição determinada sobre providência humana efetiva neste recorte. Suspensão de juízo, hipótese condicional, origem divina, crítica de uma prova e ausência de um Deus criador não equivalem automaticamente à mesma resposta; atribuição suspensa até pesquisa específica. |
| Tema: algo continua após a morte | 0 | explícita | *Analectos* 11.12 | "Se ainda não sabes da vida, como saber da morte?" |
| Tema: números e formas existem por si | — | não documentada | — | Sem base encontrada. |
| Tema: agir bem é questão de caráter | +1 | explícita | *Analectos* 2.3; 12.1 | Governar pela virtude e pelo ritual, não por leis e castigos; a pessoa exemplar (*junzi*). |
| Tema: a raiva deve ser superada | — | não documentada | Analectos 3.20 | O tema agora pergunta especificamente sobre superar a raiva. Afirmações gerais sobre paixões, desejo, ascese, entusiasmo ou afetos inevitáveis não bastam para conservar o número anterior. Atribuição suspensa até pesquisa específica. |
| Tema: devemos mais a quem é próximo | +1 | explícita | *Analectos* 13.18; 1.2 | O pai encobre o filho, o filho encobre o pai, e "a retidão está nisso"; a piedade filial é a raiz. |
| Tema: obedecer à lei mesmo injusta | — | não documentada | — | Sem base encontrada. |
| Tema: o que foi ganho com justiça é seu | -0,5 | explícita | *Analectos* 16.1; 12.9 | Não preocupa a escassez, mas a distribuição desigual. |
| Tema: ser livre é não depender de ninguém | — | não documentada | — | Sem base encontrada. |
| Tema: fins políticos podem justificar matar inocentes | — | não documentada | Analectos 12.19 | O recorte é matar deliberadamente inocentes como meio político. Defesa da resistência, guerra, mentira ou violência em geral, recusa de crueldade e fala de personagem não bastam para decidir esse limite. Atribuição anterior retirada até pesquisa específica. |
| Tema: a natureza tem valor por si | — | não documentada | — | Sem base encontrada. |

Cobertura: **8 de 12** afirmações e 5 de 18 temas.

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
| Tema: o passado fixa todas as decisões | — | não documentada | — | Sem base encontrada. |
| Tema: desigualdades devem favorecer os menos favorecidos | — | não documentada | Tao Te Ching 77 | Socorro aos pobres, igualdade de posses, crítica da exploração e utilidade marginal não estabelecem adesão nem oposição ao princípio da diferença institucional de Rawls. O número anterior foi suspenso para este recorte até pesquisa específica. |
| Tema: a pessoa acompanha a consciência | — | não aplicável | — | Debate com conceitos modernos que não se projetam sobre o autor. |
| Tema: teorias descrevem entidades inobserváveis | — | não aplicável | — | Debate com conceitos modernos que não se projetam sobre o autor. |
| Tema: gosto se discute | — | não documentada | Tao Te Ching 2, 12 | Negar um belo independente do observador, adotar o prazer como critério ou observar contrastes culturais não basta para concluir que razões nunca qualificam melhor uma avaliação estética. A atribuição negativa anterior foi retirada. |
| Tema: sentir dor basta para contar moralmente | — | não documentada | — | Sem base encontrada. |
| Tema: crer exige evidência | — | não documentada | — | Sem base encontrada. |
| Tema: há providência divina sobre a vida humana | — | não documentada | Tao Te Ching 5 | A referência anterior não estabelece uma posição determinada sobre providência humana efetiva neste recorte. Suspensão de juízo, hipótese condicional, origem divina, crítica de uma prova e ausência de um Deus criador não equivalem automaticamente à mesma resposta; atribuição suspensa até pesquisa específica. |
| Tema: algo continua após a morte | — | não documentada | — | Sem base encontrada. |
| Tema: números e formas existem por si | — | não documentada | — | Sem base encontrada. |
| Tema: agir bem é questão de caráter | -0,5 | disputada | *Tao Te Ching* 18–19; 38 | A virtude mais alta não se pensa virtuosa; pede abandonar "benevolência e retidão". Critica o moralismo, mas valoriza o sábio. |
| Tema: a raiva deve ser superada | — | não documentada | Tao Te Ching 19; 46 | O tema agora pergunta especificamente sobre superar a raiva. Afirmações gerais sobre paixões, desejo, ascese, entusiasmo ou afetos inevitáveis não bastam para conservar o número anterior. Atribuição suspensa até pesquisa específica. |
| Tema: devemos mais a quem é próximo | -0,5 | reconstruída | *Tao Te Ching* 5; 49 | O sábio é imparcial e trata como seu o coração do povo. |
| Tema: obedecer à lei mesmo injusta | -0,5 | explícita | *Tao Te Ching* 57; 75 | Quanto mais leis e decretos, mais ladrões. |
| Tema: o que foi ganho com justiça é seu | -0,5 | explícita | *Tao Te Ching* 77 | O caminho do céu tira de quem tem demais e dá a quem falta. |
| Tema: ser livre é não depender de ninguém | — | não documentada | — | Sem base encontrada. |
| Tema: fins políticos podem justificar matar inocentes | — | não documentada | Tao Te Ching 30–31 | O recorte é matar deliberadamente inocentes como meio político. Defesa da resistência, guerra, mentira ou violência em geral, recusa de crueldade e fala de personagem não bastam para decidir esse limite. Atribuição anterior retirada até pesquisa específica. |
| Tema: a natureza tem valor por si | — | não documentada | Tao Te Ching 25; 29 | O tema separa o valor próprio da natureza dos benefícios a humanos e animais sencientes. Elogiar o natural, admitir seu uso, condenar crueldade ou prescrever uma regra monástica não basta para decidir esse recorte. Atribuição suspensa até pesquisa específica. |

Cobertura: **7 de 12** afirmações e 4 de 18 temas.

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
| Tema: o passado fixa todas as decisões | — | não documentada | SN 12 (originação dependente) | A fonte antes citada não estabelece, sem passos adicionais, uma resposta única sobre decisões sob condições exatamente idênticas. Causalidade, condicionamento social, imprevisibilidade e suspensão do juízo não equivalem a uma posição determinada neste contrafactual. Atribuição suspensa até pesquisa específica. |
| Tema: desigualdades devem favorecer os menos favorecidos | — | não documentada | — | Sem base encontrada. |
| Tema: a pessoa acompanha a consciência | — | não documentada | SN 22.59; Parfit, Reasons and Persons, ap. J | A crítica a um eu permanente não determina a resposta à transferência da consciência nem à identidade de uma cópia. Atribuição anterior retirada; falta base específica para este cenário. |
| Tema: teorias descrevem entidades inobserváveis | — | não aplicável | — | Debate com conceitos modernos que não se projetam sobre o autor. |
| Tema: gosto se discute | — | não documentada | — | Sem base encontrada. |
| Tema: sentir dor basta para contar moralmente | +0,5 | reconstruída | *Dhammapada* 129–130 | A consideração da vulnerabilidade e do apreço pela vida dos outros fundamenta não matar nem fazer matar. Aproximação ao critério de sofrimento, sem reduzir todo o ensino budista a uma tese moderna sobre senciência. |
| Tema: crer exige evidência | +0,5 | explícita | *Kālāma Sutta* (AN 3.65) | Não aceitar por tradição ou autoridade, mas pelo que se conhece por si; ainda assim, confia no ensinamento. |
| Tema: há providência divina sobre a vida humana | — | não documentada | Brahmajāla Sutta (DN 1) | A referência anterior não estabelece uma posição determinada sobre providência humana efetiva neste recorte. Suspensão de juízo, hipótese condicional, origem divina, crítica de uma prova e ausência de um Deus criador não equivalem automaticamente à mesma resposta; atribuição suspensa até pesquisa específica. |
| Tema: algo continua após a morte | +0,5 | disputada | SN 12.15; *Milindapañha* | Há renascimento, mas sem um eu permanente que passe de uma vida a outra. |
| Tema: números e formas existem por si | — | não documentada | — | Sem base encontrada. |
| Tema: agir bem é questão de caráter | +0,5 | explícita | AN 6.63 | "A intenção é o carma": a qualidade moral está na intenção e na mente. |
| Tema: a raiva deve ser superada | +1 | explícita | *Dhammapada* 221–223 | Recomenda abandonar a raiva e vencê-la por sua ausência. Isso não significa eliminar compaixão ou todos os afetos. |
| Tema: devemos mais a quem é próximo | -0,5 | explícita | *Metta Sutta* (Sn 1.8) | Amor ilimitado a todos os seres, como o de uma mãe pelo filho único. |
| Tema: obedecer à lei mesmo injusta | — | não documentada | — | Sem base encontrada. |
| Tema: o que foi ganho com justiça é seu | -0,5 | reconstruída | *Cakkavatti Sīhanāda Sutta* (DN 26) | O rei que não dá aos pobres causa o roubo e a violência. |
| Tema: ser livre é não depender de ninguém | — | não documentada | — | Sem base encontrada. |
| Tema: fins políticos podem justificar matar inocentes | -1 | explícita | *Dhammapada* 129–130 | Recomenda não matar nem fazer matar, considerando o temor da violência e o apreço pela vida dos outros. |
| Tema: a natureza tem valor por si | — | não documentada | Vinaya, Pācittiya 11 | O tema separa o valor próprio da natureza dos benefícios a humanos e animais sencientes. Elogiar o natural, admitir seu uso, condenar crueldade ou prescrever uma regra monástica não basta para decidir esse recorte. Atribuição suspensa até pesquisa específica. |

Cobertura: **8 de 12** afirmações e 8 de 18 temas.

