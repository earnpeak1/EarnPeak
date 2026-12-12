// Admin panel khulne par approved members ki public team list update karta hai
let tsOff=null;
A.onAuthStateChanged(async u=>{if(tsOff){tsOff();tsOff=null}
if(!u||(u.email||'').toLowerCase()!='umardrazofficial01@gmail.com')return;
try{const have=new Map((await D.collection('team').get({source:'server'})).docs.map(d=>[d.id,d.data()]));
const key=x=>JSON.stringify([x.name,x.photo,x.refBy]);
tsOff=D.collection('users').onSnapshot({includeMetadataChanges:true},async q=>{if(q.metadata.fromCache||q.metadata.hasPendingWrites)return;
const ops=[],ok=new Set();q.docs.forEach(d=>{const x=d.data();if(x.status!='approved')return;ok.add(d.id);const t={name:x.name||'',photo:x.photo||'',refBy:x.refBy||null,at:x.at||null},o=have.get(d.id);if(!o||key(o)!=key(t)){have.set(d.id,t);ops.push([d.id,t])}});
[...have.keys()].forEach(id=>{if(!ok.has(id)){have.delete(id);ops.push([id,null])}});
for(let i=0;i<ops.length;i+=20){const b=D.batch();ops.slice(i,i+20).forEach(([id,t])=>t?b.set(D.doc('team/'+id),t):b.delete(D.doc('team/'+id)));await b.commit()}})}catch(e){console.error(e);toast('Team sync fail: rules publish karein')}});
