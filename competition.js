(() => {
'use strict';
const root=document.querySelector('#s02 .comp-shell');
if(!root)return;
const C={morena:'#861D41',pan:'#0754B3',pri:'#00804B',mc:'#FF8200',verde:'#83C94B',neutral:'#a5aaa6',other:'#69776d'};
const fmt=(n,d=1)=>Number(n).toLocaleString('es-MX',{minimumFractionDigits:d,maximumFractionDigits:d});
const pct=n=>fmt(n)+'%';
const fmtCount=n=>n===null?'Sin registro':n>=1000000?fmt(n/1000000,n%1000000===0?0:1)+' M':n>=1000&&n%1000===0?fmt(n/1000,0)+' mil':fmt(n,0);
const full=n=>n===null?'Sin registro':fmt(n,0);
const names=['Panorama electoral','Competencia, perfiles y careos','Movimiento Ciudadano','Redes sociales','Fuentes y metodología'];
const short=['Panorama','Perfiles','MC','RRSS','Fuentes'];
const labels=['Preferencia por partido','Escenarios de candidatura','Panorama interno de MC','Presencia digital','Evidencia y metodología'];
const P={
 isaac:{name:'Isaac Montoya',party:'Morena',color:C.morena,img:'isaac'},
 ru:{name:'Rubén Arenzana',party:'Ru Abogado · PAN',color:C.pan,img:'ru'},
 sergio:{name:'Sergio Mancilla Zayas',party:'Movimiento Ciudadano',color:C.mc,img:'sergio'},
 parra:{name:'David Parra Sánchez',party:'Perfil medido en distintos escenarios',color:C.pan,img:'parra'}
};
const row=(name,v,color,photo)=>({name,v,color,photo});
const studies=[
 {id:'dato',name:'DATO.MX',date:'20–23 nov 2026',type:'Municipal · con alianzas',ref:'Investigación PM, p. 1',desc:'Si hoy hubiera elecciones para presidente municipal, ¿por cuál opción votaría? Escenario con coaliciones. Extracto de categorías visibles.',method:'500 entrevistas en vivienda; confianza 95%; margen ±4.4 puntos. La gráfica muestra un extracto.',rows:[row('Morena–PT–PVEM',45.1,C.morena),row('PAN–PRI',18.5,C.pan),row('Movimiento Ciudadano',14.8,C.mc),row('Ninguno',9.7,C.neutral)]},
 {id:'rubrum',name:'RUBRUM',date:'11 ago 2026',type:'Municipal · por partido',ref:'ALC-NAUCALPAN, pp. 2, 8',desc:'Si hoy fuera la elección para presidente municipal, ¿por cuál partido político votaría?',method:'Telefónica automatizada; habitantes de Naucalpan mayores de 18 años. Confianza 95%; margen ±3.8 puntos.',rows:[row('Morena',35.9,C.morena),row('PAN',32.6,C.pan),row('PRI',12.5,C.pri),row('PVEM',2.9,C.verde),row('MC',2.3,C.mc),row('Aún no decide',13.8,C.neutral)]},
 {id:'city',name:'CityScan',date:'Dic 2026',type:'Presidencial · en Naucalpan',ref:'Investigación PM, p. 10',desc:'Si hoy hubiera elección para presidente de México, ¿por cuál partido votaría? Respuestas de Naucalpan.',method:'Pregunta federal, no municipal. Ficha metodológica completa no incluida en la captura.',rows:[row('Morena',39,C.morena),row('PAN',29,C.pan),row('MC',9,C.mc),row('PRI',6,C.pri),row('Sin preferencia / indecisión',17,C.neutral)]},
 {id:'pol',name:'Cuestión de Polémica',date:'Captura al 15 dic 2026',type:'Preferencia partidista',ref:'Investigación PM, p. 18',desc:'Preferencia partidista por municipio, medición de Question Mark reproducida por Cuestión de Polémica.',method:'Extracto de cinco partidos. Fecha de levantamiento, muestra y metodología sin confirmar.',rows:[row('Morena',43,C.morena),row('PAN',28,C.pan),row('PRI',10,C.pri),row('MC',3,C.mc),row('PVEM',2,C.verde)]}
];
const careo=[row('Isaac Montoya',47.3,C.morena,'isaac'),row('Ru Abogado',21.6,C.pan,'ru'),row('Sergio Mancilla',11.9,C.mc,'sergio'),row('Ninguno',12,C.neutral),row('NS/NC',6.3,'#c3c8c5'),row('Otro',.9,C.other)];
const direct=[row('Isaac Montoya',44.5,C.morena,'isaac'),row('NS/NC',23.5,C.neutral),row('David Parra',12.4,C.pan,'parra'),row('Rubén Arenzana',7.7,C.pan,'ru'),row('David Sánchez',6.0,C.other)];
const pregon=[row('Isaac Montoya',38.5,C.morena,'isaac'),row('David Parra',15,C.pan,'parra'),row('Sergio Mancilla',9.3,C.mc,'sergio')];
const internal={
 PAN:[row('Rubén Arenzana',23.5,C.pan,'ru'),row('David Parra',23,C.pan,'parra'),row('Angélica Moya',21.1,C.pan),row('Alfredo Oropeza',20.9,C.pan),row('Martha Moya Bastón',5.8,C.pan),row('Mario Sandoval',5.7,C.pan)],
 Morena:[row('Isaac Montoya',75.6,C.morena,'isaac'),row('Otro',24.4,C.neutral)],
 PRI:[row('Enrique Jacob Rocha',56,C.pri),row('Cristina Ruiz',44,C.pri)],
 PVEM:[row('José Luis Durán',83.3,C.verde),row('Edgar Olvera',16.7,C.verde)]
};
const mcModel=[
 ['Esther Tapia Vázquez',30.8,27.0,'10.7–43.3'],['Erick Beller Torres',24.2,25.5,'1.3–49.8'],['Juan Zepeda Hernández',23.9,21.2,'14.5–27.9'],['David Parra Sánchez',8,7.6,'1.0–14.1'],['Anselmo García Cruz',7.3,6.5,'0.0–16.4'],['Juan Salgado',5.8,10.6,'9.9–11.2']
];
const rrss={
 sergio:{facebook:90,instagram:501,x:26000,tiktok:null,likes:null},
 ru:{facebook:4700000,instagram:774000,x:57000,tiktok:3700000,likes:55900000},
 isaac:{facebook:170000,instagram:4043,x:6086,tiktok:10200,likes:194500},
 parra:{facebook:26000,instagram:1549,x:1328,tiktok:1343,likes:7340}
};
const platforms={facebook:'Facebook',instagram:'Instagram',x:'X',tiktok:'TikTok',likes:'Me gusta TikTok'};
const sourceList=[
 ['dato','DATO.MX','Estudio de opinión · 20–23 nov 2026','Encuesta municipal; 500 entrevistas en vivienda, confianza 95%, margen ±4.4 puntos. 50 secciones electorales, 10 entrevistas por sección. Escenarios y percepción del gobierno. Investigación PM, pp. 1–2.'],
 ['rubrum','RUBRUM','Alcaldía Naucalpan · 11 ago 2026','Encuesta telefónica automatizada a mayores de 18 años. Confianza 95%, error ±3.8 puntos. ALC-NAUCALPAN, pp. 2–8.'],
 ['city','CityScan','Diciembre 2026','Preferencia para presidente de México entre habitantes de Naucalpan; no equivale a un careo municipal. Investigación PM, p. 10.'],
 ['orozco','DATO.MX / Orozco Sablah','Presentación de resultados · nov 2026','Exposición del mismo estudio de noviembre, no una encuesta independiente. Incluye escenarios con/sin alianzas y perfiles. Investigación PM, pp. 13–17.'],
 ['pol','Cuestión de Polémica / Question Mark','Captura al 15 dic 2026','Preferencia partidista por municipio. Sin ficha metodológica completa en el material. Investigación PM, p. 18.'],
 ['modelo','DATO.MX · modelo','Captura al 15 dic 2026','Probabilidad estimada de triunfo e intención de voto; métricas distintas. Investigación PM, pp. 19–23.'],
 ['rrss','Redes sociales','Corte 15 dic 2026','Facebook, Instagram, X y TikTok. Investigación RRSS, pp. 1–4. Las cifras visibles pueden estar redondeadas y no identifican electores locales.'],
 ['pregon','El Pregón MX','20 ago 2026 · levantamiento','358 encuestas telefónicas CATI. La nota reporta respuesta voluntaria y un margen de ±5.9 puntos al 95% de confianza. <a href="https://www.elpregon.mx/uncategorized/isaac-montoya-y-morena-encabezan-las-preferencias-electorales-en-naucalpan/" target="_blank" rel="noopener">Leer el estudio publicado el 31 de agosto</a>.']
];
const state={tab:0,study:'dato',profile:'careo',party:'PAN',mc:'model',net:'facebook',scale:'linear',source:'dato'};
const img=(key,cls='')=>'<img class="comp-avatar '+cls+'" src="./assets/images/competition/'+P[key].img+'.png" alt="'+P[key].name+'">';
const controls=(key,items)=>'<div class="comp-filters" role="group" aria-label="Filtrar '+key+'">'+items.map(([id,name])=>'<button type="button" data-comp-filter="'+key+'" data-value="'+id+'" aria-pressed="'+(state[key]===id)+'" class="'+(state[key]===id?'chosen':'')+'">'+name+'</button>').join('')+'</div>';
const note=(s)=>'<div class="comp-note">'+s+'</div>';
const header=(title,sub)=>'<div class="comp-heading"><div><h2>'+title+'</h2><p>'+sub+'</p></div><div class="comp-cut">Corte documental<br><b>15 DIC 2026</b></div></div>';
const bar=(r,max=100,formatter=pct,transform=n=>n)=>'<div class="comp-bar-row" title="'+r.name+': '+formatter(r.v)+'"><div class="comp-bar-label">'+(r.photo?img(r.photo):'')+'<span>'+r.name+'</span></div><div class="comp-track"><i style="--bar:'+Math.max(0,Math.min(100,transform(r.v)/max*100))+'%;--color:'+r.color+'"></i></div><strong>'+formatter(r.v)+'</strong></div>';
const bars=(rows,max=100,formatter=pct,transform)=>'<div class="comp-bars">'+rows.map(r=>bar(r,max,formatter,transform)).join('')+'</div>';
const hero=(value,label,color,sub='')=>'<div class="comp-kpi" style="--color:'+color+'"><div class="comp-kpi-value">'+value+'</div><b>'+label+'</b>'+(sub?'<span>'+sub+'</span>':'')+'</div>';
const portraitCard=(key,v,label)=>'<article class="comp-person" style="--color:'+P[key].color+'">'+img(key,'large')+'<div><strong>'+P[key].name+'</strong><small>'+label+'</small><div class="comp-person-number">'+pct(v)+'</div></div></article>';
const panel=(title,html,extra='')=>'<section class="comp-panel '+extra+'"><div class="comp-panel-title">'+title+'</div>'+html+'</section>';
const sourceLine=(s)=>'<div class="comp-source">'+s+' <button type="button" data-comp-jump="4">Consultar fuentes</button></div>';
function panorama(){
 const s=studies.find(x=>x.id===state.study)||studies[0];
 const options=controls('study',[...studies.map(x=>[x.id,x.name]),['all','Comparar estudios']]);
 if(state.study==='all')return header('Panorama electoral','Preferencia por partido o coalición según la pregunta de cada fuente')+options+
 '<div class="comp-compare">'+studies.map(x=>panel(x.name+' <small>'+x.type+'</small>',bars(x.rows,50)+note(x.date+' · '+x.ref))).join('')+'</div>'+note('Escalas iguales (0–50%). Las preguntas, fechas y muestras difieren: no se calcula promedio ni una tendencia común.');
 const ranked=[...s.rows].filter(r=>r.color!==C.neutral).sort((a,b)=>b.v-a.v);
 const mc=s.rows.find(r=>r.color===C.mc), lead=ranked[0];
 return header('Panorama electoral',s.id==='city'?'Presidencia de México · respuestas en Naucalpan':s.id==='pol'?'Preferencia por partido · Naucalpan':'Preferencia por partido o coalición · presidencia municipal de Naucalpan 2027')+options+'<div class="comp-content comp-grid-main"><div class="comp-panel comp-chart"><div class="comp-panel-title">'+s.name+' <small>'+s.date+'</small></div><p class="comp-question">'+s.desc+'</p>'+bars(s.rows,50)+'<div class="comp-axis"><span>0%</span><span>25%</span><span>50%</span></div></div><aside class="comp-side">'+hero(pct(lead.v),lead.name,lead.color,s.type)+ (mc?hero(pct(mc.v),'Movimiento Ciudadano',C.mc,'En esta medición'): '')+panel('Lectura de la fuente', '<p>'+s.method+'</p>')+'</aside></div>'+sourceLine(s.ref+' · '+s.date);
}
function perfiles(){
 let opts=controls('profile',[['careo','Con alianzas'],['sin','Sin alianzas'],['direct','Preferencia por persona'],['party','Internas por partido'],['imagen','Imagen y aprobación'],['pregon','El Pregón MX']]);
 let hdr=header('Competencia, perfiles y careos','Comparaciones entre posibles candidaturas y escenarios documentados');
 if(state.profile==='careo'){
  let start=0;const gradient=careo.map(r=>{const a=start;start+=r.v;return r.color+' '+a+'% '+start+'%'}).join(',');
  return hdr+opts+'<div class="comp-content comp-grid-careo"><div class="comp-person-stack">'+portraitCard('isaac',47.3,'Morena–PT–PVEM')+portraitCard('ru',21.6,'PAN–PRI')+portraitCard('sergio',11.9,'Movimiento Ciudadano')+'</div><section class="comp-panel comp-careo-chart"><div class="comp-panel-title">DATO.MX · Escenario 2 con alianzas</div><div class="comp-donut-area"><div class="comp-donut" style="--gradient:conic-gradient('+gradient+')" role="img" aria-label="Total de respuestas, 100 por ciento"><div><b>100%</b><small>respuestas</small></div></div><div class="comp-donut-legend">'+careo.map(r=>'<div><i style="--color:'+r.color+'"></i><span>'+r.name+'</span><b>'+pct(r.v)+'</b></div>').join('')+'</div></div>'+note('Careo hipotético, no candidaturas confirmadas. Incluye las respuestas sin preferencia.')+'</section></div>'+sourceLine('Investigación PM, p. 17 · DATO.MX, noviembre 2026');
 }
 if(state.profile==='sin'){
  const r=[row('Isaac Montoya',49.6,C.morena,'isaac'),row('Ru Abogado',14.2,C.pan,'ru'),row('Juan Olivas',10.9,C.mc),row('Víctor M. Navarro',6.0,C.pri),row('Ninguno',11.8,C.neutral),row('NS/NC',6.7,'#c3c8c5'),row('Otro',.9,C.other)];
  return hdr+opts+'<div class="comp-content comp-grid-main">'+panel('DATO.MX · Escenario 1 sin alianzas',bars(r,50),'comp-chart')+'<aside class="comp-side">'+hero('49.6%','Isaac Montoya',C.morena,'Morena-PT-PVEM')+panel('Sergio Mancilla','<p>Este escenario mide a Juan Olivas como perfil de MC. No presenta una cifra para Sergio Mancilla.</p>')+'</aside></div>'+sourceLine('Investigación PM, p. 17 · Noviembre 2026 · Los porcentajes pueden diferir de 100% por redondeo.');
 }
 if(state.profile==='party'){
  return hdr+opts+controls('party',Object.keys(internal).map(x=>[x,x]))+'<div class="comp-content comp-grid-main">'+panel('RUBRUM · Preferencia interna del '+state.party,bars(internal[state.party],100),'comp-chart')+'<aside class="comp-side">'+hero(pct(Math.max(...internal[state.party].map(r=>r.v))),internal[state.party][0].name,internal[state.party][0].color,'Entre los perfiles de '+state.party)+panel('Pregunta', '<p>¿Quién debería ser el candidato de '+state.party+' para la presidencia municipal de Naucalpan?</p>')+'</aside></div>'+sourceLine('ALC-NAUCALPAN, pp. 3–7 · 11 ago 2026 · Preferencia interna, no intención de voto general.');
 }
 if(state.profile==='imagen'){
  return hdr+opts+'<div class="comp-content comp-grid-main">'+panel('Opinión sobre Isaac Montoya',bars([row('Positiva',58.4,C.morena),row('Negativa',24.9,C.other),row('NS/NC',16.6,C.neutral)],100)+note('Opinión neta publicada: +33 puntos.'))+'<aside class="comp-side">'+panel('Aprobación del gobierno municipal',bars([row('Aprueba',57.3,C.morena),row('Desaprueba',33,C.other),row('NS/NC',9.8,C.neutral)],100))+'</aside></div>'+sourceLine('Investigación PM, p. 1 · DATO.MX, noviembre 2026 · Redondeo de la fuente.');
 }
 const isOld=state.profile==='pregon',r=isOld?pregon:direct;
 return hdr+opts+'<div class="comp-content comp-grid-main">'+panel(isOld?'El Pregón MX · 20 ago 2026':'DATO.MX · Preferencia por persona',bars(r,50),'comp-chart')+'<aside class="comp-side">'+hero(pct(r[0].v),r[0].name,r[0].color,isOld?'Careo publicado el 31 de agosto':'Perfil con mayor porcentaje de los mostrados')+panel(isOld?'Referencia histórica':'Alcance', '<p>'+(isOld?'358 encuestas telefónicas CATI. Respuesta voluntaria. Se muestran los tres perfiles citados por el medio.':'Selección de categorías legibles de la captura; hay perfiles adicionales en el material. No confundir con un careo hipotético.')+'</p>')+'</aside></div>'+sourceLine(isOld?'El Pregón MX · levantamiento del 20 de agosto de 2026.':'Investigación PM, pp. 2 y 16 · DATO.MX / Orozco Sablah, noviembre 2026');
}
function mc(){
 const hdr=header('Movimiento Ciudadano','Preferencia interna y modelo de probabilidad de triunfo');
 const opts=controls('mc',[['model','Modelo DATO.MX'],['aug','RUBRUM · Agosto'],['feb','RUBRUM · Febrero']]);
 const sergio=panel('Sergio Mancilla Zayas','<div class="comp-sergio">'+img('sergio','large')+'<div><strong>Sin dato</strong><p>Su nombre no figura en esta medición específica; ausencia de dato no equivale a 0%.</p></div></div>');
 if(state.mc==='model')return hdr+opts+'<div class="comp-content comp-grid-main"><section class="comp-panel comp-model"><div class="comp-panel-title">Modelo DATO.MX <small>dos métricas distintas</small></div><div class="comp-key"><span><i style="--color:'+C.mc+'"></i>Probabilidad de triunfo</span><span><i style="--color:#ffd0a1"></i>Intención de voto</span></div>'+mcModel.map(r=>'<div title="Intervalo 95% de intención: '+r[3]+'%" class="comp-model-row"><div>'+r[0]+'</div><div><div class="comp-track"><i style="--bar:'+r[1]/50*100+'%;--color:'+C.mc+'"></i></div><div class="comp-track thin"><i style="--bar:'+r[2]/50*100+'%;--color:#e3a76c"></i></div></div><strong>'+pct(r[1])+'<small>'+pct(r[2])+'</small></strong></div>').join('')+'<div class="comp-axis"><span>0%</span><span>25%</span><span>50%</span></div></section><aside class="comp-side">'+sergio+hero('30.8%','Esther Tapia Vázquez',C.mc,'Probabilidad estimada de triunfo')+note('El modelo incluye a David Parra como MC. Su ubicación depende de la medición y no confirma afiliación actual.')+'</aside></div>'+sourceLine('Investigación PM, p. 19 · Modelo capturado al 15 dic 2026; no es una encuesta nueva.');
 const aug=state.mc==='aug',rows=aug?[row('Esther Tapia',50,C.mc),row('Erick Beller',50,'#d46c08')]:[row('David Parra',38.2,C.mc,'parra'),row('Otro',61.8,C.neutral)];
 return hdr+opts+'<div class="comp-content comp-grid-main">'+panel('RUBRUM · '+(aug?'11 ago':'19 feb')+' 2026',bars(rows,100),'comp-chart')+'<aside class="comp-side">'+sergio+panel('Interpretación','<p>Preferencia sobre posibles perfiles de Movimiento Ciudadano en esa fecha. Comparar con el modelo DATO.MX requiere distinguir preguntas y fechas.</p>')+'</aside></div>'+sourceLine(aug?'ALC-NAUCALPAN, p. 6 · Encuesta telefónica automatizada.':'Investigación PM, p. 9 · RUBRUM, febrero 2026.');
}
function social(){
 const hdr=header('Presencia en redes sociales','Seguidores de los cuatro perfiles · cifras visibles en sus cuentas públicas');
 const opts=controls('net',[['all','Comparativo completo'],...Object.entries(platforms)]);
 const active=state.net==='all'?'facebook':state.net;
 if(state.net==='all')return hdr+opts+'<div class="comp-panel comp-table-wrap"><table class="comp-table"><thead><tr><th>Perfil</th>'+Object.keys(platforms).map(k=>'<th>'+platforms[k]+'</th>').join('')+'</tr></thead><tbody>'+Object.entries(rrss).map(([id,v])=>'<tr><th>'+img(id)+'<span>'+P[id].name+'</span></th>'+Object.keys(platforms).map(k=>'<td title="'+full(v[k])+'">'+fmtCount(v[k])+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'+note('Las cifras abreviadas de las plataformas son aproximadas; “Sin registro” corresponde al TikTok de Sergio. Los me gusta de TikTok son acumulados, no seguidores.')+sourceLine('Investigación RRSS, pp. 1–4 · Capturas del 15 dic 2026.');
 const data=Object.entries(rrss).map(([id,v])=>({name:P[id].name,v:v[active],color:P[id].color,photo:id})).sort((a,b)=>(b.v??-1)-(a.v??-1));
 const m=Math.max(...data.map(r=>r.v??0)),log=state.scale==='log';
 const trans=log?v=>Math.log10(1+v):v=>v;const upper=trans(m);
 return hdr+opts+'<div class="comp-rr-cards">'+data.map(r=>'<article class="comp-rr-person" style="--color:'+r.color+'">'+img(r.photo,'large')+'<div><small>'+r.name+'</small><strong title="'+full(r.v)+'">'+fmtCount(r.v)+'</strong></div></article>').join('')+'</div><div class="comp-content comp-grid-main comp-rr-grid">'+panel(platforms[active]+' '+(active==='likes'?'· me gusta acumulados':'· seguidores')+'<small>'+controls('scale',[['linear','Lineal'],['log','Logarítmica']])+'</small>',bars(data.filter(r=>r.v!==null),upper,fmtCount,trans)+(data.some(r=>r.v===null)?note('El material consultado no identifica una cuenta de TikTok de Sergio.'): '')+note(log?'Escala logarítmica · útil para visualizar diferencias de varios órdenes de magnitud.':'Escala lineal · la longitud representa la cifra absoluta.'))+'<aside class="comp-side">'+panel('Cómo leer estas cifras','<p>Los seguidores pueden pertenecer a cualquier lugar y repetirse entre plataformas. No equivalen a alcance local, simpatía electoral ni intención de voto.</p>')+'</aside></div>'+sourceLine('Investigación RRSS, pp. 1–4 · 15 dic 2026 · Fotografías: capturas de perfiles públicos.');
}
function sources(){
 const s=sourceList.find(s=>s[0]===state.source)||sourceList[0];
 return header('Fuentes y metodología','Inventario de la investigación pública recopilada hasta el 15 de diciembre de 2026')+'<div class="comp-content comp-sources-grid"><div class="comp-source-list">'+sourceList.map(r=>'<button type="button" data-comp-filter="source" data-value="'+r[0]+'" aria-pressed="'+(r[0]===s[0])+'" class="'+(r[0]===s[0]?'chosen':'')+'"><strong>'+r[1]+'</strong><small>'+r[2]+'</small><span>›</span></button>').join('')+'</div><div class="comp-side">'+panel(s[1],'<p class="comp-question">'+s[2]+'</p><p>'+s[3]+'</p>','comp-source-detail')+panel('Archivos de referencia','<p>Investigación PM Naucalpan 2027 · 15 dic<br>Investigación de redes sociales · 15 dic<br>RUBRUM · Alcaldía Naucalpan · 12 ago</p>')+note('Lectura independiente de cada fuente. No combinar encuestas con modelos, preguntas de distinto alcance o métricas de redes sociales.')+'</div></div>';
}
const views=[panorama,perfiles,mc,social,sources];
function render(){
 root.querySelectorAll('[data-comp-tab]').forEach((b,i)=>{b.setAttribute('aria-selected',String(i===state.tab));b.tabIndex=i===state.tab?0:-1;b.classList.toggle('chosen',i===state.tab)});
 const view=root.querySelector('.comp-view');view.innerHTML=views[state.tab]();view.setAttribute('aria-label',labels[state.tab]);view.scrollTop=0;
 root.querySelectorAll('[data-comp-step]').forEach(b=>{const next=state.tab+Number(b.dataset.compStep);b.disabled=next<0||next>=names.length;});
 const ft=document.querySelector('#slide-title');if(document.querySelector('#s02').classList.contains('active'))ft.textContent='Competencia · '+(state.tab+1)+'/5';
}
function select(i){state.tab=Math.max(0,Math.min(4,i));render()}
root.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.compStep!==undefined){window.competition.step(Number(b.dataset.compStep));return}
 if(b.dataset.compTab!==undefined){select(+b.dataset.compTab);return}
 if(b.dataset.compJump!==undefined){
 state.source=state.tab===0?(state.study==='all'?'dato':state.study):state.tab===1?({pregon:'pregon',party:'rubrum',careo:'orozco',sin:'orozco'}[state.profile]||'dato'):state.tab===2?(state.mc==='model'?'modelo':'rubrum'):'rrss';
 select(+b.dataset.compJump);return}
 const k=b.dataset.compFilter;if(k&&Object.hasOwn(state,k)){state[k]=b.dataset.value;render(); const replacement=root.querySelector('[data-comp-filter="'+k+'"][data-value="'+b.dataset.value+'"]');replacement?.focus({preventScroll:true});}
});
root.querySelector('.comp-tabs').addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();e.stopPropagation();select(e.key==='Home'?0:e.key==='End'?4:(state.tab+(e.key==='ArrowRight'?1:4))%5);root.querySelector('[data-comp-tab="'+state.tab+'"]').focus()});
window.competition={step(dir){const i=state.tab+dir;if(i<0||i>=names.length)return false;select(i);return true},activate(previous){select(previous===1?0:state.tab)}};
document.addEventListener('deck:render',e=>{if(e.detail.slide===2&&e.detail.previous!==2)window.competition.activate(e.detail.previous)});
root.querySelector('.comp-tabs').innerHTML=names.map((name,i)=>'<button type="button" data-comp-tab="'+i+'" role="tab" aria-controls="comp-view" title="'+name+'"><span>0'+(i+1)+'</span><b>'+short[i]+'</b></button>').join('');
render();
})();
