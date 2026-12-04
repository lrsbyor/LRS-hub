import {mkdir,rm,readFile,writeFile,copyFile} from 'node:fs/promises';
const out='dist';
await rm(out,{force:true,recursive:true});await mkdir(out,{recursive:true});
const origin='https://lrs-tech.vercel.app';
const url=process.env.LRS_AUTH_URL||'',key=process.env.LRS_AUTH_PUBLISHABLE_KEY||'';
const enabled=Boolean(key.startsWith('sb_publishable_')&&/^https:\/\/[a-z0-9]+\.supabase\.co$/.test(url));
const raw=await readFile('index.html','utf8');
let h=raw;
function replaceOne(a,b){if(h.split(a).length!==2)throw Error('Expected one integration point: '+a.slice(0,80));h=h.replace(a,b)}
const begin=h.indexOf('  async function fetchCatalog() {'),end=h.indexOf('  function withPickupCards(rows)',begin);
if(begin<0||end<0)throw Error('Price engine not found');
h=h.slice(0,begin)+`  async function fetchCatalog() {const result=await window.LRSTechAccess.catalog();return {catalog:parseResponse(JSON.stringify(result.payload)),at:result.updated_at};}
`+h.slice(end);
const rb=h.indexOf(' async function read(col){'),re=h.indexOf(' function refresh(){',rb);
if(rb<0||re<0)throw Error('Roster engine not found');
h=h.slice(0,rb)+` async function read(col){const result=await window.LRSTechAccess.catalog();return result.payload.roster;}
`+h.slice(re);
replaceOne("const people=validNames(views.flat());","const people=[...new Set(views.flat().map(clean).filter(n=>n.length>0&&n.length<=60))];for(const person of people)approved.add(person);");
replaceOne('const all=[...new Set([...seen.map(canonical),...VERIFIED])].sort((a,b)=>a.localeCompare(b,"en"));','const all=[...new Set(live?seen:[...seen.map(canonical),...VERIFIED])].sort((a,b)=>a.localeCompare(b,"en"));');
replaceOne("try{localStorage.setItem(CFG_NAME,JSON.stringify({observed:people,at:roster.at}));}catch{}","/* Authorized roster retained in memory for this session only. */");
replaceOne("if(db)await tx(db,'readwrite',s=>s.put(val,'rates')).catch(()=>{});\n  else if(storage==='local')try{localStorage.setItem(KEY+'-rates',JSON.stringify(val));}catch{}","/* Authorized rates retained in memory for this session only. */");
replaceOne("document.getElementById('lrs-rate-badge')?.addEventListener('click',()=>refresh({force:true}));","document.getElementById('lrs-rate-badge')?.addEventListener('click',async()=>{if(await window.LRSTechAccess.isAuthorized())refresh({force:true});else window.LRSTechAccess.open();});");
replaceOne("window.LRSRoster=Object.freeze({get,refresh});","window.LRSRoster=Object.freeze({get,refresh});");
h=h.replace('<head>','<head><script src="tech-access-config.js"></script><script src="tech-access.js"></script>');
// The old GViz URLs are not used by the migrated app. Remove its source identifier in published output.
h=h.replaceAll('16aiCqkrqUmyrggcj20r67H6B-qmYofrPHk0auFbOe70','PRIVATE_SOURCE_DISABLED');
h=h.replace('<link rel="apple-touch-icon" href="./icon-192.png">','<link rel="apple-touch-icon" sizes="180x180" href="./apple-touch-icon.png"><link rel="icon" type="image/png" sizes="32x32" href="./favicon-32.png"><meta property="og:type" content="website"><meta property="og:title" content="LRS Tech Hub"><meta property="og:description" content="Technical academy, field tools and reports."><meta property="og:image" content="https://lrs-tech.vercel.app/og-tech-hub.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:url" content="https://lrs-tech.vercel.app/"><meta name="twitter:card" content="summary_large_image">');
await writeFile(out+'/index.html',h);
await writeFile(out+'/tech-access-config.js','window.LRSTechConfig='+JSON.stringify({origin,url:enabled?url:'',key:enabled?key:'',enabled})+';');
for(const f of ['tech-access.js','icon-192.png','icon-512.png','favicon-32.png','apple-touch-icon.png','og-tech-hub.png','manifest.webmanifest'])await copyFile(f,out+'/'+f);
const sw=await readFile('sw.js','utf8');await writeFile(out+'/sw.js',sw.replace('v31-mandy-mobile-20261203','v33-app-identity-20261204').replace("'./icon-512.png']","'./icon-512.png','./tech-access.js','./tech-access-config.js']"));
console.log('Tech Hub build: '+(enabled?'authorized catalog configured':'offline fallback; access configuration pending'));
