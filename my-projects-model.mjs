export const ACTIONS=Object.freeze({MITIGATION:'Mitigación',REMEDIATION:'Remediación',INSPECTION:'Inspección',FIRE:'Incendio',PICKUP:'Retiro de equipos',TARP_DETACH:'Retirar lona',TARP_RESET:'Reinstalar lona',TARP_REMOVE:'Retiro definitivo de lona',TARP_ADJUSTMENT:'Ajustar lona'});
const statuses=Object.freeze({'PENDING':'Pendiente','IN PROGRESS':'En proceso','REALIZADO':'Realizado','COMPLETED':'Completado'});
const uuid=v=>typeof v==='string'&&/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(v);
const date=v=>typeof v==='string'&&/^\d{4}-\d\d-\d\d$/.test(v)&&Number.isFinite(Date.parse(v))&&new Date(v+'T00:00:00Z').toISOString().slice(0,10)===v;
const at=v=>typeof v==='string'&&/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z$/.test(v)&&Number.isFinite(Date.parse(v));
const exact=(v,keys)=>v&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).length===keys.length&&keys.every(k=>Object.hasOwn(v,k));
const fields=['activityId','caseId','action','status','day','caseName','client','address','zone','slots'];
const string=(v,n)=>typeof v==='string'&&v.trim()&&v.length<=n;
export const statusLabel=status=>statuses[status]??'Sin estado';
export function parseAssignedProjects(x){
 if(!exact(x,['state','readAt','more','projects'])||typeof x.more!=='boolean'||!Array.isArray(x.projects)||x.projects.length>100)return null;
 if(x.state==='STALE')return x.readAt===null&&!x.more&&!x.projects.length?x:null;
 if(x.state!=='READY'||!at(x.readAt))return null;
 const ids=new Set();
 for(const p of x.projects){
  if(!exact(p,fields)||!uuid(p.activityId)||!uuid(p.caseId)||ids.has(p.activityId)||!date(p.day)||!Object.hasOwn(ACTIONS,p.action)||!Object.hasOwn(statuses,p.status)||!['caseName','client','address','zone'].every(k=>string(p[k],k==='zone'?120:350))||
    !Array.isArray(p.slots)||!p.slots.length||p.slots.length>3||p.slots.some(r=>!['TP','TA1','TA2'].includes(r))||new Set(p.slots).size!==p.slots.length)return null;
  ids.add(p.activityId);
 }
 return x;
}