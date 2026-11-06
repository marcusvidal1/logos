<div align="center">

# logos

Um teste de filosofia em português: você responde a ideias e casos concretos sobre Deus, liberdade, justiça e o sentido da vida e descobre que filósofo pensa como você.

**[logos-filosofia.vercel.app](https://logos-filosofia.vercel.app)** · projeto pessoal · sem cadastro

</div>

## O que é

A pessoa escolhe um de dois testes:

- **Casos**, com 27 perguntas: um caso concreto para cada tema;
- **Ideias e casos**, com 54: cada tema como ideia geral e como caso, com uma revisão quando as duas respostas não batem.

Um teste completo, com mais temas e filósofos, está em desenvolvimento.

O resultado mostra:

- o filósofo mais parecido, entre 20, e em quantos temas vocês concordam;
- onde vocês pensam parecido e onde se afastam, com a obra de onde vem cada posição;
- outros filósofos próximos e quem também pensaria como você;
- livros para começar;
- quem mais discorda de você;
- uma constelação com o que você pensa em cada área.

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
| `npm test` | confere se perguntas, teses, posições e obras batem entre si |

## Estrutura

```
docs/
  metodologia.md       como o resultado é calculado
scripts/
  verificar-dados.mjs  confere os dados (npm test)
src/
  pages/               as três páginas: início, teste e resultado
  components/          cabeçalho, rodapé, janela de escolha do teste, logo, tema claro/escuro
  layouts/             o esqueleto HTML comum
  lib/score.ts         a conta: perfil, revisão, comparação, calibração e ordem
  lib/result.ts        o HTML do resultado (constelação, cartões, réguas)
  lib/html.ts          pequenas peças de HTML (iniciais, faixa grega)
  data/                perguntas, teses, posições, obras e filósofos
  styles/              estilos globais e do resultado
public/                arquivos servidos como estão (ícone, imagem de compartilhamento)
```

Os arquivos `perguntas.json`, `teses.json`, `posicoes.json` e `obras.json`, em `src/data/`, vêm da pesquisa do projeto e não são editados à mão. Para corrigir uma pergunta ou uma posição, abra uma issue.

A primeira versão do site, com os testes Diálogo e Ensaio, está guardada na etiqueta [`v1-primeira-versao`](https://github.com/marcusvidal1/logos/tree/v1-primeira-versao).

## Como contribuir

Issues e pull requests são bem-vindos, de correções de texto a melhorias no código. Antes, leia o [guia de contribuição](CONTRIBUTING.md). Para mudar a posição de um filósofo, traga a fonte.

## Licença

Todos os direitos reservados. O código, as perguntas, as posições dos filósofos e os textos não podem ser copiados nem reutilizados sem autorização: veja [LICENSE](LICENSE) e os [termos de uso](https://logos-filosofia.vercel.app/termos). Quem quiser colaborar é bem-vindo: escreva para marcusvidal99@gmail.com.
