<div align="center">

# logos

Um teste de filosofia em português: você responde a ideias e casos concretos sobre Deus, liberdade, justiça e o sentido da vida e descobre que filósofo pensa como você.

**[logos-filosofia.vercel.app](https://logos-filosofia.vercel.app)** · projeto pessoal · sem cadastro

</div>

## O que é

A pessoa escolhe um de dois testes:

- **Ideias**, com 20 perguntas: uma ideia geral para cada tema;
- **Ideias e casos**, com 40: cada tema como ideia geral e como caso concreto, com uma revisão quando as duas respostas apontam para lados opostos.

Um teste completo, com mais temas e filósofos, está em desenvolvimento.

O resultado mostra:

- o filósofo mais parecido, entre 40, com retrato em traço de tinta e em quantos temas vocês concordam;
- suas ideias centrais, onde vocês pensam parecido e onde se afastam, com a obra de onde vem cada posição;
- a corrente filosófica de que ele faz parte, outros filósofos próximos e um mosaico do seu perfil;
- livros em português para começar;
- quem mais discorda de você, com os temas de maior distância;
- seu perfil completo, régua por régua, em cada tema.

Cada posição de filósofo tem fonte e diz se é explícita ou reconstruída. Quando não há base nos textos, o tema fica sem posição em vez de ser preenchido por suposição. A [metodologia](docs/metodologia.md) explica o cálculo.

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
| `npm test` | confere integridade dos dados e roda os testes unitários |

## Estrutura

```
docs/
  metodologia.md       como o resultado é calculado
scripts/
  verificar-dados.mjs  confere perguntas, teses, posições, obras e correntes (npm test)
  testes/              testes unitários de textos e mosaico
src/
  pages/               início, teste, resultado, termos e API de registro anônimo
  components/          cabeçalho, rodapé, janela de escolha do teste, logo, tema claro/escuro
  layouts/             o esqueleto HTML comum
  assets/retratos/     40 retratos dos filósofos em SVG vetorial
  lib/score.ts         perfil, revisão e alinhamento direcional regularizado
  lib/result.ts        montagem do resultado (cartões, réguas, correntes, livros e contraste)
  lib/retratos.ts      carregamento dos retratos em SVG/PNG
  lib/mosaico.ts       mosaico de meias-luas por frente filosófica
  lib/telas.ts         alternância de cores, entrada das telas e anotações
  lib/textos.ts        concordância de gênero e pontuação das fontes
  lib/html.ts          pequenas peças de HTML (faixa grega, seta de rolagem)
  data/                perguntas, teses, posições, ideias, correntes, obras, nomes e filósofos
  styles/              estilos globais (visual Cartaz) e do resultado
public/                arquivos servidos como estão (ícone, robots e imagem de compartilhamento)
```

Os arquivos `perguntas.json`, `teses.json`, `posicoes.json`, `ideias.json`, `correntes.json` e `obras.json`, em `src/data/`, vêm da pesquisa do projeto (com referências primárias e da *Stanford Encyclopedia of Philosophy*). Para sugerir correções em uma pergunta ou posição, abra uma issue com a fonte.

A primeira versão do site, com os testes Diálogo e Ensaio, está guardada na etiqueta [`v1-primeira-versao`](https://github.com/marcusvidal1/logos/tree/v1-primeira-versao).

## Como contribuir

Issues e pull requests são bem-vindos, de correções de texto a melhorias no código. Antes, leia o [guia de contribuição](CONTRIBUTING.md). Para mudar a posição de um filósofo, traga a fonte.

## Licença

Todos os direitos reservados. O código, as perguntas, as posições dos filósofos e os textos não podem ser copiados nem reutilizados sem autorização: veja [LICENSE](LICENSE) e os [termos de uso](https://logos-filosofia.vercel.app/termos). Quem quiser colaborar é bem-vindo: escreva para marcusvidal99@gmail.com.
