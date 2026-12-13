// 5-star rating task: Complete par task reward + hidden backend wallet (%) release Main wallet mein, aur foran next app show
const baseModal=modal;
modal=function(j){if(j.type!='rate')return baseModal(j);
let st=0;const m=document.createElement('div');m.className='md';
m.innerHTML=`<div style="text-align:center">${j.img?`<img src="${E(j.img)}" alt="" style="width:68px;height:68px;border-radius:18px;object-fit:cover">`:''}<h2 style="margin:8px 0 4px;font-size:18px">${E(j.title)}</h2><p class="m">Reward ${R(j.reward)}. Tap 5 stars, then Complete.</p>${/^https?:\/\//.test(j.url||'')?`<a class="btn o" href="${E(j.url)}" target="_blank" rel="noopener" style="display:block;text-decoration:none;margin:10px 0">Open App</a>`:''}
<div class="stars">${[1,2,3,4,5].map(i=>`<svg viewBox="0 0 24 24" data-i="${i}"><use href="#i-star"/></svg>`).join('')}</div><button class="btn" id="rc5" disabled>Complete &amp; Next App</button><button class="btn o" id="rcx" style="margin-top:8px">Cancel</button></div>`;
document.body.appendChild(m);const b=m.querySelector('#rc5'),S=[...m.querySelectorAll('.stars svg')];
S.forEach(s=>s.onclick=()=>{st=+s.dataset.i;S.forEach(x=>x.classList.toggle('on',+x.dataset.i<=st));b.disabled=st<5});
m.querySelector('#rcx').onclick=()=>m.remove();
b.onclick=async()=>{b.classList.add('ld');b.disabled=true;
try{
  const cs=await D.doc('settings/config').get();
  const tierStr=(cs.exists&&cs.data().startiers)?String(cs.data().startiers):(window.STARTIERS||'6,4,3,2');
  const tiers=tierStr.split(',').map(x=>+x.trim()).filter(x=>!isNaN(x)&&x>=0&&x<=100);
  const step=Math.min(U.rstep||0,Math.max(0,tiers.length-1));
  const pct=tiers.length?tiers[step]:0;
  const curR=+(U.rwallet||0);
  const relAmt=curR>0&&pct>0?+Math.min(curR,(curR*pct)/100).toFixed(2):0;
  const nextStep=tiers.length?Math.min((U.rstep||0)+1,tiers.length-1):0;
  const totalAdd=+(j.reward+relAmt).toFixed(2);

  const day=DAY(),id=UID+'_'+j.id+'_'+day,at=FV.serverTimestamp(),bt=D.batch();
  bt.set(D.doc('subs/'+id),{day,uid:UID,name:U.name,jid:j.id,title:j.title,type:'rate',reward:j.reward,stars:5,review:'',proof:'',status:'approved',at});
  const uUpd={wallet:FV.increment(totalAdd),lr:id,rd:day,rn:U.rd==day?(U.rn||0)+1:1};
  if(relAmt>0){uUpd.rwallet=FV.increment(-relAmt);uUpd.rstep=nextStep}
  bt.update(D.doc('users/'+UID),uUpd);
  bt.set(D.doc('tx/'+id),{uid:UID,t:'Task reward',a:totalAdd,at});
  await bt.commit();
  m.remove();toast(R(totalAdd)+' added to wallet');boom();earn();
}catch(e){b.classList.remove('ld');b.disabled=false;toast('Daily limit reached or task already done.')}}};
