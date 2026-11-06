# Como contribuir

Obrigado por querer ajudar. Issues e pull requests são bem-vindos, e uma correção pequena vale tanto quanto uma função nova.

O logos é um projeto pessoal em construção, então algumas coisas ainda podem mudar de rumo. Para qualquer mudança maior que uma correção, abra uma issue antes, para combinarmos o caminho antes de você escrever o código.

## O que você pode trazer

- **Erros no site**: os passos para reproduzir, o que você esperava e o que aconteceu (navegador e celular ou computador ajudam).
- **Correções de conteúdo**: erros de português, uma pergunta confusa, uma bio imprecisa.
- **Posição de um filósofo**: uma posição errada ou uma que falta. Traga a fonte (obra e passagem, ou verbete de enciclopédia) e diga se a posição é explícita ou reconstruída. Sem fonte, a posição não entra.
- **Melhorias no código**: acessibilidade, desempenho, organização.

## Preparar o ambiente

O [README](README.md#como-rodar) explica como rodar o site localmente.

## Como o conteúdo funciona

As perguntas, as teses de cada tema, as posições dos filósofos e as obras ficam em `src/data/` (`perguntas.json`, `teses.json`, `posicoes.json` e `obras.json`). Esses arquivos vêm da pesquisa do projeto e não são editados à mão: para corrigir uma pergunta ou uma posição, abra uma issue com a fonte. As bios e as ideias famosas ficam em `src/data/philosophers.ts` e podem ser corrigidas por pull request. A conta está na [metodologia](docs/metodologia.md).

## Antes de abrir o pull request

Faça uma mudança por pull request e confira:

1. `npm test` roda sem erro;
2. `npm run build` termina sem erro;
3. o teste e a página de resultado funcionam no celular e no computador, no tema claro e no escuro (se você mexeu no visual);
4. a descrição diz o que mudou, por quê, e como você conferiu.

A verificação automática do GitHub roda os passos 1 e 2 em todo pull request.

## Estilo

- Textos em português do Brasil, frases curtas e diretas.
- Código em TypeScript e Astro, sem bibliotecas novas sem conversar antes.
- Mensagens de commit em português, no imperativo e curtas (por exemplo, "Corrige a fonte da posição de Hume sobre causalidade").

## Licença das contribuições

O logos é de todos os direitos reservados (veja [LICENSE](LICENSE)). Ao abrir um pull request ou mandar uma sugestão, você autoriza que ela seja usada no projeto, com crédito quando você quiser. Envie só o que você escreveu ou tem direito de compartilhar.
