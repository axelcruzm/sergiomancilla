'use strict';
const slides=[...document.querySelectorAll('.slide')],deck=document.querySelector('#deck'),modal=document.querySelector('#modal'),body=document.querySelector('#modal-content');
const $=s=>document.querySelector(s),num=n=>String(n).padStart(2,'0'),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let current=1,period='7';
const docs=[{name:'Trayectoria y familia',file:'trayectoria-y-familia.pdf',text:'Ficha de trayectoria y diferenciación de personas.'},{name:'Pozo Artesanos',file:'pozo-artesanos.pdf',text:'Ficha de antecedentes y atribuciones.'},{name:'Patrimonio de Naucalpan',file:'patrimonio-naucalpan.pdf',text:'Ficha del patrimonio y sus referencias.'}];
const metrics7=[{name:'Pozo Artesanos',open:79,total:240},{name:'Cerro de Moctezuma',open:92,total:340},{name:'Trayectoria',open:23,total:160}];
let coverNavTimer=0;

/* V04.7: measure the actual rendered slide, never crop content to hide overflow. */
let fitRaf=0;
function fitActiveSlide(){
  fitRaf=0;
  const slide=deck.querySelector('.slide.active:not(.cover-v4)');
  if(!slide)return;
  const wrap=slide.querySelector(':scope > .wrap');
  if(!wrap||!deck.clientHeight||!deck.clientWidth)return;
  const naturalH=Math.max(wrap.offsetHeight,wrap.scrollHeight);
  const naturalW=Math.max(wrap.offsetWidth,wrap.scrollWidth);
  if(!naturalH||!naturalW)return;
  const factor=Math.min(1,(deck.clientHeight-4)/naturalH,(deck.clientWidth-4)/naturalW);
  wrap.style.setProperty('--slide-fit',String(Math.max(.01,factor)));
  deck.scrollTop=0;deck.scrollLeft=0;
}
function scheduleSlideFit(){if(!fitRaf)fitRaf=requestAnimationFrame(fitActiveSlide)}
if('ResizeObserver' in window){
 const slideFitObserver=new ResizeObserver(scheduleSlideFit);
 slideFitObserver.observe(deck);
 slides.forEach(s=>{const w=s.querySelector(':scope > .wrap');if(w)slideFitObserver.observe(w)});
}
window.addEventListener('resize',scheduleSlideFit);
document.addEventListener('fullscreenchange',scheduleSlideFit);
if(document.fonts){document.fonts.ready.then(scheduleSlideFit);document.fonts.addEventListener?.('loadingdone',scheduleSlideFit)}

