(async function () {
  "use strict";

  const POR_PAGINA = 10;
  const MAX_IMAGENS = 1000;
  const EXTENSOES = /\.(jpe?g|png|webp|gif|avif)$/i;
  const MARCA = "// Gerado pelo Admin";

  const $ = function (id) { return document.getElementById(id); };
  const situacao = $("situacao");

  // ---------- Estado ----------
  // arquivo: imagem que ainda não está na pasta. valor: texto como digitado.
  let proximoId = 1;
  const salvos = await Armazem.lerLista().catch(function () { return undefined; });
  let produtos = (salvos || window.IMAGENS || []).map(function (it) {
    if (typeof it === "string") it = { src: it };
    return criarProduto({
      src: it.src || null,
      arquivo: it.arquivo || null,
      salvo: true,
      url: it.arquivo ? URL.createObjectURL(it.arquivo) : it.src,
      nome: it.nome || nomeDoCaminho(it.src),
      info: Boolean(it.titulo || it.descricao || it.valor != null),
      titulo: it.titulo || "",
      descricao: it.descricao || "",
      valor: it.valor == null ? "" : formatarValor(it.valor)
    });
  });
  let listaConhecida = JSON.stringify(window.IMAGENS || []); // para notar mudança feita fora desta página
  let alterado = false;
  let removido = null;
  let mostrarErros = false;

  function criarProduto(dados) {
    return Object.assign({ id: proximoId++, src: null, arquivo: null, salvo: false, info: false, titulo: "", descricao: "", valor: "" }, dados);
  }
  function nomeDoCaminho(caminho) {
    const nome = caminho.split("/").pop();
    try { return decodeURIComponent(nome); } catch (e) { return nome; }
  }
  function achar(id) {
    return produtos.find(function (p) { return p.id === Number(id); });
  }
  function marcarAlterado() {
    alterado = true;
    $("ver-catalogo").hidden = true;
    atualizarSituacao();
  }
  function avisar(texto, erro) {
    situacao.textContent = texto;
    situacao.classList.toggle("erro", Boolean(erro));
  }
  function atualizarSituacao() {
    const comInfo = produtos.filter(function (p) { return p.info; }).length;
    avisar(produtos.length + (produtos.length === 1 ? " produto" : " produtos") + ", " + comInfo + " com informações" +
      (alterado ? ". Há alterações não salvas." : "."));
  }

  // ---------- Valor ----------
  // Devolve número, null (vazio) ou NaN (inválido).
  function lerValor(texto) {
    let t = texto.replace(/R\$/i, "").replace(/\s/g, "");
    if (t === "") return null;
    if (/^\d{1,3}(\.\d{3})+(,\d{1,2})?$/.test(t)) t = t.replace(/\./g, ""); // 1.234 ou 1.234,50
    t = t.replace(",", ".");
    return /^\d+(\.\d{1,2})?$/.test(t) ? Number(t) : NaN;
  }
  function formatarValor(numero) {
    return Number(numero).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  // ---------- Importação ----------
  // Sugere título a partir do nome do arquivo, ignorando nomes de câmera.
  function sugerirTitulo(nome) {
    const base = nome.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ").trim();
    const deCamera = /^(img|dsc|dcim|pxl|image|imagem|foto|photo|whatsapp|screenshot|captura)\b/i.test(base);
    return !deCamera && /[a-zà-ú]{3}/i.test(base) ? base.charAt(0).toUpperCase() + base.slice(1) : "";
  }

  function importar(arquivos) {
    const todos = Array.from(arquivos);
    const validos = todos.filter(function (a) { return EXTENSOES.test(a.name); });
    const cabem = validos.slice(0, Math.max(0, MAX_IMAGENS - produtos.length));
    cabem.sort(function (a, b) { return compararNomes(a.name, b.name); });
    const info = $("modo-novas").value === "info";
    cabem.forEach(function (a) {
      const p = criarProduto({ arquivo: a, url: URL.createObjectURL(a), nome: a.name });
      definirInfo(p, info);
      produtos.push(p);
    });
    if (cabem.length) marcarAlterado();
    desenhar();
    const fora = [];
    if (todos.length > validos.length) fora.push((todos.length - validos.length) + " em formato não aceito");
    if (validos.length > cabem.length) fora.push((validos.length - cabem.length) + " acima do limite de " + MAX_IMAGENS);
    if (fora.length) avisar(cabem.length + " imagens adicionadas. Ficaram de fora: " + fora.join(" e ") + ".", true);
  }

  function definirInfo(p, info) {
    p.info = info;
    if (info && !p.titulo) p.titulo = sugerirTitulo(p.nome);
  }
  function compararNomes(a, b) {
    return a.localeCompare(b, "pt-BR", { numeric: true, sensitivity: "base" });
  }

  $("arquivos").addEventListener("change", function () {
    importar(this.files);
    this.value = ""; // permite escolher os mesmos arquivos de novo
  });
  const soltar = $("soltar");
  // Soltar um arquivo fora da área não pode tirar a pessoa da página.
  ["dragover", "drop"].forEach(function (tipo) {
    window.addEventListener(tipo, function (e) { if (temArquivos(e)) e.preventDefault(); });
  });
  soltar.addEventListener("dragover", function () { soltar.classList.add("sobre"); });
  soltar.addEventListener("dragleave", function () { soltar.classList.remove("sobre"); });
  soltar.addEventListener("drop", function (e) {
    soltar.classList.remove("sobre");
    if (temArquivos(e)) importar(e.dataTransfer.files);
  });
  function temArquivos(e) {
    return e.dataTransfer && Array.from(e.dataTransfer.types).includes("Files");
  }

  // ---------- Desenho ----------
  function elemento(tag, classe, texto) {
    const el = document.createElement(tag);
    if (classe) el.className = classe;
    if (texto !== undefined) el.textContent = texto;
    return el;
  }
  function botao(texto, rotulo, acao) {
    const b = elemento("button", "", texto);
    b.type = "button";
    b.dataset.acao = acao;
    b.title = rotulo;
    b.setAttribute("aria-label", rotulo);
    return b;
  }
  function miniatura(p) {
    const img = document.createElement("img");
    img.loading = "lazy";
    img.alt = p.titulo || p.nome;
    img.src = p.url;
    img.draggable = false;
    return img;
  }
  function desenhar() {
    if ($("painel-ordem").hidden) desenharInfo(); else desenharOrdem();
  }
  function vazio(caixa) {
    caixa.replaceChildren(elemento("p", "sem-produtos", "Nenhuma imagem ainda. Importe acima para começar."));
  }

  function desenharOrdem() {
    const grade = $("grade-ordem");
    if (!produtos.length) return vazio(grade);
    const partes = [];
    produtos.forEach(function (p, i) {
      if (i % POR_PAGINA === 0) partes.push(elemento("h3", "divisor", "Página " + (i / POR_PAGINA + 1)));
      const cartao = elemento("div", "cartao-ordem");
      cartao.draggable = true;
      cartao.dataset.id = p.id;
      const posicao = elemento("input");
      posicao.type = "number";
      posicao.min = 1;
      posicao.max = produtos.length;
      posicao.value = i + 1;
      posicao.setAttribute("aria-label", "Posição de " + p.nome);
      const acoes = elemento("div", "acoes");
      const antes = botao("◀", "Mover para trás", "antes");
      const depois = botao("▶", "Mover para frente", "depois");
      antes.disabled = i === 0;
      depois.disabled = i === produtos.length - 1;
      acoes.append(antes, posicao, depois);
      const excluir = botao("✕", "Remover " + p.nome, "remover");
      excluir.classList.add("remover");
      cartao.append(miniatura(p), elemento("span", "nome", p.info && p.titulo ? p.titulo : p.nome), acoes, excluir);
      if (!p.salvo) cartao.append(elemento("span", "nova", "nova"));
      partes.push(cartao);
    });
    grade.replaceChildren.apply(grade, partes);
  }

  function desenharInfo() {
    const lista = $("lista-info");
    if (!produtos.length) return vazio(lista);
    lista.replaceChildren.apply(lista, produtos.map(function (p, i) {
      const linha = elemento("div", "linha-info");
      linha.dataset.id = p.id;

      const chave = elemento("label", "chave");
      const caixa = elemento("input");
      caixa.type = "checkbox";
      caixa.checked = p.info;
      caixa.dataset.campo = "info";
      chave.append(caixa, "Com informações");

      const campos = elemento("div", "campos");
      if (p.info) {
        campos.append(
          campo(p, "titulo", "Título", "input"),
          campo(p, "valor", "Valor (opcional)", "input"),
          campo(p, "descricao", "Descrição", "textarea")
        );
      } else {
        campos.append(elemento("p", "so-imagem", "Somente imagem: " + p.nome));
      }
      linha.append(elemento("span", "numero", String(i + 1)), miniatura(p), chave, campos);
      return linha;
    }));
  }

  function campo(p, nome, rotulo, tipo) {
    const caixa = elemento("label", "campo campo-" + nome, rotulo);
    const entrada = document.createElement(tipo);
    entrada.value = p[nome];
    entrada.dataset.campo = nome;
    entrada.autocomplete = "off";
    if (nome === "valor") { entrada.inputMode = "decimal"; entrada.placeholder = "0,00"; }
    if (tipo === "textarea") entrada.rows = 2;
    caixa.append(entrada, elemento("small", "erro-campo"));
    conferirCampo(p, nome, entrada);
    return caixa;
  }

  function erroDe(p, nome) {
    if (!p.info) return "";
    if (nome === "titulo" && !p.titulo.trim()) return "Preencha o título";
    if (nome === "descricao" && !p.descricao.trim()) return "Preencha a descrição";
    if (nome === "valor" && Number.isNaN(lerValor(p.valor))) return "Use só números, como 49,90";
    return "";
  }
  // Campo vazio só é apontado depois de tentar salvar; valor inválido, na hora.
  function conferirCampo(p, nome, entrada) {
    const erro = mostrarErros || nome === "valor" ? erroDe(p, nome) : "";
    entrada.setAttribute("aria-invalid", String(Boolean(erro)));
    entrada.nextSibling.textContent = erro;
  }

  // ---------- Ordem ----------
  function mover(de, para) {
    para = Math.min(Math.max(0, para), produtos.length - 1);
    if (de === para) return;
    produtos.splice(para, 0, produtos.splice(de, 1)[0]);
    marcarAlterado();
  }

  const gradeOrdem = $("grade-ordem");
  gradeOrdem.addEventListener("click", function (e) {
    const b = e.target.closest("button[data-acao]");
    if (!b) return;
    const id = Number(b.closest(".cartao-ordem").dataset.id);
    const i = produtos.findIndex(function (p) { return p.id === id; });
    if (b.dataset.acao === "remover") {
      removido = { produto: produtos.splice(i, 1)[0], posicao: i };
      marcarAlterado();
      avisar("Imagem removida da lista.");
      $("desfazer").hidden = false;
      desenharOrdem();
      return;
    }
    mover(i, b.dataset.acao === "antes" ? i - 1 : i + 1);
    desenharOrdem();
    const cartao = gradeOrdem.querySelector('[data-id="' + id + '"]');
    const mesmo = cartao.querySelector('[data-acao="' + b.dataset.acao + '"]');
    (mesmo.disabled ? cartao.querySelector("input") : mesmo).focus();
  });
  gradeOrdem.addEventListener("change", function (e) {
    const id = Number(e.target.closest(".cartao-ordem").dataset.id);
    const i = produtos.findIndex(function (p) { return p.id === id; });
    const pedida = Math.round(Number(e.target.value));
    if (pedida >= 1) mover(i, pedida - 1);
    desenharOrdem();
    gradeOrdem.querySelector('[data-id="' + id + '"] input').focus();
  });

  // Arrastar e soltar.
  let arrastado = null;
  function limparAlvo() {
    gradeOrdem.querySelectorAll(".alvo-antes, .alvo-depois").forEach(function (c) { c.classList.remove("alvo-antes", "alvo-depois"); });
  }
  function ladoDoAlvo(e, alvo) {
    const r = alvo.getBoundingClientRect();
    return e.clientX < r.left + r.width / 2 ? "antes" : "depois";
  }
  gradeOrdem.addEventListener("dragstart", function (e) {
    const cartao = e.target.closest(".cartao-ordem");
    if (!cartao) return;
    arrastado = Number(cartao.dataset.id);
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", cartao.dataset.id);
    cartao.classList.add("arrastando");
  });
  gradeOrdem.addEventListener("dragover", function (e) {
    const alvo = e.target.closest(".cartao-ordem");
    if (arrastado === null || !alvo) return;
    e.preventDefault();
    limparAlvo();
    alvo.classList.add("alvo-" + ladoDoAlvo(e, alvo));
  });
  gradeOrdem.addEventListener("drop", function (e) {
    const alvo = e.target.closest(".cartao-ordem");
    if (arrastado === null || !alvo) return;
    e.preventDefault();
    const de = produtos.findIndex(function (p) { return p.id === arrastado; });
    let para = produtos.findIndex(function (p) { return p.id === Number(alvo.dataset.id); });
    if (ladoDoAlvo(e, alvo) === "depois") para++;
    if (de < para) para--; // ao sair da posição antiga, os seguintes andam um
    mover(de, para);
    desenharOrdem();
  });
  gradeOrdem.addEventListener("dragend", function (e) {
    arrastado = null;
    limparAlvo();
    e.target.classList.remove("arrastando");
  });

  $("ordenar-nome").addEventListener("click", function () {
    reordenar(function (a, b) { return compararNomes(a.nome, b.nome); });
  });
  // Só as imagens novas têm data; as já salvas mantêm a ordem, na frente.
  $("ordenar-data").addEventListener("click", function () {
    reordenar(function (a, b) { return (a.arquivo ? a.arquivo.lastModified : 0) - (b.arquivo ? b.arquivo.lastModified : 0); });
  });
  $("inverter").addEventListener("click", function () {
    produtos.reverse();
    marcarAlterado();
    desenharOrdem();
  });
  function reordenar(comparar) {
    produtos.sort(comparar);
    marcarAlterado();
    desenharOrdem();
  }
  $("desfazer").addEventListener("click", function () {
    produtos.splice(removido.posicao, 0, removido.produto);
    this.hidden = true;
    marcarAlterado();
    desenhar();
  });

  // ---------- Informações ----------
  const listaInfo = $("lista-info");
  function produtoDe(el) {
    return achar(el.closest(".linha-info").dataset.id);
  }
  listaInfo.addEventListener("input", function (e) {
    const nome = e.target.dataset.campo;
    const p = produtoDe(e.target);
    if (nome === "info") {
      definirInfo(p, e.target.checked);
      marcarAlterado();
      desenharInfo();
      const linha = listaInfo.querySelector('[data-id="' + p.id + '"]');
      (linha.querySelector('[data-campo="titulo"]') || linha.querySelector("input")).focus();
      return;
    }
    p[nome] = e.target.value;
    marcarAlterado();
    if (nome !== "valor") conferirCampo(p, nome, e.target); // o valor é conferido ao sair do campo
  });
  listaInfo.addEventListener("focusout", function (e) {
    if (e.target.dataset.campo !== "valor") return;
    const p = produtoDe(e.target);
    const numero = lerValor(p.valor);
    if (numero !== null && !Number.isNaN(numero)) e.target.value = p.valor = formatarValor(numero);
    conferirCampo(p, "valor", e.target);
  });
  listaInfo.addEventListener("keydown", function (e) {
    const nome = e.target.dataset.campo;
    if (e.key !== "Enter" || e.isComposing || (nome !== "titulo" && nome !== "valor")) return;
    e.preventDefault();
    const campos = Array.from(listaInfo.querySelectorAll('[data-campo="' + nome + '"]'));
    const proximo = campos[campos.indexOf(e.target) + 1];
    if (proximo) { proximo.focus(); proximo.select(); }
  });

  // Colar do Excel: preenche as colunas a partir do campo atual, descendo pelos produtos.
  const COLUNAS = ["titulo", "descricao", "valor"];
  listaInfo.addEventListener("paste", function (e) {
    const nome = e.target.dataset.campo;
    const texto = e.clipboardData.getData("text/plain");
    const colunas = texto.includes("\t");
    const linhas = /\r?\n./.test(texto);
    if (!COLUNAS.includes(nome) || !(colunas || (linhas && nome !== "descricao"))) return;
    e.preventDefault();
    const inicio = produtos.indexOf(produtoDe(e.target));
    const tabela = lerTabela(texto);
    const cabem = tabela.slice(0, produtos.length - inicio);
    cabem.forEach(function (celulas, i) {
      if (!celulas.some(function (c) { return c.trim(); })) return; // linha vazia: produto fica como está
      const p = produtos[inicio + i];
      p.info = true;
      celulas.forEach(function (celula, c) {
        const coluna = COLUNAS[COLUNAS.indexOf(nome) + c];
        if (!coluna) return;
        const numero = coluna === "valor" ? lerValor(celula) : NaN;
        p[coluna] = Number.isFinite(numero) && numero !== null ? formatarValor(numero) : celula.trim();
      });
    });
    marcarAlterado();
    desenharInfo();
    if (tabela.length > cabem.length) avisar("Foram coladas " + cabem.length + " linhas; " + (tabela.length - cabem.length) + " sobraram por falta de imagens.", true);
    else avisar(cabem.length + (cabem.length === 1 ? " linha colada." : " linhas coladas."));
  });

  // Texto copiado de planilha: colunas por tab; célula com quebra de linha vem entre aspas.
  function lerTabela(texto) {
    const linhas = [[""]];
    let aspas = false;
    const t = texto.replace(/\r\n?/g, "\n").replace(/\n+$/, "");
    for (let i = 0; i < t.length; i++) {
      const c = t[i];
      const linha = linhas[linhas.length - 1];
      const fim = linha.length - 1;
      if (aspas) {
        if (c !== '"') linha[fim] += c;
        else if (t[i + 1] === '"') { linha[fim] += '"'; i++; }
        else aspas = false;
      } else if (c === '"' && linha[fim] === "") aspas = true;
      else if (c === "\t") linha.push("");
      else if (c === "\n") linhas.push([""]);
      else linha[fim] += c;
    }
    return linhas;
  }

  function todos(info) {
    produtos.forEach(function (p) { definirInfo(p, info); });
    marcarAlterado();
    desenharInfo();
  }
  $("todos-info").addEventListener("click", function () { todos(true); });
  $("todos-imagem").addEventListener("click", function () { todos(false); });

  // ---------- Abas ----------
  function abrirAba(nome) {
    ["ordem", "info"].forEach(function (n) {
      $("painel-" + n).hidden = n !== nome;
      $("aba-" + n).setAttribute("aria-selected", String(n === nome));
    });
    desenhar();
  }
  $("aba-ordem").addEventListener("click", function () { abrirAba("ordem"); });
  $("aba-info").addEventListener("click", function () { abrirAba("info"); });

  // ---------- Gravação na pasta do projeto ----------
  const gravaNaPasta = Boolean(window.showDirectoryPicker);
  let pasta = null;

  async function obterPasta() {
    if (!pasta) pasta = await Armazem.lerPasta().catch(function () { return null; });
    if (pasta) {
      const permissao = await pasta.requestPermission({ mode: "readwrite" });
      if (permissao === "granted" && await ehCatalogo(pasta)) return pasta;
      pasta = null;
    }
    const escolhida = await window.showDirectoryPicker({ id: "catalogo", mode: "readwrite" });
    if (!await ehCatalogo(escolhida)) throw new Error("Essa não é a pasta do catálogo. Escolha a pasta que contém o index.html.");
    pasta = escolhida;
    await Armazem.gravarPasta(pasta).catch(function () { /* pede de novo na próxima vez */ });
    return pasta;
  }
  async function ehCatalogo(p) {
    try {
      await p.getFileHandle("index.html");
      const js = await p.getDirectoryHandle("js");
      await js.getFileHandle("imagens.js");
      return true;
    } catch (e) { return false; }
  }

  async function lerListaDaPasta(js) {
    const texto = await (await (await js.getFileHandle("imagens.js")).getFile()).text();
    const alvo = {};
    new Function("window", texto)(alvo); // é o mesmo script que o catálogo carrega
    return JSON.stringify(alvo.IMAGENS || []);
  }

  // Nome sem caracteres proibidos; da 2ª tentativa em diante, com número.
  function variarNome(nome, n) {
    const limpo = nome.replace(/[\\/:*?"<>|%#]/g, "-");
    const ponto = limpo.lastIndexOf(".");
    return n === 1 ? limpo : limpo.slice(0, ponto) + "-" + n + limpo.slice(ponto);
  }
  async function nomeLivre(dir, nome) {
    for (let n = 1; ; n++) {
      const tentativa = variarNome(nome, n);
      try { await dir.getFileHandle(tentativa); } catch (e) {
        if (e.name === "NotFoundError") return tentativa;
        throw e;
      }
    }
  }
  async function gravar(dir, nome, conteudo) {
    const saida = await (await dir.getFileHandle(nome, { create: true })).createWritable();
    await saida.write(conteudo);
    await saida.close();
  }

  function paraSalvar(p) {
    if (!p.info) return { src: p.src };
    const item = { src: p.src, titulo: p.titulo.trim(), descricao: p.descricao.trim() };
    const valor = lerValor(p.valor);
    if (valor !== null) item.valor = valor;
    return item;
  }

  function validar() {
    mostrarErros = true;
    const pendentes = produtos.filter(function (p) {
      return ["titulo", "descricao", "valor"].some(function (n) { return erroDe(p, n); });
    });
    if (!pendentes.length) return true;
    abrirAba("info");
    listaInfo.querySelector('[aria-invalid="true"]').focus();
    avisar(pendentes.length + (pendentes.length === 1 ? " produto precisa" : " produtos precisam") + " de ajuste. Preencha ou marque como somente imagem.", true);
    return false;
  }

  function textoDaLista(lista) {
    return MARCA + " em " + new Date().toLocaleString("pt-BR") + "\nwindow.IMAGENS = " + JSON.stringify(lista, null, 2) + ";\n";
  }
  function aoSalvar() {
    alterado = false;
    mostrarErros = false;
    removido = null;
    $("desfazer").hidden = true;
    $("ver-catalogo").hidden = false;
    produtos.forEach(function (p) { p.salvo = true; });
  }

  async function salvar() {
    if (!validar()) return;
    travar(true);
    avisar("Salvando…");
    try {
      if (gravaNaPasta) await salvarNaPasta(); else await salvarNoNavegador();
    } catch (e) {
      if (e.name === "AbortError" && !pasta) avisar("Nada foi salvo: a escolha da pasta foi cancelada.", true);
      else avisar("Não foi possível salvar. " + e.message, true);
    }
    travar(false);
    desenhar();
  }

  async function salvarNaPasta() {
    const raiz = await obterPasta();
    const js = await raiz.getDirectoryHandle("js");
    if (await lerListaDaPasta(js) !== listaConhecida) {
      throw new Error("A lista da pasta mudou fora desta página. Recarregue o Admin antes de salvar, para não perder o que está lá.");
    }
    const imagens = await raiz.getDirectoryHandle("imagens", { create: true });
    const novas = produtos.filter(function (p) { return p.arquivo; });
    for (let i = 0; i < novas.length; i++) {
      avisar("Copiando imagem " + (i + 1) + " de " + novas.length + "…");
      const p = novas[i];
      const nome = await nomeLivre(imagens, p.nome);
      await gravar(imagens, nome, p.arquivo);
      p.src = "imagens/" + encodeURIComponent(nome);
      p.nome = nome;
      p.arquivo = null;
    }
    // A lista vai por último: se algo falhar antes, o catálogo atual continua inteiro.
    const lista = produtos.map(paraSalvar);
    await gravar(js, "imagens.js", textoDaLista(lista));
    listaConhecida = JSON.stringify(lista);
    await Armazem.apagarLista().catch(function () { /* nada guardado no navegador */ });
    aoSalvar();
    avisar("Catálogo salvo com " + produtos.length + (produtos.length === 1 ? " produto." : " produtos."));
  }

  // Sem acesso à pasta (Brave, Firefox, Safari): guarda imagens e textos no navegador.
  async function salvarNoNavegador() {
    const lista = produtos.map(function (p) {
      const item = Object.assign(paraSalvar(p), { nome: variarNome(p.nome, 1) });
      if (p.arquivo) item.arquivo = p.arquivo;
      return item;
    });
    await Armazem.gravarLista(lista);
    if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); // pede para não apagar sozinho
    aoSalvar();
    avisar("Salvo! " + produtos.length + (produtos.length === 1 ? " produto" : " produtos") + " no catálogo deste navegador.");
  }

  // Para publicar: .zip com as imagens e a lista, para extrair na pasta do projeto.
  async function baixarZip() {
    const usados = new Set(produtos.filter(function (p) { return p.src; }).map(function (p) { return nomeDoCaminho(p.src).toLowerCase(); }));
    const itens = [];
    for (const p of produtos.filter(function (p) { return p.arquivo; })) {
      if (!p.src) {
        let n = 1;
        while (usados.has(variarNome(p.nome, n).toLowerCase())) n++;
        p.nome = variarNome(p.nome, n);
        usados.add(p.nome.toLowerCase());
        p.src = "imagens/" + encodeURIComponent(p.nome);
      }
      avisar("Preparando imagem " + (itens.length + 1) + "…");
      itens.push({ nome: "imagens/" + p.nome, dados: new Uint8Array(await p.arquivo.arrayBuffer()) });
    }
    itens.push({ nome: "js/imagens.js", dados: new TextEncoder().encode(textoDaLista(produtos.map(paraSalvar))) });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(criarZip(itens));
    link.download = "catalogo.zip";
    link.click();
    setTimeout(function () { URL.revokeObjectURL(link.href); }, 60000);
    avisar("Baixado catalogo.zip para publicar: extraia na pasta do projeto e substitua o imagens.js.");
  }

  // ZIP sem compressão (as imagens já são comprimidas).
  const TABELA_CRC = Array.from({ length: 256 }, function (_, n) {
    for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1;
    return n >>> 0;
  });
  function crc32(dados) {
    let c = 0xffffffff;
    for (let i = 0; i < dados.length; i++) c = TABELA_CRC[(c ^ dados[i]) & 255] ^ (c >>> 8);
    return (c ^ 0xffffffff) >>> 0;
  }
  function criarZip(itens) {
    // campos: lista de [tamanho em bytes, valor]
    const bloco = function (campos) {
      const v = new DataView(new ArrayBuffer(campos.reduce(function (t, c) { return t + c[0]; }, 0)));
      let pos = 0;
      campos.forEach(function (c) {
        if (c[0] === 2) v.setUint16(pos, c[1], true); else v.setUint32(pos, c[1], true);
        pos += c[0];
      });
      return v.buffer;
    };
    const d = new Date();
    const hora = (d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1);
    const dia = ((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate();
    const corpo = [], indice = [];
    let posicao = 0, tamanhoIndice = 0;
    itens.forEach(function (item) {
      const nome = new TextEncoder().encode(item.nome);
      // versão, nomes em UTF-8, sem compressão, hora, dia, crc, tamanhos, tamanho do nome, extra
      const comum = [[2, 20], [2, 0x0800], [2, 0], [2, hora], [2, dia], [4, crc32(item.dados)], [4, item.dados.length], [4, item.dados.length], [2, nome.length], [2, 0]];
      const local = bloco([[4, 0x04034b50]].concat(comum));
      const central = bloco([[4, 0x02014b50], [2, 20]].concat(comum, [[2, 0], [2, 0], [2, 0], [4, 0], [4, posicao]]));
      corpo.push(local, nome, item.dados);
      indice.push(central, nome);
      posicao += local.byteLength + nome.length + item.dados.length;
      tamanhoIndice += central.byteLength + nome.length;
    });
    const fim = bloco([[4, 0x06054b50], [2, 0], [2, 0], [2, itens.length], [2, itens.length], [4, tamanhoIndice], [4, posicao], [2, 0]]);
    return new Blob(corpo.concat(indice, fim), { type: "application/zip" });
  }
  function travar(sim) {
    document.querySelector("main").inert = sim;
  }
  $("salvar").addEventListener("click", salvar);
  $("baixar").addEventListener("click", async function () {
    if (!validar()) return;
    travar(true);
    try { await baixarZip(); } catch (e) { avisar("Não foi possível gerar o arquivo. " + e.message, true); }
    travar(false);
  });

  window.addEventListener("beforeunload", function (e) {
    if (alterado) e.preventDefault();
  });

  if (!gravaNaPasta) {
    $("aviso-navegador").hidden = false;
    $("baixar").hidden = false;
  }
  desenhar();
  atualizarSituacao();
})();
