/* Contato para escolas e empresas: os botões com data-contato abrem o WhatsApp. */
window.MT_CONTATO = {
  whatsapp: '5512991656656',
  email: ''
};
(function () {
  'use strict';
  function link(assunto) {
    var C = window.MT_CONTATO || {}, msg = 'Olá! Vi o Laboratório de treinamento online e quero saber mais sobre ' + (assunto || 'como usar na minha escola ou empresa') + '.';
    var w = String(C.whatsapp || '').replace(/\D/g, '');
    if (w.length >= 10) { if (w.length <= 11) w = '55' + w; return 'https://wa.me/' + w + '?text=' + encodeURIComponent(msg); }
    if (C.email) return 'mailto:' + C.email + '?subject=' + encodeURIComponent('Laboratório de treinamento') + '&body=' + encodeURIComponent(msg);
    return '#';
  }
  document.addEventListener('DOMContentLoaded', function () {
    Array.prototype.forEach.call(document.querySelectorAll('[data-contato]'), function (a) {
      a.href = link(a.getAttribute('data-contato')); a.target = '_blank'; a.rel = 'noopener noreferrer';
    });
  });
})();
