/* Laboratório de treinamento online: botão Compartilhar (menu do celular ou WhatsApp). */
(function () {
  'use strict';
  var RAIZ = new URL('./', document.currentScript.src).href.replace(/js\/$/, '');
  var TEXTO = 'Laboratório de treinamento online gratuito: robô industrial, CLP e motor trifásico, direto no navegador. Teste você também:';
  window.MTShare = function (texto) {
    var t = texto || TEXTO;
    if (navigator.share) { navigator.share({ title: 'Laboratório de treinamento online', text: t, url: RAIZ }).catch(function () {}); return; }
    var a = document.createElement('a'); a.href = 'https://wa.me/?text=' + encodeURIComponent(t + ' ' + RAIZ); a.target = '_blank'; a.rel = 'noopener noreferrer';
    document.body.appendChild(a); a.click(); a.remove();
  };
  document.addEventListener('DOMContentLoaded', function () {
    Array.prototype.forEach.call(document.querySelectorAll('[data-share]'), function (b) { b.addEventListener('click', function () { window.MTShare(); }); });
  });
})();
