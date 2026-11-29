/* Registro de entradas e tempo de uso, na PRIMEIRA aba da planilha.
   Colunas: A Nome | B Sobrenome | C Data e Hora (entrada) | D Último sinal | E Tempo ativo (min) | F Bancada | G Saiu pelo botão | H Código da visita
   Cole este código em Extensões > Apps Script, na própria planilha, e publique de novo
   (Implantar > Gerenciar implantações > lápis > Nova versão > Implantar). */

/* Só preencha se este script NÃO foi criado por Extensões > Apps Script dentro da planilha.
   O ID é o trecho entre /d/ e /edit no endereço da planilha. */
var ID_PLANILHA = '';
var CABECALHO = ['Nome', 'Sobrenome', 'Data e Hora', 'Último sinal', 'Tempo ativo (min)', 'Bancada', 'Saiu pelo botão', 'Código da visita'];

function planilha() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!ss && ID_PLANILHA) ss = SpreadsheetApp.openById(ID_PLANILHA);
  return ss;
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    var d = JSON.parse(e.postData.contents);
    var sh = planilha().getSheets()[0];
    if (sh.getRange(1, 1).getValue() === '' || sh.getRange(1, 8).getValue() === '') sh.getRange(1, 1, 1, 8).setNumberFormat('@').setValues([CABECALHO]);
    if (d.tipo === 'ping') return resp({ ok: atualizar(sh, d) });
    var nome = limpa(d.nome), sobrenome = limpa(d.sobrenome);
    if (!nome || !sobrenome) return resp({ ok: false });
    var id = codigo(d.id);
    var dataHora = Utilities.formatDate(new Date(), 'America/Sao_Paulo', 'dd/MM/yyyy HH:mm:ss');
    var linha = sh.getLastRow() + 1;
    /* formato texto: a planilha nunca interpreta o conteúdo como fórmula ou data */
    sh.getRange(linha, 1, 1, 8).setNumberFormat('@').setValues([[nome, sobrenome, dataHora, dataHora, '', '', '', id]]);
    if (id) CacheService.getScriptCache().put('r' + id, String(linha), 21600);
    return resp({ ok: true });
  } catch (err) {
    return resp({ ok: false });
  } finally {
    try { lock.releaseLock(); } catch (x) {}
  }
}

/* atualiza a linha da visita: último sinal, tempo ativo, bancada e se tocou em Sair */
function atualizar(sh, d) {
  var id = codigo(d.id);
  if (!id) return false;
  var linha = achar(sh, id);
  if (!linha) return false;
  var seg = Math.max(0, Math.min(Number(d.ativoSeg) || 0, 86400));
  var dataHora = Utilities.formatDate(new Date(), 'America/Sao_Paulo', 'dd/MM/yyyy HH:mm:ss');
  sh.getRange(linha, 4).setNumberFormat('@').setValue(dataHora);
  sh.getRange(linha, 5).setNumberFormat('0.0').setValue(Math.round(seg / 6) / 10);
  var b = limpa(d.bancada).slice(0, 20);
  if (b) sh.getRange(linha, 6).setNumberFormat('@').setValue(b);
  if (d.fim) sh.getRange(linha, 7).setNumberFormat('@').setValue('Sim');
  return true;
}

function achar(sh, id) {
  var cache = CacheService.getScriptCache(), r = cache.get('r' + id);
  if (r) return Number(r);
  var n = sh.getLastRow() - 1;
  if (n < 1) return 0;
  var f = sh.getRange(2, 8, n, 1).createTextFinder(id).matchEntireCell(true).findNext();
  if (!f) return 0;
  cache.put('r' + id, String(f.getRow()), 21600);
  return f.getRow();
}

/* abrir o endereço /exec no navegador mostra que o serviço está no ar */
function doGet() { return resp({ ok: true, servico: 'registro de entradas e tempo de uso' }); }

function codigo(v) { var s = String(v || '').toLowerCase(); return /^[a-z0-9]{6,30}$/.test(s) ? s : ''; }
function limpa(v) { return String(v || '').replace(/\s+/g, ' ').trim().slice(0, 60); }
function resp(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
