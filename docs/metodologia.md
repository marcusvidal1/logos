# Metodologia

Como o logos transforma respostas num resultado. O código está em [`src/lib/score.ts`](../src/lib/score.ts).

## Os dois testes

O teste cobre **27 temas** filosóficos, agrupados em 8 frentes: realidade e existência; mente, identidade e liberdade; conhecimento e verdade; linguagem, lógica e ciência; ética e vida boa; política, justiça e sociedade; arte, beleza e interpretação; religião, morte e sentido da vida. Cada tema tem duas teses opostas, como as duas pontas de uma régua.

- **Casos (27 perguntas):** um caso concreto por tema, uma situação do dia a dia ou um experimento de pensamento, com uma frase para a pessoa concordar ou discordar.
- **Ideias e casos (54 perguntas):** primeiro uma ideia geral de cada tema; depois o caso concreto do mesmo tema, com a frase do lado oposto da régua.

## As respostas

| Resposta | Valor na régua do tema |
|---|---|
| Concordo totalmente | 1 |
| Concordo | 0,75 |
| Depende | 0 |
| Discordo | −0,75 |
| Discordo totalmente | −1 |
| Não sei | 0 (o meio) |
| Pular | fora da conta |

"Concordo" e "discordo" já são uma opinião quase completa, a três quartos do caminho. "Totalmente" leva até a ponta e indica que o tema importa para a pessoa: na comparação, esse tema pesa 1,5 em vez de 1. O valor de cada tema é a média das respostas dele, já orientadas para o mesmo lado da régua.

## A revisão (só no teste de 54)

Quando a resposta à ideia geral e a resposta ao caso do mesmo tema apontam para lados opostos, a pessoa vê esses temas antes do resultado e escolhe com qual fica: a ideia, o caso ou o meio. Ela também pode seguir com o que respondeu nos casos. Só a escolha entra na conta.

## As posições dos filósofos

Cada filósofo tem, em cada tema, uma posição documentada numa obra, com a passagem e uma justificativa, ou nenhuma posição. A posição pode ser:

- **explícita:** o filósofo diz isso numa passagem localizável;
- **reconstruída:** decorre do que ele escreveu, segundo a obra ou uma interpretação identificada.

Quando o filósofo suspende o juízo ou recusa a pergunta, ele fica no meio da régua. Quando não há base, o tema fica sem posição: não entra na comparação com ele e nunca conta como discordância.

## A comparação

1. Em cada tema em que a pessoa respondeu e o filósofo tem posição, mede-se a distância entre os dois na régua.
2. As distâncias são somadas dentro de cada frente, com o peso de cada tema, e depois se tira a média entre as frentes, para que uma frente com muitos temas não domine o resultado.
3. **Ajuste pela cobertura:** como a nota de um produto com poucas avaliações, a afinidade é puxada para uma referência, como se houvesse mais 3 temas neutros. Quem tem muitos temas quase não muda.

## A ordem dos filósofos

Filósofos com poucos temas documentados variam mais de pessoa para pessoa e, só por isso, chegariam ao primeiro lugar mais vezes. Para corrigir isso, o site compara cada filósofo com **1.500 testes respondidos ao acaso**, sempre os mesmos, e ordena pelo quanto a afinidade da pessoa fica acima do que o acaso daria. Há uma régua para cada teste.

**Quem disputa o primeiro lugar:** filósofos com posição documentada em **pelo menos 12 dos 27 temas** e com pelo menos 8 temas em comum com as respostas da pessoa. Quem tem menos de 12 aparece à parte, em "Quem também pensaria como você", quando concorda com a pessoa em pelo menos 60% dos temas que tem.

Quando dois filósofos ficam praticamente iguais, o resultado mostra os dois.

## O que o resultado mostra

- **"Vocês concordam em X de Y temas":** entre os temas em que o filósofo tem posição firme, em quantos vocês estão do mesmo lado, a no máximo um quarto da régua de distância. É uma contagem simples, para ler; a ordem vem da conta acima.
- **Quem mais discorda de você:** o último na ordem, entre os que disputam o primeiro lugar, com os temas em que vocês estão em lados opostos.
- **Sua constelação:** uma estrela por tema, agrupadas por frente. Quanto mais para fora, mais perto da tese da direita.

## Limites

O resultado é uma interpretação, não uma medida científica. As posições vêm de obras escritas em outros contextos, e um filósofo pode ter mudado de ideia ao longo da vida. A lista de filósofos cresce conforme a pesquisa avança, então o mesmo link pode mostrar um resultado diferente no futuro: as respostas são as mesmas, mas a comparação passa a incluir os nomes novos.