function go(n){n=Math.max(1,Math.min(10,Number(n)||1));const hash='#'+num(n);if(modal.open)modal.close();if(coverNavTimer){clearTimeout(coverNavTimer);coverNavTimer=0;slides[0].classList.remove('is-leaving')}const advance=()=>{coverNavTimer=0;slides[0].classList.remove('is-leaving');if(location.hash!==hash)location.hash=hash;else render(n)};if(current===1&&n!==1&&!matchMedia('(prefers-reduced-motion: reduce)').matches){slides[0].classList.add('is-leaving');coverNavTimer=setTimeout(advance,190)}else advance()}
function render(n){if(coverNavTimer){clearTimeout(coverNavTimer);coverNavTimer=0}slides[0].classList.remove('is-leaving');const previous=current;current=n;slides.forEach((s,i)=>{const active=i===n-1;s.classList.toggle('active',active);s.setAttribute('aria-hidden',String(!active));});document.body.classList.toggle('on-cover',n===1);$('#counter').textContent=num(n)+' / 10';$('#slide-title').textContent=slides[n-1].dataset.title;$('#progress').style.width=(n*10)+'%';$('.progress').setAttribute('aria-valuenow',n);$('#prev').disabled=n===1;$('#next').textContent=n===10?'Volver a portada':'Siguiente';deck.scrollTop=0;fitActiveSlide();scheduleSlideFit();if(n===4)playPreview();else $('#reel-preview').pause();document.dispatchEvent(new CustomEvent('deck:render',{detail:{slide:n,previous}}))}
function fromHash(){const n=Number(location.hash.slice(1));render(n>=1&&n<=10&&Number.isInteger(n)?n:1)}
function show(title,html){body.innerHTML='<h2>'+esc(title)+'</h2>'+html;if(!modal.open)modal.showModal();modal.scrollTop=0}
function index(){show('Índice de la presentación','<div class="index-list">'+slides.map((s,i)=>'<button data-go="'+(i+1)+'"><b>'+num(i+1)+'</b>'+esc(s.dataset.title)+'</button>').join('')+'</div>')}
function getNotes(){try{return localStorage.getItem('naucalpan-acuerdos-v02')||''}catch{return ''}}
function saveNotes(v){try{localStorage.setItem('naucalpan-acuerdos-v02',v)}catch{}}
function records(){return docs.map((d,i)=>'<button data-doc="'+i+'"><b>'+esc(d.name)+'</b><br><small>Ficha pendiente de archivo original</small></button>').join('')}
function archive(){show('Biblioteca de Naucalpan',`<p>Consulta documental · demostración local.</p><form id="archive-form"><label class="form-label" for="archive-q">Pregunta al archivo</label><input id="archive-q" placeholder="¿Fue Sergio o fue su papá?" required><div class="actions"><button class="solid" type="submit">Consultar</button></div></form><div id="archive-answer" class="notice" style="margin:18px 0">Las fichas y sus páginas se incorporarán cuando estén disponibles los PDF originales. No se generan respuestas sin evidencia.</div><div class="doc-grid">${records()}</div>`);$('#archive-form').onsubmit=e=>{e.preventDefault();$('#archive-answer').textContent='No hay documentos originales cargados para comprobar la respuesta a «'+$('#archive-q').value.trim()+'». Selecciona una ficha para consultar su estado.'}}
function fileAvailable(url){return fetch(url,{method:'HEAD'}).then(r=>r.ok).catch(()=>false)}
function doc(i){const d=docs[i];if(!d)return;const url='./assets/docs/'+d.file;show(d.name,`<p>${esc(d.text)}</p><div id="doc-state" class="notice">Comprobando disponibilidad del PDF…</div><div class="actions"><button data-popup="archivo">Volver a la consulta</button></div>`);fileAvailable(url).then(ok=>{const s=$('#doc-state');if(s)s.innerHTML=ok?'<a href="'+url+'" target="_blank" rel="noopener">Abrir PDF original ↗</a>':'El PDF original y sus referencias de página aún no están incorporados.'})}
function metrics(p){period=p;document.querySelectorAll('[data-period]').forEach(b=>b.classList.toggle('active',b.dataset.period===p));$('#analytics').innerHTML=metrics7.map(m=>'<article><div class="number">'+(p==='7'?(m.open/m.total*100).toFixed(1)+'<small>%</small>':'—')+'</div><h3>'+esc(m.name)+'</h3><p>'+(p==='7'?m.open+' de '+m.total+' sesiones':'Datos de referencia pendientes')+'</p></article>').join('');$('#analytics-note').textContent=p==='7'?'En esta semana de ejemplo, conviene preparar el seguimiento del pozo. Sus lectores consultaron una fuente con más frecuencia.':'La captura compartida no contiene las cifras de 28 días.'}
function dashboard(){show('Tablero completo',`<p>Analítica · datos ilustrativos de la presentación original (7 días).</p><div class="table-wrap"><table><thead><tr><th>Historia</th><th>Sesiones</th><th>Aperturas de fuente</th><th>Proporción</th></tr></thead><tbody>${metrics7.map(m=>'<tr><td>'+esc(m.name)+'</td><td>'+m.total+'</td><td>'+m.open+'</td><td>'+(m.open/m.total*100).toFixed(1)+'%</td></tr>').join('')}</tbody></table></div><h3>Canales, ubicación y comentarios</h3><p class="notice">Los datos originales de estas secciones no aparecen en las capturas. Pendientes de incorporación.</p>`)}
function playPreview(){const v=$('#reel-preview');if(v.readyState>=2){v.hidden=false;$('.poster').hidden=true;v.play().catch(()=>{})}}
const preview=$('#reel-preview');preview.addEventListener('loadeddata',()=>{if(current===4)playPreview()});preview.addEventListener('error',()=>{preview.hidden=true;$('.poster').hidden=false});
const poster=$('.poster img');if(poster.complete&&poster.naturalWidth)poster.classList.add('loaded');poster.addEventListener('load',()=>poster.classList.add('loaded'));poster.addEventListener('error',()=>poster.hidden=true);
function popup(k){switch(k){
case 'fuentes':show('Fuentes y metodología','<h3>El Pregón MX · 20 de agosto de 2026</h3><p>358 entrevistas telefónicas · respuesta voluntaria.</p><p>El careo mostrado no preguntó por Rubén Arenzana.</p><div class="notice">Transcripción de la captura de referencia. El enlace original, el cuestionario y la ficha metodológica completa aún no están disponibles; cifras pendientes de cotejo.</div>');break;
case 'reel':show('¿Quién protege un símbolo?','<div class="reel-modal"><video id="full-reel" src="./assets/video/torres-satelite.mp4" controls autoplay playsinline loop poster="./assets/images/torres-preview.webp"></video></div><p id="reel-state">25 segundos · video vertical subtitulado.</p>');$('#full-reel').addEventListener('error',()=>{$('#reel-state').textContent='El reel original aún no está incorporado. Se muestra la vista de referencia.'});break;
case 'guiones':show('Dos guiones','<h3>Reel · Pozo Artesanos</h3><p>35–45 segundos.</p><h3>Crónica · Pozo Artesanos</h3><p>2–3 minutos.</p><div class="notice">Los guiones completos de los pop-ups originales no aparecen en las capturas. Pendientes de integrar sin inventar el contenido.</div>');break;
case 'lugares':show('Lugares para los recorridos','<div class="doc-grid"><button data-doc="1">Pozo Artesanos</button><button data-doc="2">Torres de Satélite</button><button data-doc="2">Parque Naucalli</button></div><p class="notice">Referencias identificadas en las diapositivas. La lista completa original está pendiente.</p>');break;
case 'archivo':archive();break;
case 'tablero':dashboard();break;
case 'calendario':show('Calendario electoral · 2027','<p>Las fechas se han transcrito de la captura original, no se han contrastado con las convocatorias oficiales.</p><p><a href="https://www.ine.mx/" target="_blank" rel="noopener">Consultar el Instituto Nacional Electoral ↗</a></p><div class="notice">Pendiente: enlazar las dos fuentes exactas y verificar las fechas.</div>');break;
case 'acuerdos':show('Registrar acuerdos',`<p>Registro local de los acuerdos de reunión.</p><label class="form-label" for="notes">Notas, responsables y siguientes pasos</label><textarea id="notes" placeholder="Escribe los acuerdos aquí">${esc(getNotes())}</textarea><div class="actions"><button id="download-notes" class="solid">Descargar acuerdos</button><button id="save-notes">Guardar y cerrar</button></div>`);$('#notes').oninput=e=>saveNotes(e.target.value);$('#save-notes').onclick=()=>{saveNotes($('#notes').value);modal.close()};$('#download-notes').onclick=()=>{const url=URL.createObjectURL(new Blob(['CAMINANDO NAUCALPAN · ACUERDOS\n\n'+$('#notes').value],{type:'text/plain;charset=utf-8'})),a=document.createElement('a');a.href=url;a.download='Naucalpan_acuerdos.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};break;
}}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.go)go(b.dataset.go);else if(b.dataset.popup)popup(b.dataset.popup);else if(b.dataset.period)metrics(b.dataset.period);else if(b.dataset.doc!==undefined)doc(Number(b.dataset.doc))});
$('#overview').onclick=index;function moveDeck(dir){if(current===2&&window.competition?.step(dir))return;go(dir>0?(current===10?1:current+1):current-1)}
$('#prev').onclick=()=>moveDeck(-1);$('#next').onclick=()=>moveDeck(1);$('#close').onclick=()=>modal.close();modal.addEventListener('click',e=>{if(e.target===modal)modal.close()});modal.addEventListener('close',()=>{const v=$('#full-reel');if(v)v.pause();if(current===4)playPreview()});
$('#fullscreen').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{alert('Usa F11 para activar la pantalla completa del navegador.')}};document.addEventListener('fullscreenchange',()=>{$('#fullscreen').innerHTML=document.fullscreenElement?'<span aria-hidden="true">⛶</span> Salir de pantalla completa':'<span aria-hidden="true">⛶</span> Pantalla completa'});
document.addEventListener('keydown',e=>{if(modal.open||/INPUT|TEXTAREA|SELECT|BUTTON/.test(e.target.tagName))return;if(e.key==='ArrowRight'||e.key==='PageDown'){e.preventDefault();moveDeck(1)}else if(e.key==='ArrowLeft'||e.key==='PageUp'){e.preventDefault();moveDeck(-1)}else if(e.key==='Home'){e.preventDefault();go(1)}else if(e.key==='End'){e.preventDefault();go(10)}});
window.addEventListener('hashchange',fromHash);metrics('7');fromHash();
