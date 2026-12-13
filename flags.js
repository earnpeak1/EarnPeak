// Admin > Backend ki settings user app par lagata hai
(function(){let F={};
try{F=JSON.parse(localStorage.getItem('ep_flags'))||{}}catch(e){}
function apply(){
  const user=A.currentUser,block=!!F.maintenance;
  document.getElementById('app').style.display=block?'none':'';
  let o=document.getElementById('mnt');
  if(block&&!o){o=document.createElement('div');o.id='mnt';
    const g=(c,z)=>`<svg class="${c}" width="${z}" height="${z}" viewBox="0 0 24 24"><path d="M10 1h4l.6 3 2 .9 2.600-1.700 2.800 2.800L20.300 8.600l.8 2 3 .6v4l-3 .6-.8 2 1.700 2.600-2.800 2.800-2.600-1.700-2 .9-.6 3h-4l-.6-3-2-.9-2.600 1.700L2 20.400l1.700-2.600-.8-2-3-.6v-4l3-.6.800-2L2 6l2.800-2.800L7.400 4.900l2-.9z" transform="translate(1.700 .7) scale(.86)"/><circle cx="12" cy="12" r="3.5"/></svg>`;
    o.innerHTML=`<style>#mnt{position:fixed;inset:0;z-index:200;overflow:auto;display:grid;place-items:center;padding:24px;background:radial-gradient(circle at 50% 15%,#6d28d9,#2a0d66 45%,#0f0426);color:#fff;text-align:center}
#mnt .bx{width:100%;max-width:370px;padding:32px 22px;border-radius:30px;background:rgba(255,255,255,.09);border:1px solid rgba(255,255,255,.2);box-shadow:0 24px 60px rgba(0,0,0,.4);animation:mup .6s ease-out}
#mnt .gs{position:relative;width:150px;height:130px;margin:0 auto 18px}#mnt svg{position:absolute;fill:#fff}#mnt svg circle{fill:#4c1d95}#mnt .g1{left:12px;top:6px;animation:msp 6s linear infinite;filter:drop-shadow(0 8px 16px rgba(0,0,0,.4))}#mnt .g2{right:4px;bottom:0;fill:#c4a8fa;animation:msp 4s linear infinite reverse}
#mnt h1{font-size:25px;line-height:1.3;margin-bottom:10px}#mnt p{font-size:14px;color:#ddd0ff;line-height:1.7}
#mnt .pg{height:8px;margin:22px 0 14px;border-radius:8px;background:rgba(255,255,255,.15);overflow:hidden}#mnt .pg i{display:block;width:40%;height:100%;border-radius:8px;background:linear-gradient(90deg,#c4a8fa,#fff);animation:mbar 1.6s ease-in-out infinite}
#mnt .br{margin-top:20px;font-weight:700;letter-spacing:1px}#mnt .br b{color:#c4a8fa}
@keyframes msp{to{transform:rotate(360deg)}}@keyframes mbar{from{transform:translateX(-100%)}to{transform:translateX(260%)}}@keyframes mup{from{opacity:0;transform:translateY(30px)}}</style>
<div class="bx"><div class="gs">${g('g1',100)}${g('g2',62)}</div><h1>We are upgrading<br>your experience</h1><p>Our website is under maintenance. We will be back very soon. Thank you for your patience.</p><div class="pg"><i></i></div><p>Your account is safe.</p><div class="br">Earn<b>Peak</b></div></div>`;document.body.appendChild(o)}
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
