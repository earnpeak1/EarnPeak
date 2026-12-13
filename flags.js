// Admin > Backend ki settings user app par lagata hai
(function(){let F={};
try{F=JSON.parse(localStorage.getItem('ep_flags'))||{}}catch(e){}
function apply(){
  const user=A.currentUser,block=!!F.maintenance;
  document.getElementById('app').style.display=block?'none':'';
  let o=document.getElementById('mnt');
  if(block&&!o){o=document.createElement('div');o.id='mnt';o.style.cssText='position:fixed;inset:0;z-index:200;display:grid;place-content:center;justify-items:center;gap:14px;padding:30px;text-align:center;color:#fff;background:linear-gradient(150deg,#1e0a45,#6d28d9)';
    o.innerHTML='<div class="spin"></div><h2>Website is being updated</h2><p>Please check back in a little while.</p>';document.body.appendChild(o)}
  if(!block&&o)o.remove();
  const an=document.getElementById('an'),text=user?String(F.announcement||''):'';
  let c=document.getElementById('bkan');
  if(c&&!text)c.remove();
  else if(an&&text){
    if(!c){c=document.createElement('div');c.id='bkan';c.className='card';c.innerHTML='<b>Update</b><p class="m"></p>';an.prepend(c)}
    const p=c.querySelector('p');if(p.textContent!==text)p.textContent=text}
  document.querySelectorAll('#v button').forEach(b=>{
    if(F.payoutsPaused&&b.textContent.trim()=='Request withdraw'){b.disabled=true;b.dataset.paused='1';b.textContent='Withdrawals are paused';b.style.opacity='.55'}
    else if(!F.payoutsPaused&&b.dataset.paused){delete b.dataset.paused;b.disabled=false;b.textContent='Request withdraw';b.style.opacity=''}})}
new MutationObserver(apply).observe(document.getElementById('app'),{childList:true,subtree:true});
A.onAuthStateChanged(()=>apply());apply();
// login ke baghair bhi parhi jati hai
D.doc('settings/app').onSnapshot(s=>{F=s.exists?s.data():{};try{localStorage.setItem('ep_flags',JSON.stringify(F))}catch(e){}apply()},()=>{})})();
