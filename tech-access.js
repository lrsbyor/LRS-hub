(()=>{'use strict';
const conf=window.LRSTechConfig;
const es=()=>!document.documentElement.lang.toLowerCase().startsWith('en');
const t=(a,b)=>es()?a:b;
let sdkPromise,currentRead,ctx;
const storageKey='lrs.tech.auth.session';const verifierKey=storageKey+'-code-verifier';const sessionStore={getItem(k){if(k!==verifierKey)return sessionStorage.getItem(k);try{const x=JSON.parse(localStorage.getItem(k)||'null');if(x&&Date.now()-x.ts>=0&&Date.now()-x.ts<=600000)return x.value;localStorage.removeItem(k)}catch{}return null},setItem(k,v){if(k!==verifierKey){sessionStorage.setItem(k,v);return}localStorage.setItem(k,JSON.stringify({ts:Date.now(),value:v}))},removeItem(k){(k===verifierKey?localStorage:sessionStorage).removeItem(k)}};
const text=(tag,value)=>{const e=document.createElement(tag);e.textContent=value;return e};
function client(){if(!conf?.enabled||location.origin!==conf.origin)return Promise.reject(Error('access unavailable'));if(!sdkPromise)sdkPromise=new Promise((resolve,reject)=>{const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.118.0';s.crossOrigin='anonymous';s.referrerPolicy='no-referrer';s.onload=()=>{try{resolve(window.supabase.createClient(conf.url,conf.key,{auth:{flowType:'pkce',storage:sessionStore,storageKey,autoRefreshToken:true,persistSession:true,detectSessionInUrl:true}}))}catch(e){reject(e)}};s.onerror=()=>reject(Error('access unavailable'));document.head.append(s)});return sdkPromise}
async function authorized(){try{const c=await client();const {data:{session}}=await c.auth.getSession();if(!session)return false;const {data:{user},error}=await c.auth.getUser();if(error||!user)return false;const {data:access,error:permission}=await c.rpc('lrs_workspace_my_access');if(permission||!access?.active||!access.permissions?.includes('tech.rates.read'))return false;ctx={client:c,user};return true}catch{return false}}
async function catalog(){if(currentRead)return currentRead;currentRead=(async()=>{if(!await authorized())throw Error('not authorized');const {data,error}=await ctx.client.from('lrs_tech_rate_catalog').select('payload,updated_at').eq('id','current').single();if(error||!data?.payload?.table?.rows||!Array.isArray(data.payload.roster))throw Error('catalog unavailable');return data})();try{return await currentRead}finally{currentRead=null}}
// Assignment lookups reuse the exact-origin client/session without exposing credentials.
async function projectsPrincipal(c){
 try{
  const {data:{user}={},error}=await c.auth.getUser();
  if(error||!user?.email_confirmed_at||typeof user.id!=='string')return {state:'SIGN_IN'};
  const {data,error:denied}=await c.rpc('lrs_workspace_my_access');
  if(denied)return {state:'UNAVAILABLE'};
  return data?.active&&Array.isArray(data.permissions)&&data.permissions.includes('tech.projects.read')?{state:'READY',id:user.id}:{state:'DENIED'};
 }catch{return {state:'UNAVAILABLE'};}
}
async function projectSession(){try{return await projectsPrincipal(await client());}catch{return {state:'UNAVAILABLE'};}}
async function observeProjectsSession(check){
 if(typeof check!=='function')return ()=>{};
 try {
  const c=await client();
  const result=c.auth.onAuthStateChange((event,session)=>{
   if(['SIGNED_IN','SIGNED_OUT','INITIAL_SESSION','TOKEN_REFRESHED','USER_UPDATED'].includes(event))check(event,session?.user?.id??null);
  });
  return ()=>result?.data?.subscription?.unsubscribe?.();
 }catch{return ()=>{};}
}
async function assignedProjects(expectedActor){
 try{
  const c=await client(),active=await projectsPrincipal(c);
  if(active.state!=='READY')return {state:active.state};
  if(typeof expectedActor!=='string'||expectedActor!==active.id)return {state:'SESSION_CHANGED'};
  const {data,error}=await c.rpc('lrs_tech_my_projects_r2',{p_actor_id:active.id});
  if(error)return {state:error.code==='42501'?'DENIED':'UNAVAILABLE'};
  const current=await projectsPrincipal(c);
  if(current.state!=='READY')return {state:current.state};
  if(current.id!==expectedActor)return {state:'SESSION_CHANGED'};
  return {state:'READY',data};
 }catch{return {state:'UNAVAILABLE'};}
}
let dialog;
async function open(options){const project=options?.purpose==='projects';const back=project?'/my-projects.html':'/';const admitted=async c=>{if(!project)return authorized();const applicant=await projectsPrincipal(c);return applicant.state==='READY';};if(!dialog){dialog=document.createElement('dialog');dialog.style.cssText='border:1px solid var(--line,#c9d7da);border-radius:22px;background:var(--panel,#fff);color:var(--ink,#102541);max-width:min(390px,calc(100% - 30px));padding:24px;box-shadow:0 12px 50px #001b4660';document.body.append(dialog)}dialog.replaceChildren();const title=text('h2',t('Acceso técnico','Technician access'));const intro=text('p',project?t('Inicia sesión con tu cuenta autorizada para ver tus visitas.','Sign in with your approved account to see your visits.'):t('Inicia sesión con tu cuenta autorizada de LRS para consultar las tarifas vigentes y la lista de técnicos.','Sign in with your approved LRS account to retrieve current rates and technicians.'));const msg=text('p','');msg.setAttribute('role','status');const email=document.createElement('input');email.type='email';email.autocomplete='email';email.required=true;email.placeholder=t('Correo de trabajo','Work email');email.style.cssText='width:100%;padding:13px;margin:10px 0;border-radius:12px;border:1px solid #b6c5d1;font:inherit;color:inherit;background:transparent';const button=text('button',t('Enviar código de acceso','Send sign-in code'));button.className='btn';const close=text('button',t('Cerrar','Close'));close.className='btn';close.onclick=()=>dialog.close();const register=text('a',t('Solicitar cuenta en Workspace','Request an account in Workspace'));register.href='https://lrs-workspace.vercel.app/';register.target='_blank';register.rel='noopener noreferrer';register.style.display='block';register.style.marginTop='12px';button.onclick=async()=>{if(!email.reportValidity())return;button.disabled=true;try{const c=await client();const {error}=await c.auth.signInWithOtp({email:email.value.trim(),options:{shouldCreateUser:false,emailRedirectTo:conf.origin+'/'}});msg.textContent=error?(error.status===429?t('Límite temporal de envíos. Espera antes de volver a solicitar.','Temporary email rate limit. Wait before trying again.'):t('No se pudo enviar el código. Verifica tu cuenta autorizada.','Could not send code. Check your approved account.')):t('Revisa el correo e introduce el código.','Check your email and enter the code.')}catch{msg.textContent=t('Conexión no disponible.','Connection unavailable.')}finally{setTimeout(()=>button.disabled=false,60000)}};const code=document.createElement('input');code.type='text';code.inputMode='numeric';code.autocomplete='one-time-code';code.placeholder=t('Código de verificación','Verification code');code.style.cssText=email.style.cssText;const verify=text('button',t('Verificar','Verify'));verify.className='btn';verify.onclick=async()=>{if(!email.reportValidity()||!/^\d{6,10}$/.test(code.value.trim())){msg.textContent=t('Introduce tu correo y el código recibido.','Enter your email and the code you received.');return}verify.disabled=true;try{const c=await client();const {error}=await c.auth.verifyOtp({email:email.value.trim(),token:code.value.trim(),type:'email'});if(error){msg.textContent=t('Código inválido o vencido.','Invalid or expired code.');return}if(!await admitted(c)){await c.auth.signOut({scope:'local'});msg.textContent=project?t('Tu cuenta aún no tiene acceso a Mis proyectos.','Your account does not yet have access to My projects.'):t('Tu cuenta aún no tiene permiso para consultar tarifas.','Your account does not yet have permission to view rates.');return}location.replace(conf.origin+back)}catch{msg.textContent=t('No se pudo verificar el código.','Could not verify your code.')}finally{verify.disabled=false}};dialog.append(title,intro,email,button,code,verify,close,register,msg);if(!dialog.open)dialog.showModal();if(await (project?projectSession().then(s=>s.state==='READY'):authorized())){email.hidden=true;button.hidden=true;code.hidden=true;verify.hidden=true;msg.textContent=t('Sesión autorizada.','Authorized session.');const logout=text('button',t('Cerrar sesión','Sign out'));logout.className='btn';logout.onclick=async()=>{await (project?await client():ctx.client).auth.signOut({scope:'local'});location.replace(conf.origin+back)};dialog.append(logout)}}
window.LRSTechAccess=Object.freeze({catalog,isAuthorized:authorized,open,projectSession,observeProjectsSession,assignedProjects});
document.addEventListener('DOMContentLoaded',()=>{const badge=document.getElementById('lrs-rate-badge');if(!badge)return;const access=text('button',t('Acceso','Access'));access.type='button';access.className='lrs-rate-badge';access.setAttribute('aria-label',t('Acceso técnico autorizado','Authorized technician access'));access.addEventListener('click',open);badge.insertAdjacentElement('afterend',access);authorized().then(ok=>{if(ok)access.textContent=t('Cuenta','Account')});projectSession().then(p=>{if(p.state!=='READY')return;const link=text('a',t('Mis proyectos','My projects'));link.className='lrs-rate-badge';link.href='/my-projects.html';access.insertAdjacentElement('afterend',link)})});
})();