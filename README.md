<div align="center">

# logos

Um teste de filosofia em português: você responde 30 perguntas (ou 60, no Ensaio) e descobre com quais filósofos pensa parecido.

**[logos-filosofia.vercel.app](https://logos-filosofia.vercel.app)** · em fase de teste · projeto pessoal · sem cadastro

</div>

> **Fase de teste.** O logos ainda está sendo testado com as primeiras pessoas. Perguntas, posições dos filósofos e pontuação podem mudar, e um resultado de hoje pode não ser o mesmo amanhã. É um projeto pessoal, feito para explorar ideias, não um estudo científico.

## O que é

A pessoa escolhe o Diálogo (30 perguntas) ou o Ensaio (60) e responde, entre afirmações e dilemas clássicos (o bonde, a máquina de experiências, o véu da ignorância), dizendo o quanto concorda com cada uma. O resultado mostra:

- o filósofo mais próximo, entre 40, e em que temas vocês pensam parecido;
- a escola e a linha de pensamento dele;
- outros filósofos próximos e livros para começar;
- o oposto: quem mais discorda de você nos temas comparados;
- o perfil completo, numa rosa com 12 afirmações e mais 6 temas (18 no Ensaio).

Cada posição de filósofo tem fonte e um estado (explícita, reconstruída ou disputada). Quando não há base nos textos, o tema fica sem posição em vez de ser preenchido por suposição. A [metodologia](docs/metodologia.md) explica o cálculo. A [primeira revisão](docs/revisao-2026-11-03.md) e a [segunda revisão](docs/revisao-quatro-temas-2026-11-03.md), de 03/11/2026, registram fontes consultadas, atribuições retiradas e limitações ainda abertas; as referências restantes continuam em revisão.

## Inspiração

Inspirado no [12 Axes](https://github.com/RomanCypherpunk/12axes).

## Como rodar

Requer [Node.js](https://nodejs.org) 22.23.4 ou mais recente (exigência do Astro 7).

```bash
npm install
npm run dev
```

O site abre em `http://localhost:4321`.

| Comando | O que faz |
|---|---|
| `npm run dev` | servidor local com recarga automática |
| `npm run build` | gera o site estático em `dist/` |
| `npm run preview` | serve o `dist/` para conferir o build |
| `npm run dados` | gera os dados do site a partir de `conteudo/` e confere a consistência |
| `npm test` | verifica modos, links, orientação das respostas e comparação com posições ausentes |

## Estrutura

```
conteudo/            fonte do conteúdo, em Markdown
  perguntas.md       as 30 perguntas do Diálogo, com as camadas que o site mostra
  perguntas-ensaio.md as 30 que o Ensaio acrescenta
  dossies.md         posição de cada filósofo em cada tema, com fonte
docs/
  metodologia.md     como a afinidade e o resultado são calculados
scripts/
  gerar-dados.mjs    lê conteudo/ e gera src/data/*.json (npm run dados)
src/
  pages/             as três páginas: início, teste e resultado
  components/        partes reutilizáveis (cabeçalho, rosa, seletor de formato…)
  layouts/           o esqueleto HTML comum
  lib/score.ts       pontuação, empate, oposto e links de resultado
  lib/render.ts      HTML do resultado (rosa, réguas, cartões)
  data/              afirmações, filósofos, escolas e os JSON gerados
  styles/            estilos globais e do resultado
public/              arquivos servidos como estão (ícone)
```

**Conteúdo e código ficam separados.** Para mudar uma pergunta ou a posição de um filósofo, edite o Markdown em `conteudo/` e rode `npm run dados`. Os arquivos `src/data/perguntas.json` e `src/data/dossies.json` são gerados: não edite à mão.

## Como contribuir

Pull requests são bem-vindos, de correções de texto a melhorias no código. Antes, leia o [guia de contribuição](CONTRIBUTING.md). Para mudar a posição de um filósofo, traga a fonte.

## Licença

- **Código** (tudo fora de `conteudo/` e `docs/`): [MIT](LICENSE).
- **Conteúdo** (`conteudo/` e `docs/`: perguntas, dossiês, textos e metodologia): [CC BY-NC-SA 4.0](LICENSE-CONTEUDO.md). Pode ser reutilizado com crédito, sem uso comercial e com a mesma licença.
