/* Laboratório de Treinamento Online: funções comuns às bancadas de CLP e de motor (nome da pessoa, avisos e certificado). */
(function () {
  'use strict';
  function sessao() { try { return JSON.parse(sessionStorage.getItem('treino') || 'null'); } catch (e) { return null; } }
  var S = sessao() || { nome: '', sobrenome: '' };
  var MTA = {};
  MTA.nome = function () { return S.nome || ''; };
  MTA.completo = function () { return [S.nome, S.sobrenome].filter(Boolean).join(' '); };
  MTA.dados = function () { return S.nome ? S : null; };
  /* "Muito bem, {n}!" vira "Muito bem, Rudson!"; sem nome, vira "Muito bem!" */
  MTA.fmt = function (s) {
    var n = MTA.nome();
    if (n) return s.replace(/\{n\}/g, n);
    return s.replace(/,\s*\{n\}/g, '').replace(/\{n\},\s*(\S)/g, function (m, c) { return c.toUpperCase(); }).replace(/\{n\}/g, '');
  };
  var dataHora = function (d) { return d.toLocaleDateString('pt-BR') + ' às ' + d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }); };
  function marcar(chave) { try { var o = JSON.parse(sessionStorage.getItem('treino_ok') || '{}'); o[chave] = 1; sessionStorage.setItem('treino_ok', JSON.stringify(o)); } catch (e) {} }

  var ajudaEl = null;
  MTA.ajuda = function (titulo, html) {
    if (!ajudaEl) {
      ajudaEl = document.createElement('div'); ajudaEl.id = 'mta-ajuda'; ajudaEl.setAttribute('role', 'dialog'); ajudaEl.setAttribute('aria-modal', 'true');
      ajudaEl.innerHTML = '<div class="mta-card mta-ajuda"><h2 id="mta-at"></h2><div id="mta-ab"></div><div class="mta-act"><button class="btn btn-primary" id="mta-ax" type="button">OK</button></div></div>';
      document.body.appendChild(ajudaEl);
      ajudaEl.querySelector('#mta-ax').onclick = function () { ajudaEl.classList.remove('on'); };
      ajudaEl.addEventListener('click', function (e) { if (e.target === ajudaEl) ajudaEl.classList.remove('on'); });
    }
    ajudaEl.querySelector('#mta-at').textContent = titulo; ajudaEl.querySelector('#mta-ab').innerHTML = html;
    ajudaEl.classList.add('on'); ajudaEl.querySelector('#mta-ax').focus();
  };

  var certEl = null;
  MTA.certificado = function (op) {
    var pag = (location.pathname.split('/').pop() || '').replace('.html', '');
    marcar(pag);
    if (!certEl) {
      certEl = document.createElement('div'); certEl.id = 'mta-cert'; certEl.setAttribute('role', 'dialog'); certEl.setAttribute('aria-modal', 'true');
      certEl.innerHTML = '<div class="mta-card"><p class="mta-k">CERTIFICADO DE CONCLUSÃO</p><h2 id="mta-t"></h2><p class="mta-c">NEXO LAB · Treinamento industrial online</p>' +
        '<p>Certificamos que</p><div class="mta-nome" id="mta-nome"></div><p id="mta-txt"></p><p><b id="mta-data"></b></p><div class="mta-sel" aria-hidden="true">✓</div>' +
        '<p class="nota" style="margin-top:14px">Ambiente de treinamento desenvolvido por Rudson Boaris · © 2026 · Todos os direitos reservados</p>' +
        '<div class="mta-act"><button class="btn btn-primary" id="mta-x" type="button">Fechar</button><button class="btn" id="mta-p" type="button">Imprimir</button><button class="btn" id="mta-sh" type="button">Compartilhar</button></div></div>';
      document.body.appendChild(certEl);
      certEl.querySelector('#mta-x').onclick = function () { certEl.classList.remove('on'); };
      certEl.querySelector('#mta-p').onclick = function () { window.print(); };
      certEl.querySelector('#mta-sh').onclick = function () { if (window.MTShare) window.MTShare('Ganhei o certificado "' + certEl.querySelector('#mta-t').textContent + '" no NEXO LAB, treinamento industrial online gratuito! Teste você também:'); };
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') certEl.classList.remove('on'); });
    }
    certEl.querySelector('#mta-t').textContent = op.titulo;
    certEl.querySelector('#mta-txt').textContent = op.texto;
    certEl.querySelector('#mta-data').textContent = dataHora(op.quando || new Date());
    certEl.querySelector('#mta-nome').textContent = MTA.completo();
    certEl.classList.add('on'); certEl.querySelector('#mta-x').focus();
  };
  window.MTA = MTA;
  document.addEventListener('DOMContentLoaded', function () {
    var u = document.getElementById('usr'); if (u) u.textContent = MTA.completo();
    var s = document.getElementById('sair'); if (s) s.onclick = function () { if (window.MTSessao) MTSessao.fim(); sessionStorage.removeItem('treino_seg'); sessionStorage.removeItem('treino'); sessionStorage.removeItem('treino_ok'); location.href = 'index.html'; };
  });
})();
