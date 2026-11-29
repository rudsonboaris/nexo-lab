/* Tempo de uso: conta só o tempo em que a pessoa está com a página visível e ativa (toque, clique, tecla ou rolagem
   nos últimos 2 minutos) e envia a cada 1 minuto para a planilha. Também avisa ao tocar em "Sair". */
(function () {
  'use strict';
  var S; try { S = JSON.parse(sessionStorage.getItem('treino') || 'null'); } catch (e) { S = null; }
  if (!S || !S.id) return;
  var url = (window.CONFIG || {}).urlPlanilha; if (!url) return;
  var PAG = { bancadas: 'Início', treinamento: 'Robô', clp: 'CLP', motor: 'Motor', multimetro: 'Multímetro' };
  var pg = (location.pathname.match(/([^\/]+)\.html$/) || [, ''])[1], bancada = PAG[pg] || '';
  var ativo = +(sessionStorage.getItem('treino_seg') || 0), enviado = -1, ultimo = Date.now(), fim = false;
  function marca() { ultimo = Date.now(); }
  ['pointerdown', 'keydown', 'touchstart', 'scroll', 'wheel'].forEach(function (t) { addEventListener(t, marca, { passive: true, capture: true }); });
  var mv = 0; addEventListener('pointermove', function () { var n = Date.now(); if (n - mv > 2000) { mv = n; marca(); } }, { passive: true });
  function envia(final) {
    if (!final && ativo === enviado) return;
    enviado = ativo;
    try { fetch(url, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ tipo: 'ping', id: S.id, ativoSeg: ativo, bancada: bancada, fim: !!final, dataHora: agora() }), keepalive: true }).catch(function () {}); } catch (e) {}
  }
  function agora() { var m = new Date().toLocaleString('sv-SE', { timeZone: 'America/Sao_Paulo' }).match(/(\d{4})-(\d{2})-(\d{2}) (\d{2}:\d{2}:\d{2})/); return m ? m[3] + '/' + m[2] + '/' + m[1] + ' ' + m[4] : ''; }
  setInterval(function () {
    if (fim) return;
    if (document.visibilityState === 'visible' && Date.now() - ultimo < 120000) { ativo++; try { sessionStorage.setItem('treino_seg', String(ativo)); } catch (e) {} }
  }, 1000);
  setInterval(function () { envia(false); }, 60000);
  addEventListener('pagehide', function () { if (!fim) envia(false); });
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden' && !fim) envia(false); });
  setTimeout(function () { envia(false); }, 8000);
  window.MTSessao = { fim: function () { if (fim) return; envia(true); fim = true; } };
})();
