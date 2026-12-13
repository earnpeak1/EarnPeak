// 5 star rating task: koi review/submit nahi, Complete par foran Main wallet
const baseModal=modal;
modal=function(j){if(j.type!='rate')return baseModal(j);
let st=0;const m=document.createElement('div');m.className='md';
m.innerHTML=`<div style="text-align:center">${j.img?`<img src="${E(j.img)}" alt="" style="width:76px;height:76px;border-radius:20px;object-fit:cover">`:''}<h2 style="margin:8px 0">${E(j.title)}</h2><p class="m">Reward ${R(j.reward)}. Tap 5 stars, then Complete.</p>${/^https?:\/\//.test(j.url||'')?`<a class="btn o" href="${E(j.url)}" target="_blank" rel="noopener" style="display:block;text-decoration:none;margin:10px 0">Open app</a>`:''}
<div class="stars">${[1,2,3,4,5].map(i=>`<svg viewBox="0 0 24 24" data-i="${i}"><use href="#i-star"/></svg>`).join('')}</div><button class="btn" id="rc5" disabled style="opacity:.45;width:100%">Complete</button><button class="btn o" id="rcx" style="margin-top:8px;width:100%">Cancel</button></div>`;
document.body.appendChild(m);const b=m.querySelector('#rc5'),S=[...m.querySelectorAll('.stars svg')];
S.forEach(s=>s.onclick=()=>{st=+s.dataset.i;S.forEach(x=>x.classList.toggle('on',+x.dataset.i<=st));b.disabled=st<5;b.style.opacity=st<5?.45:1});
m.querySelector('#rcx').onclick=()=>m.remove();
b.onclick=async()=>{b.disabled=true;const day=DAY(),id=UID+'_'+j.id+'_'+day,at=FV.serverTimestamp(),bt=D.batch();
bt.set(D.doc('subs/'+id),{day,uid:UID,name:U.name,jid:j.id,title:j.title,type:'rate',reward:j.reward,stars:5,review:'',proof:'',status:'approved',at});
bt.update(D.doc('users/'+UID),{wallet:FV.increment(j.reward),lr:id,rd:day,rn:U.rd==day?(U.rn||0)+1:1});
bt.set(D.doc('tx/'+id),{uid:UID,t:'Task reward',a:j.reward,at});
try{await bt.commit();m.remove();toast(R(j.reward)+' added to your wallet');boom();earn()}
catch(e){b.disabled=false;toast('Not added. Daily limit reached or task already done.')}}};
