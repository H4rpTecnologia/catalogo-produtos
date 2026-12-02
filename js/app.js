(async function () {
  "use strict";

  const POR_PAGINA = 10;
  const MAX_PAGINAS = 100;
  const MAX_IMAGENS = POR_PAGINA * MAX_PAGINAS; // 1000

  // ---------- Dados ----------
  // window.IMAGENS vem de js/imagens.js (gerado por gerar-lista.ps1).
  // Cada item pode ser uma string (caminho) ou { src, titulo, descricao, valor }.
  // O que foi salvo neste navegador pelo Admin tem preferência.
  const salvos = await Armazem.lerLista().catch(function () { return undefined; });
  let imagens = (salvos || window.IMAGENS || []).map(function (it, i) {
    if (typeof it === "string") it = { src: it };
    return {
      src: it.arquivo ? URL.createObjectURL(it.arquivo) : it.src,
      titulo: it.titulo || nomeDoArquivo(it.nome || it.src) || "Imagem " + (i + 1),
      descricao: it.descricao,
      valor: it.valor,
      temInfo: Boolean(it.titulo || it.descricao || it.valor != null)
    };
  });

  // Sem imagens cadastradas: usa imagens de exemplo para demonstração.
  if (imagens.length === 0) {
    for (let i = 1; i <= 120; i++) {
      imagens.push({ src: "https://picsum.photos/seed/catalogo" + i + "/900/1200", titulo: "Produto " + i });
    }
  }

  if (imagens.length > MAX_IMAGENS) {
    console.warn("Catálogo limitado a " + MAX_IMAGENS + " imagens; " + (imagens.length - MAX_IMAGENS) + " ignoradas.");
    imagens = imagens.slice(0, MAX_IMAGENS);
  }

  const totalPaginas = Math.max(1, Math.ceil(imagens.length / POR_PAGINA));

  // ---------- Elementos ----------
  const grade = document.getElementById("grade");
  const paginacao = document.getElementById("paginacao");
  const infoTotal = document.getElementById("info-total");
  const vis = document.getElementById("visualizador");
  const trilho = document.getElementById("vis-trilho");
  const contador = document.getElementById("vis-contador");
  const legenda = document.getElementById("vis-legenda");
  const btnFechar = document.getElementById("vis-fechar");
  const btnAnterior = document.getElementById("vis-anterior");
  const btnProxima = document.getElementById("vis-proxima");

  let paginaAtual = lerPaginaDaUrl();
  let indiceAtual = 0;

  // ---------- Grade e paginação ----------
  function renderizarPagina(pagina) {
    paginaAtual = Math.min(Math.max(1, pagina), totalPaginas);
    const inicio = (paginaAtual - 1) * POR_PAGINA;
    const itens = imagens.slice(inicio, inicio + POR_PAGINA);

    grade.innerHTML = "";
    grade.style.setProperty("--n", itens.length); // usado pelos temas em círculo
    if (itens.length === 0) {
      grade.innerHTML = '<p class="vazio">Nenhuma imagem no catálogo.</p>';
    }
    itens.forEach(function (img, i) {
      const indice = inicio + i;
      const botao = document.createElement("button");
      botao.className = "item";
      botao.type = "button";
      botao.title = img.titulo;
      botao.style.setProperty("--i", i);
      botao.innerHTML = '<img loading="lazy" alt=""><span></span>';
      botao.querySelector("img").src = img.src;
      botao.querySelector("img").alt = img.titulo;
      botao.querySelector("span").textContent = img.titulo;
      botao.addEventListener("click", function () { abrir(indice); });
      grade.appendChild(botao);
    });

    infoTotal.textContent = imagens.length + " imagens · página " + paginaAtual + " de " + totalPaginas;
    renderizarPaginacao();
    history.replaceState(null, "", "#pagina=" + paginaAtual);
  }

  function renderizarPaginacao() {
    paginacao.innerHTML = "";
    const add = function (rotulo, pagina, opcoes) {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = rotulo;
      if (opcoes && opcoes.ativo) b.className = "ativo";
      if (opcoes && opcoes.desabilitado) b.disabled = true;
      b.addEventListener("click", function () {
        renderizarPagina(pagina);
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
      paginacao.appendChild(b);
    };
    const reticencias = function () {
      const s = document.createElement("span");
      s.className = "reticencias";
      s.textContent = "…";
      paginacao.appendChild(s);
    };

    add("‹", paginaAtual - 1, { desabilitado: paginaAtual === 1 });

    // Mostra 1, última, e um intervalo em volta da página atual.
    const paginas = new Set([1, totalPaginas]);
    for (let p = paginaAtual - 2; p <= paginaAtual + 2; p++) {
      if (p >= 1 && p <= totalPaginas) paginas.add(p);
    }
    let anterior = 0;
    Array.from(paginas).sort(function (a, b) { return a - b; }).forEach(function (p) {
      if (p - anterior > 1) reticencias();
      add(String(p), p, { ativo: p === paginaAtual });
      anterior = p;
    });

    add("›", paginaAtual + 1, { desabilitado: paginaAtual === totalPaginas });
  }

  // ---------- Visualizador em tela cheia ----------
  // Os slides são criados sob demanda (só a imagem atual e as vizinhas
  // ficam no DOM), para funcionar bem mesmo com 1000 imagens.
  const VIZINHOS = 2;
  let travado = false;

  function abrir(indice) {
    vis.hidden = false;
    document.body.style.overflow = "hidden";
    irPara(indice, false);
    const el = document.documentElement;
    if (el.requestFullscreen && !document.fullscreenElement) {
      el.requestFullscreen().catch(function () { /* navegador recusou: segue em tela cheia da janela */ });
    }
  }

  function fechar() {
    vis.hidden = true;
    document.body.style.overflow = "";
    if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen();
    // Volta a grade para a página da última imagem vista.
    const pagina = Math.floor(indiceAtual / POR_PAGINA) + 1;
    if (pagina !== paginaAtual) renderizarPagina(pagina);
  }

  function irPara(indice, animar) {
    if (indice < 0 || indice >= imagens.length) return;
    indiceAtual = indice;

    const inicio = Math.max(0, indice - VIZINHOS);
    const fim = Math.min(imagens.length - 1, indice + VIZINHOS);

    // Remove slides fora da janela.
    Array.from(trilho.children).forEach(function (s) {
      const i = Number(s.dataset.indice);
      if (i < inicio || i > fim) s.remove();
    });
    // Cria os que faltam, mantendo a ordem.
    for (let i = inicio; i <= fim; i++) {
      if (trilho.querySelector('[data-indice="' + i + '"]')) continue;
      const slide = document.createElement("div");
      slide.className = "vis-slide";
      slide.dataset.indice = i;
      const img = document.createElement("img");
      img.src = imagens[i].src;
      img.alt = imagens[i].titulo;
      img.draggable = false;
      slide.appendChild(img);
      if (imagens[i].temInfo) {
        slide.classList.add("com-info");
        slide.appendChild(criarInfo(imagens[i]));
      }
      const depois = Array.from(trilho.children).find(function (s) { return Number(s.dataset.indice) > i; });
      trilho.insertBefore(slide, depois || null);
    }

    vis.classList.toggle("com-info", imagens[indice].temInfo === true);

    // Posiciona o trilho no slide atual.
    const posicao = indice - inicio;
    trilho.style.transition = animar ? "" : "none";
    trilho.style.transform = "translateY(" + (-posicao * 100) + "vh)";
    if (!animar) { void trilho.offsetHeight; trilho.style.transition = ""; }

    contador.textContent = (indice + 1) + " / " + imagens.length;
    legenda.textContent = imagens[indice].titulo + " · página " + (Math.floor(indice / POR_PAGINA) + 1);
    btnAnterior.disabled = indice === 0;
    btnProxima.disabled = indice === imagens.length - 1;
  }

  // Título, descrição e valor ao lado da imagem.
  function criarInfo(produto) {
    const info = document.createElement("div");
    info.className = "vis-info";
    const incluir = function (tag, classe, texto) {
      const el = document.createElement(tag);
      el.className = classe;
      el.textContent = texto;
      info.appendChild(el);
    };
    incluir("h2", "vis-titulo", produto.titulo);
    if (produto.descricao) incluir("p", "vis-descricao", produto.descricao);
    if (produto.valor != null) {
      incluir("p", "vis-valor", Number(produto.valor).toLocaleString("pt-BR", { style: "currency", currency: "BRL" }));
    }
    return info;
  }

  // Descrição longa: rola o texto antes de passar de imagem.
  function infoRolavel(alvo, direcao) {
    const info = alvo.closest(".vis-info");
    if (!info) return false;
    return direcao > 0 ? info.scrollTop + info.clientHeight < info.scrollHeight - 1 : info.scrollTop > 0;
  }

  function passo(direcao) {
    if (travado) return;
    const destino = indiceAtual + direcao;
    if (destino < 0 || destino >= imagens.length) return;
    travado = true;
    animarPara(destino);
    setTimeout(function () { travado = false; }, 450);
  }

  // A janela de slides muda antes da animação; para a transição ficar suave,
  // primeiro posiciona sem animar no slide atual da nova janela e depois anima.
  function animarPara(destino) {
    const origem = indiceAtual;
    const inicioNovo = Math.max(0, destino - VIZINHOS);
    irPara(destino, false);
    trilho.style.transition = "none";
    trilho.style.transform = "translateY(" + (-(origem - inicioNovo) * 100) + "vh)";
    void trilho.offsetHeight;
    trilho.style.transition = "";
    trilho.style.transform = "translateY(" + (-(destino - inicioNovo) * 100) + "vh)";
  }

  // Rodinha do mouse: cada "giro" avança uma imagem.
  let acumulado = 0;
  vis.addEventListener("wheel", function (e) {
    if (infoRolavel(e.target, e.deltaY)) return;
    e.preventDefault();
    acumulado += e.deltaY;
    if (Math.abs(acumulado) >= 40) {
      passo(acumulado > 0 ? 1 : -1);
      acumulado = 0;
    }
  }, { passive: false });

  // Teclado.
  document.addEventListener("keydown", function (e) {
    if (vis.hidden) return;
    if (["ArrowDown", "ArrowRight", "PageDown", " "].includes(e.key)) { e.preventDefault(); passo(1); }
    else if (["ArrowUp", "ArrowLeft", "PageUp"].includes(e.key)) { e.preventDefault(); passo(-1); }
    else if (e.key === "Home") irPara(0, false);
    else if (e.key === "End") irPara(imagens.length - 1, false);
    else if (e.key === "Escape") fechar();
  });

  // Toque (celular/tablet): deslizar para cima/baixo.
  let toqueY = null;
  vis.addEventListener("touchstart", function (e) {
    const rola = infoRolavel(e.target, 1) || infoRolavel(e.target, -1);
    toqueY = rola ? null : e.touches[0].clientY;
  }, { passive: true });
  vis.addEventListener("touchend", function (e) {
    if (toqueY === null) return;
    const dy = toqueY - e.changedTouches[0].clientY;
    if (Math.abs(dy) > 50) passo(dy > 0 ? 1 : -1);
    toqueY = null;
  });

  btnFechar.addEventListener("click", fechar);
  btnAnterior.addEventListener("click", function () { passo(-1); });
  btnProxima.addEventListener("click", function () { passo(1); });

  // Se o usuário sair do fullscreen do navegador (Esc), fecha o visualizador também.
  document.addEventListener("fullscreenchange", function () {
    if (!document.fullscreenElement && !vis.hidden) fechar();
  });

  // ---------- Utilitários ----------
  function nomeDoArquivo(caminho) {
    if (!caminho) return "";
    const nome = decodeURIComponent(caminho.split("/").pop().split("?")[0]);
    return nome.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ");
  }

  function lerPaginaDaUrl() {
    const m = location.hash.match(/pagina=(\d+)/);
    return m ? Number(m[1]) : 1;
  }

  renderizarPagina(paginaAtual);
})();
