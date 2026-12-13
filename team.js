// Team (level 1-5, sirf approved) aur signup photo
let tmC=null,tmT=0;
async function tmLoad(){
if(tmC&&tmC.uid==UID&&Date.now()-tmT<60000)return tmC.L;
const uid=UID,L=[],seen=new Set([uid]);let ids=[uid];
for(let lv=1;lv<=5&&ids.length;lv++){
const qs=[];for(let i=0;i<ids.length;i+=30)qs.push(D.collection('team').where('refBy','in',ids.slice(i,i+30)).get());
ids=[];(await Promise.all(qs)).forEach(q=>q.docs.forEach(d=>{if(!seen.has(d.id)){seen.add(d.id);ids.push(d.id);L.push({...d.data(),lv})}}))}
tmC={uid,L};tmT=Date.now();return L}
const tmCss=document.createElement('style');tmCss.textContent=`.tmh{border-radius:26px;padding:20px 18px;margin-bottom:14px;color:#fff;background:linear-gradient(135deg,#0d0419,#39057d 60%,#6617cd);box-shadow:0 14px 30px rgba(66,6,144,.3)}.tmh small{opacity:.75;font-size:13px}.tmc{font-size:30px;font-weight:800;letter-spacing:3px;margin:4px 0 16px}
.tmb{display:grid;grid-template-columns:1fr 1fr;gap:10px}.tmb button{display:flex;align-items:center;justify-content:center;gap:8px;border:0;border-radius:14px;padding:13px;font:700 14px inherit;background:#fff;color:#450698}.tmb button+button{background:#efe4fe;color:#450698}.tmb .ic{width:18px;height:18px}
.tms{display:grid;grid-template-columns:repeat(3,1fr);margin-bottom:14px;border-radius:20px;background:#fff;color:#1a1a1d;box-shadow:0 8px 22px rgba(53,5,115,.1);text-align:center}.tms div{padding:14px 4px;font-size:12px;color:#6f6f78}.tms div+div{border-left:1px solid #e6dfef}.tms b{display:block;font-size:24px;color:#5107b1}
.tmm{display:flex;align-items:center;gap:12px;padding:12px 0}.tmm+.tmm{border-top:1px solid #e6dfef}.tmm img,.tmm .av2{width:50px;height:50px;border-radius:50%;object-fit:cover;flex:none;border:2px solid #6617cd}.tmm .x{flex:1;min-width:0}.tmm b{display:block}.tmm em{font-style:normal;font-size:12px;font-weight:700;padding:5px 12px;border-radius:20px;background:#efe4fe;color:#5107b1;white-space:nowrap}`;document.head.appendChild(tmCss);
const tmStat=L=>{const d=L?L.filter(x=>x.lv==1).length:'…';return`<div class="tms"><div><b>${d}</b>Direct</div><div><b>${L?L.length-d:'…'}</b>Indirect</div><div><b>${L?L.length:'…'}</b>Total team</div></div>`};
async function tmDash(){const v=$('#v');if(!v)return;let e=$('#tms');if(!e){e=document.createElement('div');e.id='tms';const a=$('#lv');a?a.before(e):v.append(e)}
e.innerHTML=tmStat(tmC&&tmC.uid==UID?tmC.L:null);try{const L=await tmLoad();if(e.isConnected)e.innerHTML=tmStat(L)}catch(x){e.innerHTML=''}}
const tmGo=go;go=function(t,q){tmGo(t,q);if(t=='home')tmDash()};
team=function(){const link=location.origin+location.pathname+'?ref='+U.code;
$('#v').innerHTML=`<div class="tmh"><small>Your invite code</small><div class="tmc">${E(U.code)}</div><div class="tmb"><button id="cp">${I('copy')} Copy link</button><button id="wa">WhatsApp</button></div></div><div id="ts">${tmStat(null)}</div><div class="card"><h2 style="font-size:17px;margin-bottom:4px">My team</h2><p class="m" style="margin-bottom:6px">Level 1 to 5</p><div id="ml">Loading...</div></div>`;
$('#cp').onclick=()=>{navigator.clipboard.writeText(link);toast('Link copied')};$('#wa').onclick=()=>open('https://wa.me/?text='+encodeURIComponent('Join EarnPeak and earn: '+link));
tmLoad().then(L=>{if(tab!='team')return;$('#ts').innerHTML=tmStat(L);
$('#ml').innerHTML=L.map(x=>`<div class="tmm">${x.photo?`<img src="${E(x.photo)}" alt="">`:`<div class="av2">${E((x.name||'?')[0].toUpperCase())}</div>`}<div class="x"><b>${E(x.name)}</b><span class="m">Joined ${x.at&&x.at.toDate?x.at.toDate().toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'}):'-'}</span></div><em>Level ${x.lv}</em></div>`).join('')||'<p class="m">No approved members yet. Share your link to start your team.</p>'}).catch(()=>{const e=$('#ml');if(e)e.textContent='Could not load your team. Please try again.'})};
window.sPhoto='';
function pfUp(){sPhoto='';const n=$('#n');if(!n)return;const l=document.createElement('label');l.style.cssText='display:block;text-align:center;margin-bottom:12px;cursor:pointer';
l.innerHTML='<div id="sp" style="width:96px;height:96px;margin:0 auto 6px;border-radius:50%;border:2px dashed #6617cd;background:center/cover;display:grid;place-items:center;font-size:30px"><svg class="sv" viewBox="0 0 24 24"><path d="M3 8h4l2-3h6l2 3h4v12H3z"/><circle cx="12" cy="13" r="3.5"/></svg></div><b style="font-size:13px">Upload profile picture (required)</b><input type="file" accept="image/*" hidden>';
n.before(l);l.querySelector('input').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const m=await createImageBitmap(f),c=document.createElement('canvas'),z=Math.min(m.width,m.height);c.width=c.height=160;c.getContext('2d').drawImage(m,(m.width-z)/2,(m.height-z)/2,z,z,0,0,160,160);sPhoto=c.toDataURL('image/jpeg',.75);const p=l.querySelector('#sp');p.style.backgroundImage=`url(${sPhoto})`;p.textContent=''}catch(x){toast('Could not use this picture, choose another')}}}
