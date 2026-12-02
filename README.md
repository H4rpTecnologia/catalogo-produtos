# Catálogo de Produtos

Projeto de catálogo de produtos para lojas. Banco de imagens.

Catálogo de imagens estático (HTML/CSS/JS puro, sem instalação).

- Até **100 páginas** com **10 imagens por página** (máx. 1000 imagens).
- Clique numa imagem para abrir em **tela cheia**.
- Na tela cheia, **role a rodinha do mouse** para passar de uma imagem para a outra (também funciona com ↑ ↓, PageUp/PageDown, as setas na tela ou deslizando o dedo no celular). `Esc` fecha.
- A navegação na tela cheia continua entre as páginas. Ao fechar, a grade abre na página da última imagem vista.
- **17 temas** no botão "Tema" do topo. Cada um muda cores, fontes, decoração, disposição das imagens e o cenário da tela cheia. A escolha fica salva no navegador de quem escolheu.

## Temas

| Tema | Disposição das imagens |
|---|---|
| Natal | Árvore de presentes |
| Ano Novo | Roda em volta do relógio |
| Carnaval | Onda de serpentina |
| Páscoa | Ovos intercalados |
| Dia das Mães | Camafeus |
| Dia dos Namorados | Polaroides em forma de coração |
| Festa Junina | Bandeirinhas no varal |
| Dia dos Pais | Parede de quadros |
| Dia das Crianças | Trenzinho |
| Halloween | Molduras penduradas em teias |
| Black Friday | Vitrine com destaques |
| Religioso | Arcos de capela |
| Primavera | Flor (centro e pétalas) |
| Verão | Boias nas ondas |
| Outono | Folhas ao vento |
| Inverno | Cristais de gelo |
| Padrão | Grade 5 x 2 |

Em telas de celular os temas usam 2 colunas. Para mudar o tema que aparece na primeira visita, altere `TEMA_INICIAL` em `js/temas.js`.

Para criar um tema: adicione uma linha em `GRUPOS` (`js/temas.js`), o cenário em `ARTE` (`js/arte.js`) e um bloco `[data-tema="id"]` em `css/temas.css`.

As fontes vêm do Google Fonts e estão em `fontes/`, para o site funcionar sem internet.

## Como usar

Abra o `index.html` no navegador. Enquanto não houver imagens, o catálogo mostra 120 exemplos (picsum.photos).

### Admin

No menu, abra **Admin** (de preferência no Chrome ou Edge, no computador):

1. Importe várias imagens de uma vez.
2. Em **Ordem**, arraste, use as setas ou digite a posição.
3. Em **Informações**, deixe como somente imagem ou marque "Com informações" e preencha título, descrição e, se quiser, o valor. Dá para colar as três colunas do Excel.
4. Clique em **Salvar no catálogo**. No Chrome e no Edge, na primeira vez, escolha a pasta do projeto (a que tem o `index.html`).

No Brave, Firefox e Safari, **Salvar no catálogo** guarda tudo no próprio navegador (só naquele computador, e limpar os dados do navegador apaga). Para publicar ou guardar uma cópia, use **Baixar para publicar** e extraia o zip na pasta do projeto, substituindo `js/imagens.js`. Enquanto houver catálogo salvo no navegador, é ele que aparece ali, e não o `js/imagens.js`.

No Chrome e no Edge, o Admin copia as imagens para `imagens/` e grava `js/imagens.js`. Remover um produto tira da lista, mas não apaga o arquivo de `imagens/`.

Produtos com informações abrem com a imagem à esquerda e o texto à direita, na fonte do tema.

Não há login. Ao publicar o site, não envie o `admin.html` (nem `js/admin.js` e `css/admin.css`) e tire o link do menu em `index.html`.

### Sem o Admin

Coloque as imagens em `imagens/` e dê dois cliques em `gerar-lista.bat`. Se a lista já foi salva pelo Admin, o script não a sobrescreve.

Formato de `js/imagens.js`:

```js
window.IMAGENS = [
  { src: "imagens/cadeira.jpg", titulo: "Cadeira Azul", descricao: "Madeira maciça", valor: 249.9 },
  { src: "imagens/mesa.jpg" }
];
```

## Estrutura

| Arquivo | Função |
|---|---|
| `index.html` | Página |
| `css/style.css` | Estrutura da página, da paginação e da tela cheia |
| `css/temas.css` | Cores, fontes e disposição de cada tema |
| `css/fontes.css`, `fontes/` | Fontes dos temas |
| `js/temas.js` | Lista de temas, decoração e painel de escolha |
| `js/arte.js` | Ilustrações SVG dos temas |
| `js/armazem.js` | Catálogo salvo no navegador |
| `admin.html`, `js/admin.js`, `css/admin.css` | Importação, ordem e informações dos produtos |
| `js/app.js` | Paginação e visualizador em tela cheia |
| `js/imagens.js` | Lista de imagens (gerada) |
| `gerar-lista.ps1` / `.bat` | Gera a lista a partir da pasta `imagens/` |
