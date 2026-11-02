# Metodologia

Como o logos transforma respostas num resultado. O código está em [`src/lib/score.ts`](../src/lib/score.ts).

## O que o teste mede

Há dois formatos: o **Diálogo**, com 30 perguntas, e o **Ensaio**, que repete as 30 e acrescenta outras 30. A pessoa responde cada uma numa escala de concordância (concordo totalmente, concordo, depende, discordo, discordo totalmente) ou marca "não sei" ou "não entendi a pergunta". Essas duas ficam fora da conta. As perguntas medem:

- **12 afirmações**, que formam a rosa do resultado: tudo é físico; nossas escolhas são livres; existe uma realidade divina; dá para saber coisas só pensando; a verdade não depende de nós; é possível ter certeza; há certo e errado para todos; o que importa é o resultado; prazer é o centro da vida boa; o indivíduo vem antes do grupo; as instituições precisam mudar; o sentido da vida é criado por nós.
- **6 temas fora da rosa**: tudo tem uma causa; priorizar quem está pior; a cópia do teletransporte seria você; elétrons existem; gosto se discute; sentir dor basta para contar moralmente.
- **12 temas que só o Ensaio pergunta**: crer exige evidência; o divino se importa conosco; algo continua após a morte; números e formas existem por si; agir bem é questão de caráter; emoções fortes devem ser eliminadas; devemos mais a quem é próximo; obedecer à lei mesmo injusta; o que foi ganho com justiça é seu; ser livre é não depender de ninguém; grandes fins justificam meios violentos; a natureza tem valor por si. Foram escolhidos por separar filósofos que, nas 30 perguntas do Diálogo, concordam em quase tudo.

Cada afirmação tem duas perguntas, uma a favor e outra contra, para equilibrar quem tende a concordar com tudo. No Diálogo, cada tema fora da rosa tem uma; no Ensaio, todos têm duas, uma em cada sentido. Uma pergunta do Ensaio (a 33) é de alternativas: cada opção equivale a um ponto da escala. O texto das perguntas está em [`conteudo/perguntas.md`](../conteudo/perguntas.md) e [`conteudo/perguntas-ensaio.md`](../conteudo/perguntas-ensaio.md).

O link do resultado guarda as respostas como uma sequência de dígitos, uma por pergunta; o tamanho dela (30 ou 60) diz o formato. O resultado do Diálogo só mostra os temas do Diálogo.

## As posições dos filósofos

Cada um dos 40 filósofos tem um dossiê em [`conteudo/dossies.md`](../conteudo/dossies.md), com uma posição de −1 a +1 em cada afirmação e tema, a fonte e o estado da atribuição:

- **explícita**: o filósofo afirma ou nega a tese numa passagem localizável;
- **reconstruída**: a tese decorre de outras posições dele, com a justificativa escrita;
- **disputada**: os intérpretes divergem ou ele mudou de posição; o número é a leitura escolhida, e a justificativa diz qual é a outra;
- **não documentada** ou **não aplicável**: sem posição. O tema fica fora da comparação com esse filósofo e nunca conta como discordância.

## Como a afinidade é calculada

1. **Só entra o que dá para comparar**: os temas em que a pessoa respondeu e o filósofo tem posição.
2. **Distância em cada tema**: `d = |você − filósofo| / 2`, de 0 (mesma posição) a 1 (extremos opostos).
3. **Peso igual por área**: os temas (18 no Diálogo, 30 no Ensaio) são agrupados em 11 áreas da filosofia (o código de cada uma está no campo `area` de [`src/data/axes.ts`](../src/data/axes.ts)):
   - A01 · realidade e existência das coisas;
   - A02 · mente, identidade e liberdade;
   - A03 · conhecimento e verdade;
   - A05 · ciência e explicação;
   - A06 · fundamentos da moral;
   - A07 · ação moral e vida boa;
   - A08 · política, justiça e vida social;
   - A09 · religião, fé e transcendência;
   - A10 · estética, arte e interpretação;
   - A11 · sentido, finitude e formação de si;
   - A12 · animais, ambiente, futuro e tecnologia.

   Cada área comparada pesa o mesmo, dividida entre os seus temas, para que uma área com mais perguntas não domine só pela quantidade. A A04 (lógica, linguagem e método) ainda não tem perguntas.
4. **Afinidade bruta**: `100 × (1 − distância média)`.
5. **Ajuste pela cobertura**: `afinidade = (n × bruta + 3 × 66,7) / (n + 3)`, com `n` = temas comparados. Funciona como a nota de um produto com poucas avaliações: com poucos temas, o valor é puxado para 66,7, que é a afinidade média entre respostas ao acaso (a distância média entre dois pontos sorteados de −1 a +1 é 2/3). Sem isso, filósofos com poucas posições documentadas venciam mais do que deviam, só por terem menos chances de discordar.

A afinidade é um índice do site, não uma porcentagem da obra de ninguém.

## O resultado

- **Destaque**: o filósofo com maior afinidade entre os que têm pelo menos **6 temas comparados em 3 áreas**.
- **Empate**: quando outros filósofos têm a mesma afinidade arredondada do primeiro, todos aparecem no topo, um por vez.
- **Oposto**: o filósofo elegível com menor afinidade. Falta de documentação nunca conta como oposição.
- **Escola**: vem da relação documentada do filósofo do destaque com uma tradição, não de uma média.

## Conferências

`npm run dados` gera os dados do site a partir dos dois documentos de conteúdo e recusa gerar se encontrar:

- uma linha fora do padrão;
- uma posição fora da escala, ou sem estado compatível;
- um filósofo citado numa pergunta com posição do lado contrário no dossiê.

## Limitações

- O teste não é um estudo científico. É uma forma de explorar ideias.
- As localizações nas obras vêm do conhecimento padrão dos textos e de verbetes como os da Stanford Encyclopedia of Philosophy. Passagens usadas como citação precisam ser conferidas numa edição identificada.
- Alguns filósofos têm poucas posições documentadas (Diógenes e Foucault, com 6 temas; Rawls, com 8), por falta de textos sobre o tema ou por escolha do próprio autor.
- Com respostas no meio da escala, o resultado tende a cair em autores moderados, como Sexto Empírico e Lao-Tsé.
