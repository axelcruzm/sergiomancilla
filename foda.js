(() => {
'use strict';
const grid=document.querySelector('#s03 .foda-grid'),modal=document.querySelector('#foda-detail');
if(!grid||!modal)return;
const data={
 F:{title:'Fortaleza',summary:'Dos elecciones ganadas.',description:'Diputado federal en 2009 y local en 2012. Hay casos concretos que se pueden seguir hasta una fuente.',actionLabel:'Cómo aprovecharla',action:'Documentar los casos con fecha, cargo, actuación atribuible y fuente verificable. Contrastar los resultados con los registros y distinguir el trabajo de cada institución.'},
 O:{title:'Oportunidad',summary:'Volver con los vecinos.',description:'El equipo recuerda buena recepción de las pláticas en Reels. Un segundo encuentro puede mostrar qué cambió.',actionLabel:'Cómo aprovecharla',action:'Regresar a los casos con quienes participaron. Recabar testimonios actuales con su autorización y comprobar qué cambió, qué sigue pendiente y dónde encontrar la evidencia.'},
 D:{title:'Debilidad',summary:'Un apellido que ya lleva una historia.',description:'Su padre fue alcalde. Falta medir qué actuaciones atribuye hoy la ciudadanía a Sergio hijo.',actionLabel:'Cómo atenderla',action:'Separar las trayectorias del padre y del hijo. Identificar en cada caso el nombre completo, cargo, fecha y documento que permite comprobar la actuación de cada persona.'},
 A:{title:'Amenaza',summary:'Una conversación ocupada.',description:'Montoya comunica obras, Ru visibiliza denuncias y el paso del PRI a MC exige una explicación de Sergio.',actionLabel:'Cómo abordarla',action:'Aclarar el cambio de partido con el propio testimonio de Sergio. Contrastar las afirmaciones sobre todos los perfiles con datos y fuentes, evitando atribuciones o comparaciones sin evidencia.'}
};
const production={"F":{"duration":"1 min c/u","copy":"Elección federal (2009), elección local (2012), impacto federal (2009) e impacto local (2012). Imágenes que documenten los casos.","request":"Fecha, cargo, actuaciones y documentación de respaldo (solicitar a SM)."},"O":{"duration":"1 min o menos c/u","copy":"Grabar testimonios de vecinos sobre resultados y cambios documentados. Generar imágenes de esos casos."},"D":{"duration":"","copy":"«Qué hizo mi padre y cómo ahora yo lo honro». Distinguir las actuaciones de Mancilla Guzmán y Mancilla Zayas."},"A":{"duration":"","copy":"Un video por tema: Montoya, Ru Abogado, PRI y Movimiento Ciudadano. Explicación directa de Sergio sobre su trayectoria y el cambio de partido, con hechos y opiniones claramente diferenciados."}};
const tiles=[...grid.querySelectorAll('[data-foda]')],nav=[...modal.querySelectorAll('[data-foda-detail]')];
let active='F',opener=null,closing=false,timer=0,swapTimer=0;
const reduce=()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function setRect(tile){
 const r=tile.getBoundingClientRect(),w=window.innerWidth,h=window.innerHeight;
 const values={top:Math.max(0,r.top),right:Math.max(0,w-r.right),bottom:Math.max(0,h-r.bottom),left:Math.max(0,r.left)};
 for(const [key,value] of Object.entries(values))modal.style.setProperty('--foda-'+key,value+'px');
}
function fill(key){
 if(!data[key])return;
 active=key;const d=data[key];modal.dataset.fodaTheme=key;
 modal.querySelector('.foda-watermark').textContent=key;
 modal.querySelector('#foda-detail-title').textContent=d.title;
 modal.querySelector('.foda-detail-summary').textContent=d.summary;
 modal.querySelector('.foda-description').textContent=d.description;
 modal.querySelector('.foda-action-label').textContent=d.actionLabel;
 modal.querySelector('.foda-action').textContent=d.action;
 const p=production[key];
 const duration=modal.querySelector('.foda-production-duration');duration.textContent=p.duration;duration.hidden=!p.duration;
 modal.querySelector('.foda-production-copy').textContent=p.copy;
 const request=modal.querySelector('.foda-production-request');request.textContent=p.request||'';request.hidden=!p.request;
 modal.querySelector('.foda-detail-main').scrollTop=0;
 modal.querySelectorAll('[data-foda-photo]').forEach(figure=>{figure.hidden=figure.dataset.fodaPhoto!==key;});
 nav.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.fodaDetail===key)));
}
function open(tile){
 if(modal.open||closing)return;
 opener=tile;fill(tile.dataset.foda);setRect(tile);
 modal.classList.remove('is-open','is-switching');
 modal.showModal();modal.querySelector('.foda-detail-surface').scrollTop=0;
 // Ensure the initial clip matches the exact source column before expanding.
 modal.getBoundingClientRect();
 requestAnimationFrame(()=>{if(modal.open&&!closing){modal.classList.add('is-open');modal.querySelector('.foda-back').focus({preventScroll:true})}});
}
function switchTo(key){
 if(key===active||!data[key]||closing)return;
 fill(key);modal.classList.remove('is-switching');modal.getBoundingClientRect();modal.classList.add('is-switching');
 clearTimeout(swapTimer);swapTimer=setTimeout(()=>modal.classList.remove('is-switching'),470);
 if(modal.querySelector('.foda-detail-surface').scrollTop)modal.querySelector('.foda-detail-surface').scrollTop=0;
}
function close(immediate=false){
 if(!modal.open||closing&&!immediate)return;
 clearTimeout(timer);closing=true;const tile=tiles.find(t=>t.dataset.foda===active)||opener;
 if(tile)setRect(tile);modal.classList.remove('is-open','is-switching');
 const end=()=>{if(modal.open)modal.close();closing=false;const target=tile||opener;if(document.querySelector('#s03').classList.contains('active'))target?.focus({preventScroll:true})};
 if(immediate||reduce())end();else timer=setTimeout(end,710);
}
grid.addEventListener('click',e=>{const tile=e.target.closest('[data-foda]');if(tile)open(tile)});
modal.querySelector('.foda-back').addEventListener('click',()=>close());
nav.forEach(b=>b.addEventListener('click',()=>switchTo(b.dataset.fodaDetail)));
modal.addEventListener('cancel',e=>{e.preventDefault();close()});
modal.addEventListener('keydown',e=>{
 // Do not propagate navigation keystrokes to the main deck while the detail is open.
 if(['ArrowLeft','ArrowRight','PageUp','PageDown','Home','End'].includes(e.key))e.stopPropagation();
 if(e.target.closest('.foda-detail-nav')&&['ArrowLeft','ArrowRight'].includes(e.key)){
  e.preventDefault();const order=Object.keys(data),i=order.indexOf(active),next=order[(i+(e.key==='ArrowRight'?1:3))%4];switchTo(next);nav.find(b=>b.dataset.fodaDetail===next)?.focus();
 }
});
modal.addEventListener('close',()=>{clearTimeout(timer);clearTimeout(swapTimer);closing=false;modal.classList.remove('is-open','is-switching')});
document.addEventListener('deck:render',e=>{if(e.detail.slide!==3&&modal.open)close(true)});
window.addEventListener('resize',()=>{if(modal.open&&!closing){const t=tiles.find(t=>t.dataset.foda===active);if(t)setRect(t)}});
})();
