// Naya dashboard: tap hone wale boxes, quick actions, alag approved/pending lists
window.uF='';window.wF='';
document.head.insertAdjacentHTML('beforeend',`<style>.seg.vt{display:none!important}
.sb{transform:translateX(-105%)!important;transition:transform .3s;z-index:40}.sb.open{transform:none!important;box-shadow:0 0 40px rgba(40,10,90,.35)}
.mn{margin:0 auto!important;max-width:900px!important}.mb{display:inline-flex!important}.hl{display:block!important}
.dg{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:14px}.dc{border:0;border-radius:18px;padding:16px 14px;text-align:left;font:inherit;font-family:inherit;color:#fff;background:linear-gradient(135deg,#7c14f0,#4c0a9c);box-shadow:0 8px 18px rgba(76,29,149,.25);cursor:pointer;display:flex;gap:12px;align-items:center;min-width:0}.dc:active{transform:scale(.96)}.dc .ic{width:28px;height:28px;flex:none}.dc span{display:block;font-size:12px;opacity:.9}.dc b{font-size:21px;overflow-wrap:anywhere}
.qa{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}.qa button{border:1px solid #d9c6fb;border-radius:16px;background:#fff;color:#4c1d95;padding:12px 2px;font:600 11px inherit;font-family:inherit;display:flex;flex-direction:column;align-items:center;gap:6px}.qa .ic{width:24px;height:24px}</style>`);
AV.stats=async()=>{const C=n=>D.collection(n),st=s=>x=>x.data().status==s;
const [us,sb,wp,wa]=await Promise.all([C('users').get(),C('subs').where('status','==','pending').get(),C('withdraws').where('status','==','pending').get(),C('withdraws').where('status','==','approved').get()]);
if(ast!='stats')return;const sum=k=>us.docs.reduce((n,d)=>n+(d.data()[k]||0),0);
const card=(k,icon,label,val,u='',w='')=>`<button class="dc" data-go="${k}" data-uf="${u}" data-wf="${w}">${I(icon)}<div><span>${label}</span><b>${val}</b></div></button>`;
av(`<div class="dg">${card('users','team','Active Users',us.docs.filter(st('approved')).length,'approved')}${card('users','team','Pending Users',us.docs.filter(st('pending')).length,'pending')}
${card('wd','up','Approved Withdrawals',wa.size,'','approved')}${card('wd','up','Pending Withdrawals',wp.size)}
${card('subs','task','Pending Tasks',sb.size)}${card('users','wallet','Main Wallets',R(sum('wallet')))}${card('users','wallet','Backend Wallets',R(sum('rwallet')))}</div>
<div class="card"><h2 style="font-size:16px;margin-bottom:10px">Quick actions</h2><div class="qa">${[['jobs','task','Add Job'],['ann','mega','Announce'],['help','mega','Support'],['set','gear','Settings']].map(x=>`<button data-go="${x[0]}">${I(x[1])}${x[2]}</button>`).join('')}</div></div>`);
document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{uF=b.dataset.uf||'';wF=b.dataset.wf||'';ast=b.dataset.go;admin()})};
const wdPending=AV.wd;
AV.wd=async()=>{if(wF!='approved')return wdPending();
const q=await D.collection('withdraws').where('status','==','approved').get();if(ast!='wd')return;
av('<h2 style="font-size:17px;margin-bottom:10px">Approved withdrawals</h2>'+(q.docs.map(d=>d.data()).sort((a,b)=>(b.at?b.at.seconds:0)-(a.at?a.at.seconds:0)).map(w=>`<div class="card"><b>${E(w.name)}</b> <b style="float:right">${R(w.a)}</b><span class="m" style="display:block">${E(w.ac)}<br>${w.at?new Date(w.at.seconds*1000).toLocaleString('en-GB'):''}</span></div>`).join('')||'<p class="m">No approved withdrawals yet.</p>'))};
// Menu se kholne par poori list; drawer bahar tap karne se band
document.addEventListener('click',e=>{if(e.target.closest('[data-k]')){uF='';wF=''}
const s=document.getElementById('sb');if(s&&s.classList.contains('open')&&!e.target.closest('#sb,#mb'))s.classList.remove('open')},true);
