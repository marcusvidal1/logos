# Metodologia

Como o logos transforma respostas num resultado. O código está em [`src/lib/score.ts`](../src/lib/score.ts).

## Os dois testes

O teste cobre **20 temas** filosóficos essenciais, agrupados em 7 frentes: realidade e existência; mente, identidade e liberdade; conhecimento e verdade; ética e vida boa; política, justiça e sociedade; arte, beleza e interpretação; religião, morte e sentido da vida. Cada tema tem duas teses opostas, como as duas pontas de uma régua.

- **Ideias (20 perguntas):** uma ideia geral por tema, com explicação ao lado.
- **Ideias e casos (40 perguntas):** primeiro a ideia geral de cada tema; depois um caso concreto ou experimento de pensamento do mesmo tema, no lado oposto da régua.

## As respostas

| Resposta | Valor na régua do tema |
|---|---|
| Concordo totalmente | 1 |
| Concordo | 0,75 |
| Depende (fico no meio) | 0 |
| Discordo | −0,75 |
| Discordo totalmente | −1 |
| Não sei | 0 (o meio) |
| Não entendi a pergunta | fora da conta |

"Concordo" e "discordo" já são uma opinião quase completa, a três quartos do caminho. "Totalmente" leva até a ponta e indica que o tema importa para a pessoa: na comparação, esse tema pesa 1,5 em vez de 1. O valor de cada tema é a média das respostas dele, já orientadas para o mesmo lado da régua.

## A revisão (só no teste de 40)

Quando a resposta à ideia geral e a resposta ao caso do mesmo tema apontam para lados opostos, a pessoa vê esses temas antes do resultado e escolhe com qual fica: a ideia, o caso ou o meio. Ela também pode seguir com o que respondeu nos casos. Só a escolha entra na conta.

## As posições dos filósofos

O catálogo conta com **40 filósofos** documentados. Em cada tema, o filósofo tem uma posição apoiada em obras ou estudos de referência (com passagem e justificativa), uma suspensão documentada ou nenhuma posição. A posição pode ser:

- **explícita:** o filósofo diz isso numa passagem localizável;
- **reconstruída:** decorre do que ele escreveu, segundo a obra ou uma interpretação identificada.

Quando não há base suficiente, o tema fica sem posição para aquele filósofo e não entra na comparação.

## A comparação (alinhamento direcional regularizado)

1. Consideram-se apenas os temas em que a pessoa respondeu e o filósofo tem uma **posição firme** documentada (suspensões não ganham pontos extras contra respostas indecisas ou aleatórias).
2. Em cada tema comparado, multiplica-se o lado da pessoa pelo lado do filósofo, ponderado pelo peso do tema (`1,5` se a pessoa respondeu "totalmente", `1` nos demais): estar do mesmo lado soma; estar em lados opostos subtrai.
3. **Cautela pela cobertura (`k = 5`):** divide-se a soma pelo total de intensidade das posições do filósofo mais `5`. Isso funciona como um peso de prudência: quem tem menos temas documentados precisa de concordância mais consistente para chegar ao topo, sem banir nenhum filósofo da disputa e sem precisar de sorteios artificiais contra o acaso.
4. O índice final vai de −1 a +1 (exibido como afinidade de 0% a 100%, com 50% sendo neutro). Basta ter **5 temas firmes em comum** com a pessoa para participar.

Quando dois filósofos ficam praticamente empatados, o resultado avisa. E, se a pessoa discordar com firmeza de um tema marcado como central para o 1º colocado, o resultado mostra esse ponto de atenção logo no topo.

## O que o resultado mostra

- **Afinidade e contagem simples:** além da porcentagem de afinidade, mostramos em quantos temas firmes vocês ficaram do mesmo lado.
- **Linhas de pensamento:** a corrente do filósofo mais próximo (quando clara) e até 3 outras tradições filosóficas próximas às suas respostas.
- **Livros para começar:** uma obra acessível em português para os filósofos mais próximos.
- **Quem mais discorda de você:** o último na ordem, com os temas em que vocês ficam em lados opostos.
- **Sua constelação:** uma estrela por tema, agrupadas por frente. Quanto mais para fora, mais perto da tese da direita.

## Limites

O resultado é uma interpretação e um convite à leitura, não uma medida científica. As posições vêm de obras escritas em outros contextos, e um filósofo pode ter mudado de ideia ao longo da vida.
