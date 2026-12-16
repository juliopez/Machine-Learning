'use strict';
(()=>{
const REPO='https://github.com/juliopez/Machine-Learning';
const RAW='https://raw.githubusercontent.com/juliopez/Machine-Learning/main/';
const PROD='https://juliopez.github.io/Machine-Learning/';
const COLAB='https://colab.research.google.com/github/juliopez/Machine-Learning/blob/main/';
const PDF_PARTS={modulo:2,worker:6};
const SECTIONS={
teoria:['Teoría','Comprende los conceptos y argumentos detrás de cada modelo.','book'],
presentaciones:['Presentaciones','Apóyate en diapositivas para repasar, enseñar o profundizar.','screen'],
notebooks:['Notebooks','Experimenta con Python en Google Colab, desde datos hasta aplicaciones.','code'],
simuladores:['Simuladores','Cambia parámetros, observa las respuestas y pon a prueba tus intuiciones.','network'],
datasets:['Datasets','Explora conjuntos de práctica junto con sus guías y diccionarios.','data'],
proyectos:['Proyectos','Ve cómo un modelo se integra en una aplicación que se puede usar.','cube']};
const TOPICS=['Fundamentos','Datos','Redes neuronales','Evaluación y optimización','Aplicaciones'];
const ICONS={book:'<path d="M4 5h6a3 3 0 0 1 3 3v11a4 4 0 0 0-3-2H4zm16 0h-4a3 3 0 0 0-3 3v11a4 4 0 0 1 3-2h4z"/>',screen:'<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M12 17v4m-4 0h8m-8-8 3-3 2 2 3-4"/>',code:'<path d="m8 6-5 6 5 6m8-12 5 6-5 6m-2-14-4 16"/>',network:'<path d="m5 5 7 7m-7 7 7-7m0 0 7-7m-7 7 7 7"/><circle cx="5" cy="5" r="2"/><circle cx="5" cy="19" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="5" r="2"/><circle cx="19" cy="19" r="2"/>',data:'<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v12c0 4 16 4 16 0V6M4 12c0 4 16 4 16 0"/>',cube:'<path d="m12 3 8 4v10l-8 4-8-4V7zm-8 4 8 4 8-4m-8 4v10"/>'};
const main=document.getElementById('principal'), theme=document.getElementById('theme');
const catalog=window.ML_CONTENT.catalog;let docs={},docsState='idle',docsPromise;
function loadDocuments(){
 if(docsPromise)return docsPromise;
 docsState='loading';
 const get=window.ML_PACKED?Promise.resolve():new Promise((resolve,reject)=>{const el=document.createElement('script');el.src='portal/lecturas.js';el.onload=resolve;el.onerror=reject;document.head.append(el)});
 docsPromise=get.then(async()=>{const bytes=Uint8Array.from(atob(window.ML_PACKED),c=>c.charCodeAt(0));const decoded=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));docs=JSON.parse(await new Response(decoded).text());docsState='ready'}).catch(()=>{docsState='error'});
 return docsPromise;
}
// Keep existing share links stable when the simulator catalogue adds or reorders entries.
const simulatorIds=['simuladores/Simulador_Redes_Neuronales.html','simuladores/Simulador_CNN.html','simuladores/Simulador_Laboratorio_Optimizacion_CNN.html','ml-visual-lab/index.html','simuladores/La-proxima-palabra.html'];
const simId=p=>simulatorIds.includes(p)?String(simulatorIds.indexOf(p)+1):'ruta-'+encodeURIComponent(p).replaceAll('%','~');
const items=Object.keys(SECTIONS).flatMap(sec=>(catalog[sec]||[]).map((e,i)=>({...e,sec,i,id:sec+'-'+(sec==='simuladores'?simId(e.path):i+1)})));
const byId=new Map(items.map(e=>[e.id,e]));
const docItems=new Map(items.flatMap(e=>[e.documentation?[e.documentation,e]:null,e.path.endsWith('.md')?[e.path,e]:null].filter(Boolean)));
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const enc=p=>p.split('/').map(encodeURIComponent).join('/');
const source=p=>REPO+(p.endsWith('/')?'/tree/main/':'/blob/main/')+enc(p);
const simulator=p=>location.protocol==='file:'?PROD+enc(p):enc(p);
const icon=k=>'<span class="pict" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round">'+ICONS[k]+'</svg></span>';
const button=(label,url,kind='')=>'<a class="btn '+kind+'" href="'+esc(url)+'">'+esc(label)+'</a>';
const read=(e,k='')=>'#leer/'+e.id+(k?'/'+k:'');
function topic(e){
 const s=norm(e.title+' '+e.path);
 if(/deploy|despliegue|aplicaci|operacion|onnx|inferenc|implementa|clasificador/.test(s))return TOPICS[4];
 if(/validaci|optimiz|metricas|evaluaci|generaliza|overfitting|entrenamiento de redes/.test(s))return TOPICS[3];
 if(/neuron|cnn|clasificacion multiclase|deep learning|lstm|gan|transfer learn|autoencoder/.test(s))return TOPICS[2];
 if(e.sec==='datasets'||/dato|nivelacion|eda|etiquetado|augmentation/.test(s))return TOPICS[1];
 return TOPICS[0];
}
items.forEach(e=>e.topic=topic(e));
let generation=0, pdfTask, objectUrl;
function svg(){
 const xs=[55,177,296,417], ys=[[89,161,233],[63,126,195,258],[89,161,233],[118,205]];
 const lines=ys.slice(0,-1).flatMap((ns,k)=>ns.flatMap((y,i)=>ys[k+1].map((v,j)=>'<path class="'+((i+j+k)%4===0?'active':'inactive')+'" d="M'+xs[k]+' '+y+' C'+(xs[k]+50)+' '+y+' '+(xs[k+1]-50)+' '+v+' '+xs[k+1]+' '+v+'"/>'))).join('');
 const nodes=ys.map((ns,j)=>ns.map((n,i)=>'<circle cx="'+xs[j]+'" cy="'+n+'" r="11" class="circle"/>'+((i+j)%2===0?'<circle cx="'+xs[j]+'" cy="'+n+'" r="5" fill="currentColor" class="pulse"/>':'')).join('')).join('');
 return '<figure class="hero-graphic"><div class="plot-top"><span>MAPA DE SEÑAL</span><span>ENTRADA → SALIDA</span></div><svg class="topology" viewBox="0 0 468 312" role="img" aria-label="Red neuronal esquemática con cuatro capas conectadas"><defs><pattern id="grid" width="19" height="19" patternUnits="userSpaceOnUse"><path class="mesh" d="M19 0H0v19" fill="none" stroke-width=".6"/></pattern></defs><rect width="468" height="312" fill="url(#grid)"/><g fill="none" stroke-width="1.25">'+lines+'</g><g>'+nodes+'</g><g fill="currentColor" opacity=".85" font-family="monospace" font-size="9" letter-spacing="2"><text x="38" y="293">DATOS</text><text x="169" y="293">TRANSFORMACIÓN</text><text x="387" y="293">SALIDA</text></g></svg><figcaption class="plot-foot"><span>RED NEURONAL · ESQUEMA</span><b>● SEÑAL ACTIVA</b></figcaption></figure>';
}
function home(){
 const tiles=Object.entries(SECTIONS).map(([id,[label,desc,im]])=>'<a class="tile" href="#'+id+'"><div class="tile-top">'+icon(im)+'<span>'+catalog[id].length+' recursos</span></div><h3>'+label+'</h3><p>'+desc+'</p><div class="tile-foot"><span>Explorar</span><span aria-hidden="true">↗</span></div></a>').join('');
 const steps=[['01','Entiende el método','Compara tipos de aprendizaje y aprende qué problema resuelve cada enfoque.','#leer/teoria-1','Leer la introducción'],['02','Prueba una idea','Manipula un modelo y observa cómo reacciona a los cambios.','#leer/simuladores-4','Abrir ML Visual Lab'],['03','Llévala a código','Explora un conjunto de datos o abre un cuaderno que puedas ejecutar.','#notebooks','Ver notebooks']].map(([n,t,d,l,a])=>'<article class="step"><span class="micro">PASO '+n+'</span><h3>'+t+'</h3><p>'+d+'</p><a href="'+l+'">'+a+' →</a></article>').join('');
 main.innerHTML='<section class="hero"><div><p class="eyebrow"><span class="spark"></span> RECURSO EDUCATIVO ABIERTO</p><h1>Machine <em>Learning</em></h1><p class="lede">Comprende los modelos, explóralos con simuladores y ponlos a trabajar en Python. De los fundamentos al despliegue.</p><div class="actions">'+button('Empezar por la ruta ↓','#ruta','primary')+button('Explorar biblioteca →','#explorar')+'</div></div>'+svg()+'</section><aside class="strip"><strong>Dr. Julio López Núñez</strong><span>Machine Learning · Deep Learning · MLOps</span><span class="micro">'+items.length+' RECURSOS EN LA BIBLIOTECA</span></aside><section class="spaced" aria-labelledby="biblioteca"><div class="blockhead"><p class="eyebrow">01 / BIBLIOTECA</p><h2 id="biblioteca">Elige cómo aprender</h2><p>Estudia un concepto, abre un cuaderno o pasa directo a experimentar.</p></div><div class="tilegrid">'+tiles+'</div></section><section class="spaced" id="ruta" tabindex="-1"><div class="blockhead"><p class="eyebrow">02 / PRIMER RECORRIDO</p><h2>De la idea a la práctica</h2><p>Tres pasos para empezar. Puedes cambiar el orden según lo que ya sabes.</p></div><div class="pathgrid">'+steps+'</div></section><div class="banner"><div><span class="micro">LABORATORIO INTERACTIVO</span><h2>ML Visual Lab</h2><p>Compara algoritmos y visualiza cómo aprenden los modelos.</p></div>'+button('Entrar al laboratorio →','#leer/simuladores-4','primary')+'</div>';
}
function heading(title,desc,trail=''){
 return '<header class="sectionhead"><p class="crumb"><a href="#inicio">Inicio</a>'+trail+'</p><h1>'+esc(title)+'</h1><p>'+esc(desc)+'</p></header>';
}
function card(e){
 const feature=e.path==='ml-visual-lab/index.html';
 let actions='';
 if(e.sec==='teoria'||e.sec==='proyectos')actions=button(e.sec==='teoria'?'Leer en el portal':'Ver proyecto',read(e),'primary')+button('Original ↗',source(e.path));
 if(e.sec==='presentaciones')actions=button('Ver presentación',read(e),'primary')+button('Archivo PDF',RAW+enc(e.path));
 if(e.sec==='notebooks')actions=button('Abrir en Colab ↗',COLAB+enc(e.path),'primary')+button('Descargar',RAW+enc(e.path))+button('Original ↗',source(e.path));
 if(e.sec==='datasets'){
  if(e.documentation)actions+=button('Diccionario o guía',read(e,'guia'),'primary');
  actions+=button(e.path.endsWith('/')?'Archivos ↗':'Descargar CSV',e.path.endsWith('/')?source(e.path):RAW+enc(e.path));
 }
 if(e.sec==='simuladores')actions=button(feature?'Entrar a ML Visual Lab':'Abrir simulador',read(e),'primary')+button('Pantalla completa ↗',simulator(e.path));
 return '<article class="card '+(feature?'featured':'')+'"><div class="card-meta">'+icon(SECTIONS[e.sec][2])+'<span>'+SECTIONS[e.sec][0]+'</span><span class="pill">· '+esc(e.topic)+'</span></div><h2>'+esc(e.title)+'</h2><p>'+esc(e.description)+'</p><div class="actions">'+actions+'</div></article>';
}
function list(sec){
 const all=sec==='explorar', label=all?'Explorar recursos':SECTIONS[sec][0], desc=all?'Busca por palabra o filtra por tema entre las seis secciones.':SECTIONS[sec][1];
 const set=all?items:items.filter(e=>e.sec===sec);
 const options=TOPICS.filter(t=>set.some(e=>e.topic===t)).map(t=>'<option>'+esc(t)+'</option>').join('');
 main.innerHTML=heading(label,desc,' <span aria-hidden="true">/</span> '+label)+'<form class="filters" role="search"><label>Buscar '+(all?'en la biblioteca':'en esta sección')+'<input id="query" type="search" autocomplete="off" placeholder="Ej. CNN, métricas, ONNX"></label><label>Tema<select id="topic"><option value="">Todos los temas</option>'+options+'</select></label><button class="btn" type="reset">Limpiar filtros</button></form><p class="results" role="status"></p><div class="cards"></div>';
 const q=document.getElementById('query'),t=document.getElementById('topic'),f=main.querySelector('form'),result=main.querySelector('.results'),grid=main.querySelector('.cards');
 const paint=()=>{
  const terms=norm(q.value.trim()).split(/\s+/).filter(Boolean);
  const visible=set.filter(e=>(!t.value||e.topic===t.value)&&terms.every(w=>norm(e.title+' '+e.description+' '+e.topic+' '+SECTIONS[e.sec][0]).includes(w)));
  if(sec==='simuladores')visible.sort((x,y)=>Number(y.id==='simuladores-4')-Number(x.id==='simuladores-4'));
  result.textContent=visible.length===1?'1 recurso encontrado':visible.length+' recursos encontrados';
  grid.innerHTML=visible.length?visible.map(card).join(''):'<p class="empty">No hay coincidencias. Prueba con otra palabra o limpia los filtros.</p>';
 };
 f.addEventListener('submit',e=>e.preventDefault());f.addEventListener('reset',()=>requestAnimationFrame(paint));
 q.addEventListener('input',paint);t.addEventListener('change',paint);paint();
 if(all)q.focus({preventScroll:true});
}
function safeLink(value,path,image=false){
 if(!value)return null;
 if(value.startsWith('#'))return image?null:value;
 let u;try{u=new URL(value,RAW+enc(path))}catch{return null};
 if(!['https:','http:'].includes(u.protocol))return null;
 let docPath;
 try{
  if(u.href.startsWith(RAW))docPath=decodeURIComponent(u.pathname.split('/').slice(4).join('/'));
  if(u.href.startsWith(REPO+'/blob/main/'))docPath=decodeURIComponent(u.pathname.split('/').slice(5).join('/'));
 }catch{}
 if(!image&&docPath&&Object.hasOwn(docs,docPath)){
  const item=docItems.get(docPath);
  return item?read(item,docPath===item.documentation?'guia':'')+(u.hash?'?ancla='+encodeURIComponent(u.hash.slice(1)):''):'#documento/'+encodeURIComponent(docPath)+(u.hash?'?ancla='+encodeURIComponent(u.hash.slice(1)):'');
 }
 if(!image&&u.href.startsWith(RAW)&&u.pathname.endsWith('/'))return source(docPath||'');
 return u.href;
}
const ALLOW=new Set('P H1 H2 H3 H4 H5 H6 UL OL LI STRONG EM DEL S CODE PRE BLOCKQUOTE A IMG TABLE THEAD TBODY TR TH TD HR BR SUP SUB SPAN DIV DL DT DD DETAILS SUMMARY KBD'.split(' '));
function markdown(path, parent, anchor){
 const md=docs[path];
 if(md===undefined){parent.textContent='La lectura integrada no está disponible. Usa el enlace al original.';return;}
 const parts=[];
 const src=md.split(/(^\s*\x60{3,}[\s\S]*?^\s*\x60{3,}[^\n]*$|^\s*~{3,}[\s\S]*?^\s*~{3,}[^\n]*$|\x60+[^\x60\n]+\x60+)/gm)
  .map((s,i)=>i%2?s:s.replace(/\$\$([\s\S]+?)\$\$|\\\[([\s\S]+?)\\\]|\\\(([^\n]+?)\\\)/g,(_,a,b,c)=>{
     const k=parts.push([a??b??c,c===undefined])-1;return 'ZZMLFORMULA'+k+'ZZ';
   })).join('');
 const tmp=document.createElement('template');
 tmp.innerHTML=window.marked.parse(src,{gfm:true});
 for(const el of [...tmp.content.querySelectorAll('*')]){
  if(!ALLOW.has(el.tagName)){el.remove();continue;}
  const href=el.getAttribute('href'),src=el.getAttribute('src'),alt=el.getAttribute('alt'),start=el.getAttribute('start'),isTask=el.tagName==='LI'&&el.querySelector('input[type=checkbox]');
  if(isTask)el.prepend(document.createTextNode(isTask.hasAttribute('checked')?'✓ ':'☐ '));
  for(const a of [...el.attributes])el.removeAttribute(a.name);
  if(el.tagName==='A'){const dest=safeLink(href,path);if(dest)el.setAttribute('href',dest);}
  if(el.tagName==='IMG'){const dest=safeLink(src,path,true);if(!dest){el.remove();continue;}el.src=dest;el.alt=alt||'';el.loading='lazy';el.decoding='async';}
  if(el.tagName==='OL'&&/^\d+$/.test(start||''))el.start=Number(start);
 }
 parent.append(tmp.content);
 const used=new Set();
 parent.querySelectorAll('h1,h2,h3,h4,h5,h6').forEach(e=>{let n=norm(e.textContent).replace(/[^\p{L}\p{N}\s_-]/gu,'').trim().replace(/\s+/g,'-')||'apartado';let key=n,k=1;while(used.has(key))key=n+'-'+k++;used.add(key);e.id=key});
 parent.querySelectorAll('th').forEach(e=>e.scope='col');
 parent.querySelectorAll('table').forEach(e=>{const w=document.createElement('div');w.className='table-scroll';w.tabIndex=0;w.setAttribute('role','region');w.setAttribute('aria-label','Tabla desplazable');e.before(w);w.append(e)});
 parent.querySelectorAll('pre').forEach(e=>e.tabIndex=0);
 parent.addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;const h=a.getAttribute('href');if(h?.startsWith('#')&&!h.startsWith('#leer/')&&!h.startsWith('#documento/')){const x=document.getElementById(decodeAnchor(h.slice(1)));if(x){e.preventDefault();x.tabIndex=-1;x.focus({preventScroll:true});x.scrollIntoView();}}});
 if(parts.length) renderMath(parent,parts);
 if(anchor) requestAnimationFrame(()=>document.getElementById(anchor)?.scrollIntoView());
}
function decodeAnchor(s){try{return decodeURIComponent(s)}catch{return s}}
let katexLoad;
function renderMath(parent,parts){
 const walker=document.createTreeWalker(parent,NodeFilter.SHOW_TEXT);let n,nodes=[];
 while((n=walker.nextNode()))if(n.data.includes('ZZMLFORMULA'))nodes.push(n);
 const targets=[];
 for(const node of nodes){
  const frag=document.createDocumentFragment();
  node.data.split(/(ZZMLFORMULA\d+ZZ)/).forEach(t=>{
   const key=t.match(/^ZZMLFORMULA(\d+)ZZ$/);
   if(!key){frag.append(t);return;}
   const [tex,block]=parts[Number(key[1])];const span=document.createElement('span');if(block){span.className='math-block';span.style.display='block';span.tabIndex=0;}
   span.textContent=tex;frag.append(span);targets.push([span,tex,block]);
  });node.replaceWith(frag);
 }
 if(!katexLoad){
  const css=document.createElement('link');css.rel='stylesheet';css.href='https://cdn.jsdelivr.net/npm/katex@0.16.22/dist/katex.min.css';document.head.append(css);
  katexLoad=new Promise((res,rej)=>{const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/katex@0.16.22/dist/katex.min.js';s.onload=res;s.onerror=rej;document.head.append(s)});
 }
 katexLoad.then(()=>targets.forEach(([t,tex,block])=>window.katex.render(tex,t,{displayMode:block,throwOnError:false,trust:false,strict:'ignore',maxExpand:500}))).catch(()=>{});
}
function reader(e,mode,anchor){
 const isDoc=mode==='guia'||e.path.endsWith('.md'), isPDF=e.path.endsWith('.pdf'), isSim=e.sec==='simuladores', path=mode==='guia'?e.documentation:e.path;
 const sec=e.sec, title=e.title+(mode==='guia'?' · Diccionario o guía':'');
 main.innerHTML='<div class="reading">'+heading(title,e.description,' <span aria-hidden="true">/</span> <a href="#'+sec+'">'+SECTIONS[sec][0]+'</a>')+'<div class="actions">'+button('← Volver a '+SECTIONS[sec][0],'#'+sec)+(isPDF?button('Descargar PDF',RAW+enc(path),'primary')+button('Archivo original ↗',source(path)):isSim?button('Abrir a pantalla completa ↗',simulator(path),'primary'):button('Original ↗',source(path))+button('Descargar documento',RAW+enc(path)))+'</div><div id="resource"></div></div>';
 const area=document.getElementById('resource');
 if(isDoc){
  area.className='document prose';markdown(path,area,anchor);
  if(e.sec==='proyectos'&&e.path.includes('clasificador-imagenes')){
   const p=document.createElement('p');p.innerHTML=button('Ver código y modelo ONNX ↗',REPO+'/tree/main/proyectos/clasificador-imagenes');area.append(p);
  }
 }else if(isPDF) pdf(area,path,generation);
 else if(isSim){const frame=document.createElement('iframe');frame.className='simframe';frame.title=e.title;frame.src=simulator(path);frame.setAttribute('allow','fullscreen');frame.addEventListener('load',()=>{
   try{const dest=frame.contentWindow.location;const landing=new URL('simuladores.html',location.href);
    if(dest.origin===landing.origin&&dest.pathname===landing.pathname)location.hash='#simuladores';
   }catch{/* In the portable preview, the embedded page is cross-origin. */}
  });area.append(frame);}
}
let pdfModule,pdfWorkerUrl;
async function loadPdfModules(){
 const blobs=await Promise.all(Object.entries(PDF_PARTS).map(async ([name,count])=>{
  const keys=Array.from({length:count},(_,i)=>name+'-'+i);
  await Promise.all(keys.map(id=>window.ML_PDF_PARTS?.[id]?Promise.resolve():new Promise((res,rej)=>{
   const el=document.createElement('script');el.src='portal/pdf/'+id+'.js';el.onload=res;el.onerror=rej;document.head.append(el);
  })));
  const bytes=Uint8Array.from(atob(keys.map(k=>window.ML_PDF_PARTS[k]).join('')),c=>c.charCodeAt(0));
  const raw=await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  return URL.createObjectURL(new Blob([raw],{type:'application/javascript'}));
 }));
 try{const lib=await import(blobs[0]);pdfWorkerUrl=blobs[1];return lib;}
 finally{URL.revokeObjectURL(blobs[0]);}
}
async function pdf(area,path,token){
 const url=RAW+enc(path);
 area.className='pdfbox';
 area.innerHTML='<div class="pdfbar" role="group" aria-label="Páginas de la presentación"><button class="btn" id="pdf-back" disabled>← Anterior</button><span id="pdf-page">—</span><button class="btn" id="pdf-next" disabled>Siguiente →</button></div><p class="pdf-status" role="status">Cargando presentación…</p><figure><canvas hidden role="img" aria-label="Diapositiva de la presentación"></canvas></figure>';
 const st=area.querySelector('.pdf-status'),c=area.querySelector('canvas'),back=area.querySelector('#pdf-back'),next=area.querySelector('#pdf-next'),label=area.querySelector('#pdf-page');
 const timer=new Promise((_,reject)=>setTimeout(()=>reject(Error('Tiempo de espera del lector')),12000));
 try{
  pdfModule=pdfModule||loadPdfModules().catch(err=>{pdfModule=null;throw err});
  const lib=await Promise.race([pdfModule,timer]);if(token!==generation)return;
  lib.GlobalWorkerOptions.workerSrc=pdfWorkerUrl;
  const task=lib.getDocument({url,isEvalSupported:false,disableFontFace:false,verbosity:0});pdfTask=task;
  const doc=await Promise.race([task.promise,timer]);if(token!==generation)return;
  let i=1,busy=false;
  const render=async()=>{
   if(busy||token!==generation)return;
   busy=true;back.disabled=next.disabled=true;
   try{
    const page=await doc.getPage(i);if(token!==generation)return;
    const wide=page.getViewport({scale:1}).width;
    const view=page.getViewport({scale:Math.min(2.4,Math.max(320,area.clientWidth-24)*Math.min(devicePixelRatio||1,1.75)/wide)});
    c.width=view.width;c.height=view.height;
    await page.render({canvasContext:c.getContext('2d'),viewport:view}).promise;
    c.hidden=false;c.setAttribute('aria-label','Página '+i+' de '+doc.numPages);label.textContent=i+' / '+doc.numPages;st.textContent='Página '+i+' de '+doc.numPages;
   }catch{if(token===generation)st.textContent='No pude mostrar la página. El PDF original sigue disponible.';}
   finally{busy=false;back.disabled=i<=1;next.disabled=i>=doc.numPages;}
  };
  back.onclick=()=>{if(i>1&&!busy){i--;render()}};next.onclick=()=>{if(i<doc.numPages&&!busy){i++;render()}};await render();
 }catch{
  if(token!==generation)return;
  area.querySelector('.pdfbar').hidden=true;st.textContent='El lector no está disponible. Puedes abrir o descargar el PDF original.';
  if(matchMedia('(min-width:800px)').matches && navigator.pdfViewerEnabled){
   try{
    const res=await fetch(url);if(!res.ok)throw Error();
    const blob=new Blob([await res.arrayBuffer()],{type:'application/pdf'});if(token!==generation)return;
    objectUrl=URL.createObjectURL(blob);const frame=document.createElement('iframe');frame.className='simframe';frame.title='Lector PDF del navegador';frame.src=objectUrl;area.append(frame);st.textContent='Vista con el lector PDF de tu navegador.';
   }catch{}
  }
 }
}
function setTheme(value){document.documentElement.dataset.theme=value;theme.textContent=value==='dark'?'☀':'☾';theme.setAttribute('aria-label',value==='dark'?'Activar modo claro':'Activar modo oscuro');try{localStorage.setItem('ml-portal-theme',value)}catch{}}
theme.addEventListener('click',()=>setTheme(document.documentElement.dataset.theme==='dark'?'light':'dark'));setTheme(document.documentElement.dataset.theme);
function route(initial=false){
 generation++;if(pdfTask){pdfTask.destroy().catch(()=>{});pdfTask=null;}if(objectUrl){URL.revokeObjectURL(objectUrl);objectUrl=null;}
 const legacy=new URLSearchParams(location.search).get('seccion');
 const pathname=location.pathname.split('/').pop();
 let [key,opt='']=location.hash.slice(1).split('?');
 if(!key)key=Object.hasOwn(SECTIONS,legacy)?legacy:pathname==='simuladores.html'?'simuladores':'inicio';
 let sec=key;
 const itemForRead=key.startsWith('leer/')?byId.get(key.split('/')[1]):null;
 if((key.startsWith('documento/')||itemForRead?.path.endsWith('.md')||(itemForRead?.documentation&&key.endsWith('/guia')))&&!['ready','error'].includes(docsState)){
  const run=generation;main.innerHTML='<p class="sectionhead" role="status">Cargando lectura…</p>';
  loadDocuments().then(()=>{if(generation===run)route(initial)});return;
 }
 if(key.startsWith('leer/')){
  const [_,id,mode]=key.split('/'),e=byId.get(id);
  if(e){sec=e.sec;reader(e,mode==='guia'&&e.documentation?'guia':'',new URLSearchParams(opt).get('ancla'));document.title=e.title+' · Machine Learning';}
  else{list('explorar');sec='explorar';}
 }else if(key.startsWith('documento/')){
  const path=decodeAnchor(key.slice(10));
  if(Object.hasOwn(docs,path)){
   sec=path.startsWith('datasets/')?'datasets':path.startsWith('proyectos/')?'proyectos':path.startsWith('notebooks/')?'notebooks':'teoria';
   reader({sec,path,title:path.split('/').pop().replace(/\.md$/,'').replaceAll('_',' '),description:'Documento de consulta'},'',new URLSearchParams(opt).get('ancla'));
  }else list('explorar');
 }else if(key==='explorar'||Object.hasOwn(SECTIONS,key)){
  list(key);document.title=(key==='explorar'?'Explorar recursos':SECTIONS[key][0])+' · Machine Learning';
 }else{
  home();sec='inicio';document.title='Machine Learning · Aula abierta';
 }
 document.querySelectorAll('.nav a').forEach(a=>{if(a.hash==='#'+sec)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
 if(key==='ruta')requestAnimationFrame(()=>{const e=document.getElementById('ruta');e.scrollIntoView();e.focus({preventScroll:true})});
 else if(!new URLSearchParams(opt).has('ancla')){window.scrollTo(0,0);if(!initial&&sec!=='explorar')main.focus({preventScroll:true});}
}
window.addEventListener('hashchange',()=>route());
document.querySelector('.skip').addEventListener('click',e=>{e.preventDefault();main.focus();main.scrollIntoView()});
route(true);
})();
