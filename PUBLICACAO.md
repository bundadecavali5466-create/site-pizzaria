# Publicação no Cloudflare Pages

## Projeto

Este é um site estático em HTML, CSS e JavaScript puro. Não usa framework, dependências npm, servidor ou etapa de compilação. O `index.html`, `styles.css`, `script.js` e `_headers` ficam na raiz e podem ser publicados diretamente.

## Opção A: conectar ao Git para atualizações automáticas

1. Envie estes arquivos para a raiz de um repositório GitHub ou GitLab.
2. No painel Cloudflare, abra **Workers & Pages** e crie uma aplicação Pages conectada ao repositório.
3. Escolha a branch de produção.
4. Use estas configurações:
   - **Framework preset:** None
   - **Build command:** deixe em branco
   - **Build output directory:** `.`
   - **Root directory:** `/` (raiz do repositório)
5. Salve e aguarde a publicação. Os próximos pushes na branch de produção atualizam o site.

## Opção B: enviar os arquivos manualmente

No painel **Workers & Pages**, crie um projeto Pages por **Direct Upload** e envie a pasta raiz do projeto ou um ZIP com os quatro arquivos. Não compacte uma pasta externa que deixe os arquivos do site escondidos em um nível adicional. Uma publicação manual não recebe atualizações automáticas do Git.

Escolha o método com atenção: um projeto Pages criado com Git integration não pode ser convertido para Direct Upload, e um criado com Direct Upload não pode ser convertido para Git integration. Para atualizações recorrentes, prefira Git integration.

## Antes de divulgar o endereço

- Substitua o telefone fictício `5511999990000` em `index.html` e `script.js` pelo WhatsApp real, em formato internacional e só com números.
- Atualize endereço, horários, preços, promoções, avaliações e dados de SEO em `index.html` e `script.js`.
- As fotos e fontes são carregadas de serviços externos (Unsplash e Google Fonts), então essas imagens e fontes precisam continuar acessíveis pela internet.
- Se tiver domínio próprio, conecte-o ao projeto Pages após a primeira publicação.

