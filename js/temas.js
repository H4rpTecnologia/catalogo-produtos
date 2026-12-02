(function () {
  "use strict";

  // Tema exibido para quem ainda não escolheu nenhum.
  const TEMA_INICIAL = "padrao";

  // Para criar um tema: adicione uma linha aqui, o cenário em js/arte.js
  // e o bloco [data-tema="id"] em css/temas.css.
  const GRUPOS = [
    { nome: "Festas e datas", temas: [
      { id: "natal", nome: "Natal", frase: "A magia do Natal em cada detalhe" },
      { id: "anonovo", nome: "Ano Novo", frase: "Um brinde a novos começos" },
      { id: "carnaval", nome: "Carnaval", frase: "Cor, brilho e muita folia" },
      { id: "pascoa", nome: "Páscoa", frase: "Doces surpresas para celebrar" },
      { id: "maes", nome: "Dia das Mães", frase: "Com amor, para quem é puro amor" },
      { id: "namorados", nome: "Dia dos Namorados", frase: "Para quem faz o coração bater mais forte" },
      { id: "junina", nome: "Festa Junina", frase: "Arraiá bom é arraiá animado" },
      { id: "pais", nome: "Dia dos Pais", frase: "Para o nosso maior herói" },
      { id: "criancas", nome: "Dia das Crianças", frase: "Embarque nessa brincadeira" },
      { id: "halloween", nome: "Halloween", frase: "Gostosuras ou travessuras?" },
      { id: "blackfriday", nome: "Black Friday", frase: "Escolha os seus favoritos" },
      { id: "religioso", nome: "Religioso", frase: "Fé, esperança e amor" }
    ] },
    { nome: "Estações do ano", temas: [
      { id: "primavera", nome: "Primavera", frase: "A estação mais florida do ano" },
      { id: "verao", nome: "Verão", frase: "Sol, mar e boas energias" },
      { id: "outono", nome: "Outono", frase: "Tons quentes e aconchegantes" },
      { id: "inverno", nome: "Inverno", frase: "O encanto dos dias frios" }
    ] },
    { nome: "Clássico", temas: [
      { id: "padrao", nome: "Padrão", frase: "Escolha, amplie e encante-se" }
    ] }
  ];
  const TEMAS = GRUPOS.flatMap(function (grupo) { return grupo.temas; });

  const CHAVE = "catalogo-tema";
  const raiz = document.documentElement;

  function achar(id) {
    return TEMAS.find(function (t) { return t.id === id; });
  }

  // O localStorage pode estar bloqueado: nesse caso o tema só não é lembrado.
  function lerSalvo() {
    try { return localStorage.getItem(CHAVE); } catch (e) { return null; }
  }
  function salvar(id) {
    try { localStorage.setItem(CHAVE, id); } catch (e) { /* segue sem salvar */ }
  }

  let atual = achar(lerSalvo()) || achar(TEMA_INICIAL);
  raiz.dataset.tema = atual.id; // cores certas antes do primeiro desenho

  // ---------- Decoração ----------
  function decorar() {
    const id = atual.id;
    raiz.dataset.tema = id;
    ["icone", "centro", "guirlanda"].forEach(function (nome) {
      raiz.style.setProperty("--" + nome, Arte.url(id, nome));
    });
    document.querySelectorAll("[data-arte]").forEach(function (el) {
      el.innerHTML = Arte.peca(id, el.dataset.arte);
    });
    document.querySelectorAll(".particulas").forEach(soltarParticulas);
    document.getElementById("frase").textContent = atual.frase;
    document.getElementById("nome-tema").textContent = atual.nome;
    document.querySelectorAll(".cartao-tema").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.tema === id));
    });
  }

  function soltarParticulas(camada) {
    const imagens = Arte.particulas(atual.id);
    const sorteio = function (min, max) { return min + Math.random() * (max - min); };
    camada.dataset.modo = Arte.modo(atual.id);
    camada.innerHTML = "";
    if (imagens.length === 0) return;
    const total = window.innerWidth < 700 ? 14 : 26;
    for (let i = 0; i < total; i++) {
      const p = document.createElement("i");
      const duracao = sorteio(9, 20);
      p.style.cssText = "left:" + sorteio(0, 100) + "%;--y:" + sorteio(0, 90) + "vh;--t:" + sorteio(10, 30) +
        "px;--d:" + duracao + "s;--a:" + -sorteio(0, duracao) + "s;--vento:" + sorteio(-90, 90) + "px;--giro:" + sorteio(-360, 360) + "deg";
      p.style.backgroundImage = imagens[i % imagens.length];
      camada.appendChild(p);
    }
  }

  function escolher(tema) {
    atual = tema;
    salvar(tema.id);
    const semAnimacao = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (document.startViewTransition && !semAnimacao) document.startViewTransition(decorar);
    else decorar();
  }

  // ---------- Painel de escolha ----------
  function montarPainel(painel) {
    const lista = document.getElementById("lista-temas");
    GRUPOS.forEach(function (grupo) {
      const titulo = document.createElement("h3");
      titulo.textContent = grupo.nome;
      const cartoes = document.createElement("div");
      cartoes.className = "cartoes-tema";
      grupo.temas.forEach(function (t) {
        // data-tema no próprio cartão: ele herda as cores e a fonte do tema.
        const b = document.createElement("button");
        b.type = "button";
        b.className = "cartao-tema";
        b.dataset.tema = t.id;
        b.innerHTML = Arte.peca(t.id, "icone") + "<span></span>";
        b.querySelector("span").textContent = t.nome;
        b.addEventListener("click", function () { painel.close(); escolher(t); });
        cartoes.appendChild(b);
      });
      lista.append(titulo, cartoes);
    });
    document.getElementById("abrir-temas").addEventListener("click", function () { painel.showModal(); });
    document.getElementById("fechar-temas").addEventListener("click", function () { painel.close(); });
    painel.addEventListener("click", function (e) { if (e.target === painel) painel.close(); });
  }

  document.addEventListener("DOMContentLoaded", function () {
    montarPainel(document.getElementById("painel-temas"));
    decorar();
  });
})();
