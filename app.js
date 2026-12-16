'use strict';
const slides=[...document.querySelectorAll('.slide')],deck=document.querySelector('#deck'),modal=document.querySelector('#modal'),body=document.querySelector('#modal-content');
const $=s=>document.querySelector(s),num=n=>String(n).padStart(2,'0'),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let current=1,period='7';
const metrics7=[{name:'Pozo Artesanos',open:79,total:240},{name:'Cerro de Moctezuma',open:92,total:340},{name:'Trayectoria',open:23,total:160}];
let coverNavTimer=0;

/* V04.7: measure the actual rendered slide, never crop content to hide overflow. */
let fitRaf=0;
function fitActiveSlide(){
  fitRaf=0;
  const slide=deck.querySelector('.slide.active:not(.cover-v4)');
  if(!slide)return;
  if(matchMedia('(max-width:850px)').matches){slide.style.setProperty('--slide-fit','1');return;}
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
function render(n){if(coverNavTimer){clearTimeout(coverNavTimer);coverNavTimer=0}slides[0].classList.remove('is-leaving');const previous=current;current=n;slides.forEach((s,i)=>{const active=i===n-1;s.classList.toggle('active',active);s.setAttribute('aria-hidden',String(!active));});document.body.classList.toggle('on-cover',n===1);$('#counter').textContent=num(n)+' / 10';$('#slide-title').textContent=slides[n-1].dataset.title;$('#progress').style.width=(n*10)+'%';$('.progress').setAttribute('aria-valuenow',n);$('#prev').disabled=n===1;$('#next').textContent=n===10?'Volver a portada':'Siguiente';deck.scrollTop=0;slides[n-1].scrollTop=0;fitActiveSlide();scheduleSlideFit();document.dispatchEvent(new CustomEvent('deck:render',{detail:{slide:n,previous}}))}
function fromHash(){const n=Number(location.hash.slice(1));render(n>=1&&n<=10&&Number.isInteger(n)?n:1)}
function show(title,html){body.innerHTML='<h2 id="popup-title">'+esc(title)+'</h2>'+html;if(!modal.open)modal.showModal();modal.scrollTop=0}
function index(){show('Índice de la presentación','<div class="index-list">'+slides.map((s,i)=>'<button data-go="'+(i+1)+'"><b>'+num(i+1)+'</b>'+esc(s.dataset.title)+'</button>').join('')+'</div>')}
function metrics(p){
 period=p;const rate=p==='7';
 document.querySelectorAll('[data-period]').forEach(b=>{const active=b.dataset.period===p;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active))});
 const max=Math.max(...metrics7.map(m=>rate?m.open/m.total:m.open));
 $('#analytics').innerHTML=metrics7.map((m,i)=>{const ratio=m.open/m.total,win=(rate?ratio:m.open)===max;
 return '<article class="'+(win?'leading':'')+'"><img class="storypic" alt="" src="assets/images/'+["pozo.jpg","cerro.jpg","foda/oportunidad.webp"][i]+'"><div class="number">'+(rate?(ratio*100).toFixed(1)+'<small>%</small>':m.open)+'</div><h3>'+esc(m.name)+'</h3><p>'+m.open+' de '+m.total+' sesiones</p><div class="metric-track"><i style="width:'+((rate?ratio:m.open/100)*100)+'%"></i></div></article>'}).join('');
 $('#analytics-note').textContent=rate?'Volver al pozo. En 1 de cada 3 sesiones se consultó una fuente. Grabaríamos una entrevista con vecinos y buscaríamos el oficio de la obra.':'Dar más difusión al Cerro. Acumuló 92 sesiones con consulta, frente a 79 del pozo. Probaríamos un segundo corte y mediríamos si mantiene el interés.';
}
function dashboard(){show('Consulta de fuentes por historia',`<p>Simulación de siete días con fotografías del Ayuntamiento de Naucalpan (Pozo Artesanos) y de POSTA (Cerro de Moctezuma). Las cifras no representan resultados reales ni intención de voto. Se divide el número de sesiones que abrieron una fuente entre las sesiones de cada historia.</p><div class="table-wrap"><table><thead><tr><th>Historia</th><th>Sesiones</th><th>Aperturas de fuente</th><th>Proporción</th></tr></thead><tbody>${metrics7.map(m=>'<tr><td>'+esc(m.name)+'</td><td>'+m.total+'</td><td>'+m.open+'</td><td>'+(m.open/m.total*100).toFixed(1)+'%</td></tr>').join('')}</tbody></table></div><p class="notice">Una apertura indica que alguien consultó la fuente. Por sí sola no revela su opinión.</p>`)}
function popup(k){switch(k){
case 'tablero':dashboard();break;
case 'calendario':show('Calendario electoral · 2027','<p>Fechas consultadas el 16 de diciembre de 2026. El cargo y la participación de la persona siguen sujetos a confirmación.</p><h3>Diputación federal</h3><p>Precampaña del 4 de enero al 12 de febrero. Campaña del 4 de abril al 2 de junio.</p><a href="https://ine.mx/wp-content/uploads/2026/12/Acuerdo20INE-ACRT-46-2026.pdf_8084358.pdf#page=9" target="_blank" rel="noopener">INE · Acuerdo INE/ACRT/46/2026, página 9</a><h3>Ayuntamientos del Estado de México</h3><p>Precampaña del 21 de enero al 12 de febrero. Campaña del 29 de abril al 2 de junio.</p><a href="https://portal.ine.mx/voto-y-elecciones/elecciones-2027/estado-de-mexico-2027/" target="_blank" rel="noopener">INE · Plazos para campañas y precampañas en el Estado de México</a>');break;
}}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.go)go(b.dataset.go);else if(b.dataset.popup)popup(b.dataset.popup);else if(b.dataset.period)metrics(b.dataset.period);});
$('#overview').onclick=index;function moveDeck(dir){go(dir>0?(current===10?1:current+1):current-1)}
window.addEventListener('hashchange',()=>{if(modal.open)modal.close()});
$('#prev').onclick=()=>moveDeck(-1);$('#next').onclick=()=>moveDeck(1);$('#close').onclick=()=>modal.close();modal.addEventListener('click',e=>{if(e.target!==modal)return;const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()});
$('#fullscreen').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{alert('Usa F11 para activar la pantalla completa del navegador.')}};document.addEventListener('fullscreenchange',()=>{$('#fullscreen').innerHTML=document.fullscreenElement?'<span aria-hidden="true">⛶</span> Salir de pantalla completa':'<span aria-hidden="true">⛶</span> Pantalla completa'});
document.addEventListener('keydown',e=>{if(document.querySelector('dialog[open]')||e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;if(e.key==='ArrowRight'||e.key==='PageDown'){e.preventDefault();moveDeck(1)}else if(e.key==='ArrowLeft'||e.key==='PageUp'){e.preventDefault();moveDeck(-1)}else if(e.key==='Home'){e.preventDefault();go(1)}else if(e.key==='End'){e.preventDefault();go(10)}});
window.addEventListener('hashchange',fromHash);metrics('7');fromHash();
const {data:books,sources,labels}=window.archiveData;
// Rank passages by inverse document frequency and term saturation.
const terms=text=>text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').split(/[^a-z0-9]+/).filter(x=>x.length>2&&!/^(sergio|mancilla|zayas|naucalpan|para|por|del|las|los|una|con|del|que|como|cual|donde|quien|cuando|sobre|fue|sus|hay|mas|tiene|hizo|entre|esta|este|dime|sabes|puedes|explica|tuvo|cuentame|era|dos|del|ano|anos|hacer|nombre|son|ese|esa)$/.test(x));
const passages=books.flatMap((b,i)=>b.pages.flatMap(([,chunks],j)=>chunks.map(([h,t],k)=>({id:[i,j,[k]],tokens:terms(h+' '+t)}))));
const avgLen=passages.reduce((s,x)=>s+x.tokens.length,0)/passages.length;
function searchText(q){
 const tokens=[...new Set(terms(q))];
 if(!tokens.length)return [];
 const idf=tokens.map(w=>Math.log((passages.length+1)/(passages.filter(p=>p.tokens.includes(w)).length+.5)));
 const matches=passages.map(p=>{
 let score=0,n=0;
 tokens.forEach((w,i)=>{const f=p.tokens.filter(t=>t===w).length;if(f){n++;score+=idf[i]*2.2*f/(f+1.2*(.25+.75*p.tokens.length/avgLen))}});
 return {score,n,id:p.id}
 }).filter(p=>p.n/tokens.length>=.6&&p.score>=2.3).sort((a,b)=>b.score-a.score);
 return matches.length?[matches[0].id]:[];
}
function retrieve(raw){
 const q=raw.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim().replace(/sayas/g,'zayas');
 const father=/\b(papa|padre|guzman|progenitor)\b/.test(q),both=father&&(/sergio( mancilla)? (y|e) |sergio mancilla y que hizo|sergio y que hizo|sergio.* y .*papa|sergio.* y .*padre|papa.* y .*sergio/.test(q)||/\b(o|hijo|diferencia|ambos|zayas)\b/.test(q)||/sergio (mancilla )?(fue )?(su |el )?(papa|padre)/.test(q)&&!/^quien fue/.test(q));
 if(/^(fue )?sergio (fue )?(su )?papa$/.test(q))return [[0,0,[0,1,2]]];
 if(/esposa|herman|niet|madre|mama|domicilio|correo|telefono|direccion|dinero|presupuesto|cuanto (cuesta|cobra|gana)|salario|sueldo|comida|favorit|color|mascota|clima|futbol|202[6-9]|203\d|proxim|promes|escuel|vehiculo|coche|estudio|universidad|hijos|patrimonio (personal|de sergio)|vive|casad|edad|murio|falleci|religion|partido de futbol/.test(q))return [];
 if(/cuantos? (anos|hijos)|costo|precio|presupuest|financio|dinero|monto/.test(q)&&!/vot|eleccion|distrito/.test(q))return [];
 if(/pozo|artesano|oapas|bombeo|transformador/.test(q))return [[3,1,[0,2]]];
 if(/torres|satelite|monumento/.test(q))return [[3,0,[0,3]]];
 if(/cerro|moctezuma|tlatilca|arqueolog/.test(q))return [[3,0,[1,3]]];
 if(/patrimonio|simbolos|lugares/.test(q))return [[3,0,[0,1]]];
 if(/\bmc\b|movimiento ciudadano|\bpri\b|partido|cambio de filas|renunci/.test(q))return father?[]:[[4,0,[1,2]]];
 if(/presidente municipal|alcalde|alcaldia|198[234]/.test(q))return [[0,0,[0,2]]];
 if(both)return [[0,0,[0,1,2]]];
 if(/iniciativa|articulo 110|reforma|2011/.test(q))return father?[]:[[0,0,[1]]];
 if(/elecciones|triunfos/.test(q)&&!/2009|2012|local|federal/.test(q)&&!father)return [[1,0,[0]],[1,1,[0,1]]];
 if(/elecci|electo|electa|electoral|gano|ganad|triunf|diputa|vot|distrito|2009|2012|mayoria|suplente|ventaja/.test(q)){
 if(father&&!both)return [[0,0,[2]]];
 const a=[1,0,[0,/vot|margen/.test(q)?3:1]],b=[1,1,[0,1,2]];
 if(/2009|federal|\b24\b/.test(q)&&!/2012|local/.test(q))return [a];
 if(/2012|local|xxx|\b30\b|ventaja/.test(q)&&!/2009|federal/.test(q))return [b];
 return [a,b]}
 if(/quien (es|fue) (su |el )?(papa|padre)/.test(q))return [[0,0,[0,2]]];
 if(/familia|parentesco|generaciones|trayectoria|biografia|semblanza|nacio|nacimiento/.test(q))return [[2,0,father&&!both?[0,1]:[2,0,1]]];
 if(both||/diferencia|confund|quien es quien|dos sergio/.test(q))return [[0,0,[0,1,2]]];
 if(father||/secretario del trabajo/.test(q))return [[0,0,[2]],[2,0,[1]]];
 if(/^(sergio( mancilla)?( zayas)?|mancilla zayas|zayas)$|quien (es|fue) (el hijo|sergio)|que (ha hecho|hizo) (el hijo|sergio)|cargos|logros/.test(q))return [[0,0,[0,1]]];
 return searchText(q);
}
function respond(q){
 const hits=retrieve(q);
 const result=hits.map(([i,j,keys])=>{
 const d=books[i], [title,chunks,refs]=d.pages[j];
 return '<section class="finding">'+keys.map(k=>'<p>'+esc(chunks[k][1])+'</p>').join('')+'<a class="book" target="_blank" rel="noopener" href="documentos/'+d.name+'.pdf#page='+(j+1)+'">'+esc(d.title)+' · pág. '+(j+1)+' ↗</a><details><summary>Fuentes de la página</summary><div class="doc-links">'+refs.map(r=>'<a target="_blank" rel="noopener" href="'+esc(sources[r])+'">'+esc(labels[r])+'</a>').join('')+'</div></details></section>'}).join('');
 show(q,result||'<p>Esta información con gusto te la podrá dar uno de nuestros colaboradores. Espera un segundo.</p><a class="wa" target="_blank" rel="noopener noreferrer" href="https://wa.me/525530392163?text='+encodeURIComponent('Hola, me gustaría saber lo siguiente sobre Sergio Mancilla y Naucalpan. '+q)+'">Continuar por WhatsApp ↗</a><p>Tu pregunta ya está escrita. Pulsa Enviar en WhatsApp para compartirla.</p>');
 if(hits.length){
 const help=document.createElement('details');help.innerHTML='<summary>¿Buscabas otro dato?</summary><p>Esta información con gusto te la podrá dar uno de nuestros colaboradores. Espera un segundo.</p><a class="wa" rel="noopener noreferrer" target="_blank" href="https://wa.me/525530392163?text='+encodeURIComponent('Hola, quisiera ampliar esta consulta. '+q)+'">Continuar por WhatsApp ↗</a>';body.append(help)
 }
 const again=document.createElement('button');again.className='solid';again.textContent='Otra pregunta';again.onclick=()=>{modal.close();$('#q').select()};body.append(again);
}
$('#q').onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();$('#ask').requestSubmit()}};
$('#ask').onsubmit=e=>{e.preventDefault();respond($('#q').value.trim()||'¿Fue Sergio o fue su papá?')};
document.querySelectorAll('#ideas button').forEach(b=>b.onclick=()=>{ $('#q').value=b.textContent;respond(b.textContent)});
['Like','Dislike'].forEach((t,i)=>{
 const b=document.createElement('button');b.innerHTML='<svg width="25" height="25" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" fill="none" aria-hidden="true"><path d="M3 10h4v11H3zM7 10l5-8q3 0 2 4l-1 3h6q3 0 2 4l-2 7q0 1-2 1H7z"/></svg>'+t;
 b.onclick=()=>{b.classList.add('lit');setTimeout(()=>{b.classList.remove('lit');if(current===10)go(1)},850)};$('.votes').append(b)
});
