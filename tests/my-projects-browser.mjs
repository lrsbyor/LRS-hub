import {chromium} from 'playwright-core';
import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
const read=p=>readFile(new URL('../'+p,import.meta.url),'utf8');
const files={};for(const f of ['my-projects.html','my-projects-model.mjs','my-projects-ui.mjs','my-projects.css','tech-access.js'])files['/'+f]=await read(f);
const origin='https://lrs-tech.vercel.app';
files['/tech-access-config.js']=`window.LRSTechConfig={enabled:true,origin:'${origin}',url:'https://fixture.invalid',key:'fixture-not-a-key'};`;
const id=n=>'55000000-0000-4000-8000-'+String(n).padStart(12,'0'),me=id(91),other=id(92);
const record={activityId:id(1),caseId:id(2),action:'TARP_DETACH',status:'PENDING',day:'2026-12-22',caseName:'Roof',client:'Fixture customer',address:'1 Fixture Road',zone:'Roof',slots:['TP','TA1']};
const response={state:'READY',readAt:new Date().toISOString(),more:false,projects:[record,{...record,activityId:id(3),action:'TARP_RESET',slots:['TA1']}]};
files['/npm/@supabase/supabase-js@2.118.0']=`window.supabase={createClient(){const watchers=[];return {
 auth:{getSession:async()=>({data:{session:{}}}),getUser:async()=>window.fake('user'),onAuthStateChange(f){watchers.push(f);window.authChange=(id)=>watchers.forEach(fn=>fn('SIGNED_IN',{user:{id}}));return {data:{subscription:{unsubscribe(){}}}};}},
 rpc:(name,args)=>window.fake(name,args)
 }}};`;
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BIN||'/usr/bin/google-chrome',args:['--no-sandbox','--disable-dev-shm-usage','--disable-gpu']});
try{
 for(const width of [390,1440]){
  let meUser=me,rate=true,projects=true,stale=false,delay=null,reads=0;
  const p=await browser.newPage({viewport:{width,height:840}});p.setDefaultTimeout(4000);
  await p.route('**/*',r=>{const path=new URL(r.request().url()).pathname;return r.fulfill({contentType:path.endsWith('.css')?'text/css':path.endsWith('.html')?'text/html':'text/javascript',body:files[path]??''})});
  await p.exposeFunction('fake',async(name,args)=>{
   if(name==='user')return {data:{user:{id:meUser,email_confirmed_at:'2026-12-22'}}};
   if(name==='lrs_workspace_my_access')return {data:{active:true,permissions:[rate?'tech.rates.read':null,projects?'tech.projects.read':null].filter(Boolean)}};
   if(name==='lrs_tech_my_projects_r2'){
    reads++;assert.equal(args.p_actor_id,meUser);
    if(delay){const saved=delay;delay=null;await saved;}
    return {data:stale?{state:'STALE',readAt:null,more:false,projects:[]}:response};
   }
   throw Error('Unexpected RPC');
  });
  const url=origin+'/my-projects.html';
  await p.goto(url);
  await p.getByText('Retirar lona',{exact:true}).waitFor();
  assert.equal(await p.locator('#my-cards li').count(),2);
  await p.getByText('Reinstalar lona',{exact:true}).waitFor();
  const cards=p.locator('#my-cards li');
  const dual=cards.filter({hasText:'Retirar lona'});
  const assistantOnly=cards.filter({hasText:'Reinstalar lona'});
  assert.equal(await dual.count(),1);
  assert.equal(await assistantOnly.count(),1);
  assert.equal(await cards.filter({hasText:'1 Fixture Road'}).count(),2);
  assert.match(await dual.innerText(),/Principal y ayudante/);
  assert.doesNotMatch(await assistantOnly.innerText(),/Principal/);
  assert.match(await assistantOnly.innerText(),/Ayudante/);
  assert.doesNotMatch(await dual.innerText(),/\bTP\b|\bTA1\b|\$|\bpago\b/i);
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
  assert.equal(await p.evaluate(()=>window.LRSTechAccess.isAuthorized()),true);
  stale=true;await p.getByRole('button',{name:'Actualizar'}).click();await p.getByText('La fuente de proyectos no tiene una lectura reciente comprobada.',{exact:false}).waitFor();
  assert.equal(await p.locator('#my-cards li').count(),0);
  stale=false;await p.getByRole('button',{name:'Actualizar'}).click();await p.getByText('Retirar lona',{exact:true}).waitFor();
  let resolve;delay=new Promise(r=>{resolve=r});const before=reads;
  await p.getByRole('button',{name:'Actualizar'}).click();
  for(let i=0;i<50&&reads===before;i++)await new Promise(r=>setTimeout(r,10));
  assert.equal(reads,before+1);
  meUser=other;await p.evaluate(x=>window.authChange(x),other);resolve();
  await p.getByText('La sesión cambió.',{exact:false}).waitFor();
  assert.equal(await p.locator('#my-cards li').count(),0);
  // Silent cookie/principal change without a Supabase auth event while the
  // database response for the former account is still pending.
  meUser=me;await p.goto(url);await p.getByText('Retirar lona',{exact:true}).waitFor();
  let releaseSilent;delay=new Promise(r=>{releaseSilent=r});const count=reads;
  await p.getByRole('button',{name:'Actualizar'}).click();
  for(let i=0;i<50&&reads===count;i++)await new Promise(r=>setTimeout(r,10));
  assert.equal(reads,count+1);
  meUser=other;releaseSilent();
  await p.getByText('La sesión cambió.',{exact:false}).waitFor();
  assert.equal(await p.locator('#my-cards li').count(),0);
  projects=false;const last=reads;await p.goto(url);await p.getByText('Tu cuenta aún no está autorizada',{exact:false}).waitFor();
  assert.equal(reads,last);assert.equal(await p.evaluate(()=>window.LRSTechAccess.isAuthorized()),true);
  console.log(width+'px: separate activities, stale denied, identity-race cleared, rates permission unchanged, no unrelated external calls.');
  await p.close();
 }
}finally{await browser.close();}
