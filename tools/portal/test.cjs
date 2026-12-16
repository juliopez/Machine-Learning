const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'../..'), url=process.env.ML_URL||'http://127.0.0.1:8891/', shots=process.env.ML_SHOTS||'';
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.ML_CHROME,args:['--no-sandbox']});
 try{
  for(const setup of [{width:1440,height:1050},{width:768,height:1024},{width:390,height:844},{width:320,height:740}]){
   const p=await browser.newPage({viewport:setup,reducedMotion:'reduce',colorScheme:'dark'});
   const errors=[];p.on('pageerror',e=>errors.push(e.message));
   await p.route('https://raw.githubusercontent.com/juliopez/Machine-Learning/main/**',async r=>{
    const rel=decodeURIComponent(new URL(r.request().url()).pathname.split('/').slice(4).join('/')), file=path.resolve(root,rel);
    if(file.startsWith(root+path.sep)&&fs.existsSync(file)&&fs.statSync(file).isFile())await r.fulfill({path:file,headers:{'access-control-allow-origin':'*'}});
    else await r.continue();
   });
   p.setDefaultTimeout(8500);
   const main=p.locator('main'), w=setup.width;
   const fit=async()=>assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),w);
   const take=async n=>{if(shots&&[1440,390].includes(w))await p.screenshot({path:path.join(shots,w+'-'+n+'.png'),fullPage:false,animations:'disabled'})};
   await p.goto(url);await main.getByRole('heading',{name:/machine learning/i}).waitFor();assert.equal(await main.locator('.tile').count(),6);await fit();await take('inicio');
   const skip=p.locator('.skip');await skip.focus();await p.keyboard.press('Enter');assert.equal(await p.evaluate(()=>document.activeElement.id),'principal');
   await p.getByRole('link',{name:/empezar por la ruta/i}).click();await p.waitForFunction(()=>document.activeElement.id==='ruta');assert.equal(await main.locator('.step').count(),3);
   for(const [sec,n] of Object.entries({teoria:19,presentaciones:20,notebooks:10,simuladores:5,datasets:5,proyectos:1})){
    await p.locator('.nav a[href="#'+sec+'"]').click();await p.waitForFunction(n=>document.querySelectorAll('.card').length===n,n);
    await fit();assert.equal(await p.locator('.nav [aria-current="page"]').count(),1);await take(sec);
   }
   await p.locator('.search-link').click();const q=p.locator('#query');
   await q.fill('metricas');await p.waitForFunction(()=>[...document.querySelectorAll('.card h2')].some(e=>e.textContent.includes('Métricas para la Evaluación de Modelos')));
   assert((await main.innerText()).includes('Métricas para la Evaluación de Modelos'));
   await q.fill('sin coincidencia 1234');await main.locator('.empty').waitFor();
   await p.getByRole('button',{name:'Limpiar filtros'}).click();await p.waitForFunction(()=>document.querySelectorAll('.card').length===60);
   await p.locator('#topic').selectOption('Datos');assert((await p.locator('.card').count())<59);
   await p.goto(url+'#leer/datasets-1/guia');
   await p.locator('.prose table').first().waitFor();await fit();assert((await p.locator('.prose th').count())>0);await take('diccionario');
   await p.goto(url+'#leer/teoria-8');await p.locator('.prose table').first().waitFor();await fit();assert.equal(await p.locator('.prose th').first().getAttribute('scope'),'col');
   await p.goto(url+'#leer/teoria-8');await p.locator('.prose img').first().waitFor();await p.locator('.prose img').evaluateAll(es=>es.forEach(e=>e.loading='eager'));await p.waitForFunction(()=>[...document.querySelectorAll('.prose img')].every(i=>i.complete&&i.naturalWidth>0));await fit();
   await p.goto(url+'#leer/teoria-6');await p.locator('.prose pre').first().waitFor();await fit();
   await p.goto(url+'#notebooks');await p.getByRole('link',{name:/abrir en colab/i}).first().waitFor();assert.match(await p.getByRole('link',{name:/abrir en colab/i}).first().getAttribute('href'),/colab\.research\.google\.com\/github\/juliopez\/Machine-Learning\/blob\/main\/notebooks\//);
   await p.goto(url+'recursos.html?seccion=datasets');await p.locator('.card').nth(4).waitFor();
   await p.goto(url+'simuladores.html');await p.getByText('ML Visual Lab',{exact:true}).waitFor();
   if(w===1440||w===390){
    await p.goto(url+'#leer/simuladores-4');await p.waitForFunction(()=>document.querySelector('iframe')?.contentDocument?.title?.includes('ML Visual Lab'));await fit();
    for(let i=1;i<=3;i++){await p.goto(url+'#leer/simuladores-'+i);await p.waitForFunction(()=>{const d=document.querySelector('iframe')?.contentDocument;return d&&d.readyState==='complete'&&d.title&&d.location.href.includes('Simulador_')});}
    await p.goto(url+'#leer/simuladores-5');
    const nextWord=p.frameLocator('iframe');await nextWord.locator('#draw').click();
    await p.waitForFunction(()=>!!document.querySelector('iframe').contentDocument.querySelector('#blank').textContent);
    await nextWord.locator('a[href*="simuladores.html"]').click();
    await p.waitForFunction(()=>document.querySelectorAll('.card').length===5);
    await p.goto(url+'#leer/presentaciones-1');await p.locator('canvas:not([hidden])').waitFor({timeout:16000});
    assert.match(await p.locator('#pdf-page').innerText(),/^1 \//);
    await p.getByRole('button',{name:/siguiente/i}).click();await p.waitForFunction(()=>document.querySelector('#pdf-page')?.textContent.startsWith('2 /'));
    await fit();await take('lector-pdf');
   }
   await p.goto(url);await p.getByRole('button',{name:'Activar modo claro'}).click();assert.equal(await p.locator('html').getAttribute('data-theme'),'light');
   await p.reload();assert.equal(await p.locator('html').getAttribute('data-theme'),'light');await fit();await take('inicio-claro');
   assert.deepEqual(errors,[],JSON.stringify(errors));console.log(JSON.stringify({width:w,sections:6,resources:60,errors:errors.length}));await p.close();
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
