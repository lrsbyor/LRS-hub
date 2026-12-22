import {ACTIONS,statusLabel,parseAssignedProjects} from './my-projects-model.mjs';
const $=id=>document.getElementById(id),status=$('my-status'),list=$('my-cards'),view=$('my-results'),login=$('my-sign-in'),refresh=$('my-refresh');
const api=window.LRSTechAccess,site='https://lrs-tech.vercel.app';
const el=(tag,text)=>{const e=document.createElement(tag);if(typeof text==='string')e.textContent=text;return e;};
const fmt=new Intl.DateTimeFormat('es-US',{dateStyle:'short',timeStyle:'short',timeZone:'America/New_York'});
const day=new Intl.DateTimeFormat('es-US',{dateStyle:'long',timeZone:'UTC'});
let epoch=0,actor=null,observed=null,loading=false;
function clear(message,{loginAllowed=false}={}){
 epoch++;actor=null;loading=false;list.replaceChildren();view.hidden=true;refresh.hidden=true;login.hidden=!loginAllowed;status.textContent=message;
}
function fault(state){
 if(state==='SIGN_IN'){clear('Inicia sesión con tu correo de trabajo verificado.',{loginAllowed:true});return;}
 if(state==='SESSION_CHANGED'){clear('La sesión cambió. Vuelve a comprobar el acceso.',{loginAllowed:true});return;}
 if(state==='DENIED'){clear('Tu cuenta aún no está autorizada para ver visitas asignadas.');return;}
 clear('No se pudo verificar el módulo. Intenta de nuevo desde LRS Tech Hub.');
}
function paint(x){
 list.replaceChildren();
 if(x.state==='STALE'){view.hidden=true;status.textContent='La fuente de proyectos no tiene una lectura reciente comprobada. No mostramos datos antiguos como si fueran actuales.';return;}
 const n=x.projects.length;
 status.textContent=n?'Fuente verificada: '+fmt.format(new Date(x.readAt))+' ET'+(x.more?' · Mostrando las 100 visitas más recientes.':''):'No tienes visitas asignadas en el período publicado.';
 for(const p of x.projects){
  const li=el('li'),head=el('header');
  head.append(el('h3',ACTIONS[p.action]),el('strong',statusLabel(p.status)));
  li.append(head,el('p',p.client+' · '+p.caseName),el('p',p.address),el('small',day.format(new Date(p.day+'T00:00:00Z'))+' · '+p.zone+' · '+(p.slots.length===2&&p.slots.includes('TP')&&p.slots.includes('TA1')?'Principal y ayudante':p.slots.map(s=>({TP:'Principal',TA1:'Ayudante',TA2:'Ayudante 2'})[s]).join(', '))));
  list.append(li);
 }
 view.hidden=n===0;
}
async function pull(){
 if(!actor||loading)return;
 const bound=actor,t=++epoch;loading=true;refresh.disabled=true;
 let x;try{x=await api.assignedProjects(bound)}catch{x=null;}
 if(t!==epoch||actor!==bound)return;
 loading=false;refresh.disabled=false;
 if(x?.state!=='READY'){fault(x?.state);return;}
 const parsed=parseAssignedProjects(x.data);if(!parsed){fault('UNAVAILABLE');return;}
 paint(parsed);
}
async function init(){
 if(location.origin!==site||!api){clear('Disponible solo en el Tech Hub autorizado.');return;}
 const t=++epoch;
 let s;
 try{s=await api.projectSession();}catch{s=null;}
 if(t!==epoch)return;
 if(s?.state!=='READY'){fault(s?.state);return;}
 if(observed&&observed!==s.id){fault('SESSION_CHANGED');return;}
 actor=s.id;observed=s.id;refresh.hidden=false;login.hidden=true;await pull();
}
login.addEventListener('click',()=>void api?.open({purpose:'projects'}));
refresh.addEventListener('click',()=>void pull());
if(api&&location.origin===site){
 await api.observeProjectsSession((event,id)=>{
  if(event==='SIGNED_OUT'||event==='USER_UPDATED'){observed=null;fault('SESSION_CHANGED');return;}
  const prior=actor??observed;
  if(prior&&prior!==id)fault('SESSION_CHANGED');
  observed=id;
 });
 addEventListener('pagehide',()=>clear('Verificando tu cuenta…'));
 addEventListener('pageshow',ev=>{if(ev.persisted)void init()});
 const refreshVisible=()=>{if(document.visibilityState==='visible'&&!view.hidden&&!loading)void pull();};
 setInterval(refreshVisible,120000);
 document.addEventListener('visibilitychange',refreshVisible);
}
await init();
