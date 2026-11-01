# Como contribuir

Obrigado por querer ajudar. Issues e pull requests são bem-vindos, e uma correção pequena vale tanto quanto uma função nova.

O logos é um projeto pessoal em fase de teste, então algumas coisas ainda podem mudar de rumo. Para qualquer mudança maior que uma correção, abra uma issue antes, para combinarmos o caminho antes de você escrever o código.

## O que você pode trazer

- **Erros no site**: os passos para reproduzir, o que você esperava e o que aconteceu (navegador e celular ou computador ajudam).
- **Correções de conteúdo**: erros de português, uma pergunta confusa, uma bio imprecisa.
- **Posição de um filósofo**: uma posição errada ou uma que falta. Traga a fonte (obra e passagem, ou verbete de enciclopédia) e diga se a posição é explícita, reconstruída ou disputada. Sem fonte, a posição não entra.
- **Melhorias no código**: acessibilidade, desempenho, organização.

## Preparar o ambiente

O [README](README.md#como-rodar) explica como rodar o site localmente.

## Como o conteúdo funciona

O texto das perguntas e as posições dos filósofos ficam em Markdown, em `conteudo/`. O script `npm run dados` lê esses arquivos e gera `src/data/perguntas.json` e `src/data/dossies.json`. Por isso:

1. edite só o Markdown, nunca os JSON gerados;
2. rode `npm run dados` depois de editar. O script recusa gerar os dados se encontrar uma linha fora do padrão, uma posição sem estado compatível ou um filósofo citado numa pergunta com posição do lado contrário no dossiê;
3. inclua no pull request o Markdown e os JSON gerados.

As regras dos estados (explícita, reconstruída, disputada, não documentada, não aplicável) estão no topo de [`conteudo/dossies.md`](conteudo/dossies.md). A conta da afinidade está na [metodologia](docs/metodologia.md).

## Antes de abrir o pull request

Faça uma mudança por pull request e confira:

1. `npm run dados` roda sem erro (se você mexeu em `conteudo/`);
2. `npm run build` termina sem erro;
3. o teste e a página de resultado funcionam no celular e no computador, no tema claro e no escuro (se você mexeu no visual);
4. a descrição diz o que mudou, por quê, e como você conferiu.

A verificação automática do GitHub roda os passos 1 e 2 em todo pull request.

## Estilo

- Textos em português do Brasil, frases curtas e diretas.
- Código em TypeScript e Astro, sem bibliotecas novas sem conversar antes.
- Mensagens de commit em português, no imperativo e curtas (por exemplo, "Corrige a fonte da posição de Hume sobre causalidade").

## Licença das contribuições

Ao abrir um pull request, você concorda que a sua contribuição seja publicada sob as licenças do projeto: [MIT](LICENSE) para código e [CC BY-NC-SA 4.0](LICENSE-CONTEUDO.md) para conteúdo. Envie só o que você escreveu ou tem direito de compartilhar.
