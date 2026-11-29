# Catálogo de Produtos

Projeto de catálogo de produtos para lojas. Banco de imagens.

Catálogo de imagens estático (HTML/CSS/JS puro, sem instalação).

- Até **100 páginas** com **10 imagens por página** (máx. 1000 imagens).
- Clique numa imagem para abrir em **tela cheia**.
- Na tela cheia, **role a rodinha do mouse** para passar de uma imagem para a outra (também funciona com ↑ ↓, PageUp/PageDown, as setas na tela ou deslizando o dedo no celular). `Esc` fecha.
- A navegação na tela cheia continua entre as páginas. Ao fechar, a grade abre na página da última imagem vista.

## Como usar

1. Coloque as imagens na pasta `imagens/` (jpg, jpeg, png, webp, gif, avif). A ordem segue o nome do arquivo, com ordenação numérica natural (`produto-2` vem antes de `produto-10`).
2. Dê dois cliques em `gerar-lista.bat` (ou rode `powershell -ExecutionPolicy Bypass -File gerar-lista.ps1`). Isso atualiza `js/imagens.js`.
3. Abra o `index.html` no navegador.

Enquanto `js/imagens.js` estiver vazio, o catálogo mostra 120 imagens de exemplo (picsum.photos).

Para dar um título a cada imagem, edite `js/imagens.js` e use objetos:

```js
window.IMAGENS = [
  { src: "imagens/produto-01.jpg", titulo: "Cadeira Azul" },
  "imagens/produto-02.jpg"
];
```

## Estrutura

| Arquivo | Função |
|---|---|
| `index.html` | Página |
| `css/style.css` | Estilos da grade, da paginação e da tela cheia |
| `js/app.js` | Paginação e visualizador em tela cheia |
| `js/imagens.js` | Lista de imagens (gerada) |
| `gerar-lista.ps1` / `.bat` | Gera a lista a partir da pasta `imagens/` |
