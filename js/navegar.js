/* Feedback imediato ao tocar em links do menu/bancadas: barra "Carregando" + evita toque duplo */
(function(){
  var busy=false;
  function barra(){
    var b=document.getElementById('navBar');
    if(!b){b=document.createElement('div');b.id='navBar';b.setAttribute('role','status');b.textContent='Carregando…';document.body.appendChild(b)}
    b.className='on';
  }
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[href]');
    if(!a||e.defaultPrevented||a.target==='_blank'||a.hasAttribute('data-contato'))return;
    var h=a.getAttribute('href');
    if(!h||h.charAt(0)==='#'||/^(mailto:|tel:|https?:)/.test(h))return;
    if(a.getAttribute('aria-current')==='page'){e.preventDefault();return}
    if(busy){e.preventDefault();return}
    busy=true;barra();
  },true);
  window.addEventListener('pageshow',function(){busy=false;var b=document.getElementById('navBar');if(b)b.className=''});
})();
