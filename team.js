// Team (level 1-5, sirf approved) aur signup photo
let tmC=null,tmT=0;
async function tmLoad(){
if(tmC&&tmC.uid==UID&&Date.now()-tmT<60000)return tmC.L;
const uid=UID,L=[],seen=new Set([uid]);let ids=[uid];
for(let lv=1;lv<=5&&ids.length;lv++){
const qs=[];for(let i=0;i<ids.length;i+=30)qs.push(D.collection('team').where('refBy','in',ids.slice(i,i+30)).get());
ids=[];(await Promise.all(qs)).forEach(q=>q.docs.forEach(d=>{if(!seen.has(d.id)){seen.add(d.id);ids.push(d.id);L.push({...d.data(),lv})}}))}
tmC={uid,L};tmT=Date.now();return L}
const tmStat=L=>{const d=L?L.filter(x=>x.lv==1).length:'…';return`<div class="row" style="margin-bottom:14px"><div class="wc">Direct<b>${d}</b></div><div class="wc">Indirect<b>${L?L.length-d:'…'}</b></div><div class="wc">Total team<b>${L?L.length:'…'}</b></div></div>`};
async function tmDash(){const v=$('#v');if(!v)return;let e=$('#tms');if(!e){e=document.createElement('div');e.id='tms';const a=$('#lv');a?a.before(e):v.append(e)}
e.innerHTML=tmStat(tmC&&tmC.uid==UID?tmC.L:null);try{const L=await tmLoad();if(e.isConnected)e.innerHTML=tmStat(L)}catch(x){e.innerHTML=''}}
const tmGo=go;go=function(t,q){tmGo(t,q);if(t=='home')tmDash()};
team=function(){const link=location.origin+location.pathname+'?ref='+U.code;
$('#v').innerHTML=`<div class="th"><span>Your team code</span><h1>${E(U.code)}</h1><div class="row"><button id="cp">${I('copy')} Copy link</button><button id="wa">WhatsApp</button></div></div><div id="ts">${tmStat(null)}</div><div class="card"><h2 style="font-size:17px;margin-bottom:8px">My team (Level 1 to 5)</h2><div id="ml">Loading...</div></div>`;
$('#cp').onclick=()=>{navigator.clipboard.writeText(link);toast('Link copied')};$('#wa').onclick=()=>open('https://wa.me/?text='+encodeURIComponent('Join EarnPeak and earn: '+link));
tmLoad().then(L=>{if(tab!='team')return;$('#ts').innerHTML=tmStat(L);
$('#ml').innerHTML=L.map(x=>`<div class="tx" style="align-items:center;gap:12px">${x.photo?`<img src="${E(x.photo)}" alt="" style="width:48px;height:48px;border-radius:50%;object-fit:cover">`:`<div class="av2">${E((x.name||'?')[0].toUpperCase())}</div>`}<div style="flex:1"><b>${E(x.name)}</b><br><span class="m">Joined ${x.at&&x.at.toDate?x.at.toDate().toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'}):'-'}</span></div><b class="gd">Level ${x.lv}</b></div>`).join('')||'<p class="m">Abhi koi approved member nahi.</p>'}).catch(()=>{const e=$('#ml');if(e)e.textContent='Team load nahi hui, dobara try karein.'})};
window.sPhoto='';
function pfUp(){sPhoto='';const n=$('#n');if(!n)return;const l=document.createElement('label');l.style.cssText='display:block;text-align:center;margin-bottom:12px;cursor:pointer';
l.innerHTML='<div id="sp" style="width:96px;height:96px;margin:0 auto 6px;border-radius:50%;border:2px dashed #e3101a;background:center/cover;display:grid;place-items:center;font-size:30px">📷</div><b style="font-size:13px">Profile picture upload karein (lazmi)</b><input type="file" accept="image/*" hidden>';
n.before(l);l.querySelector('input').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const m=await createImageBitmap(f),c=document.createElement('canvas'),z=Math.min(m.width,m.height);c.width=c.height=160;c.getContext('2d').drawImage(m,(m.width-z)/2,(m.height-z)/2,z,z,0,0,160,160);sPhoto=c.toDataURL('image/jpeg',.75);const p=l.querySelector('#sp');p.style.backgroundImage=`url(${sPhoto})`;p.textContent=''}catch(x){toast('Ye picture nahi chali, dusri chunein')}}}
