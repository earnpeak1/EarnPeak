(function(){
  if(window.__flagsBooted)return;
  window.__flagsBooted=true;
  const run=()=>{
    if(!window.firebase||!firebase.apps||!firebase.apps.length)return;
    firebase.firestore().doc('settings/app').get().then(s=>{
      if(s.exists&&typeof window.applyAppFlags==='function')window.applyAppFlags(s.data());
    }).catch(()=>{});
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);
  else run();
})();
