// Dados guardados no navegador: o catálogo salvo (quando o navegador não deixa
// gravar na pasta do projeto) e a permissão da pasta (quando deixa).
(function () {
  "use strict";

  function comBanco(modo, fn) {
    return new Promise(function (ok, falha) {
      const abrir = indexedDB.open("catalogo-admin", 1);
      abrir.onupgradeneeded = function () { abrir.result.createObjectStore("pasta"); };
      abrir.onerror = function () { falha(abrir.error); };
      abrir.onsuccess = function () {
        const banco = abrir.result;
        const transacao = banco.transaction("pasta", modo);
        const pedido = fn(transacao.objectStore("pasta"));
        // Só confirma quando a transação termina: aí os dados estão mesmo gravados.
        transacao.oncomplete = function () { banco.close(); ok(pedido.result); };
        transacao.onabort = function () { banco.close(); falha(transacao.error || pedido.error); };
      };
    });
  }
  const ler = function (chave) { return comBanco("readonly", function (b) { return b.get(chave); }); };
  const gravar = function (chave, valor) { return comBanco("readwrite", function (b) { return b.put(valor, chave); }); };

  window.Armazem = {
    lerPasta: function () { return ler("raiz"); },
    gravarPasta: function (pasta) { return gravar("raiz", pasta); },
    // Lista de { src, arquivo, nome, titulo, descricao, valor }, ou undefined se nada foi salvo.
    lerLista: function () { return ler("lista"); },
    gravarLista: function (lista) { return gravar("lista", lista); },
    apagarLista: function () { return comBanco("readwrite", function (b) { return b.delete("lista"); }); }
  };
})();
