/* keeps Gate 75 working without a connection */
const V='gate75-883e497428',FILES=["./", "manifest.webmanifest", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png", "img/fuel.jpg", "img/g0.jpg", "img/g1.jpg", "img/g2.jpg", "img/g3.jpg", "img/g4.jpg", "img/g5.jpg", "img/gate.jpg", "img/glow.jpg", "img/lake.jpg", "img/night.jpg", "img/rule.jpg", "img/torso.jpg", "img/train.jpg"];
addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('gate75-')&&n!==V).map(n=>caches.delete(n)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
  const home=u.origin===location.origin,_=0;if(!home)return;
  const keep=q=>{if(q.ok||q.type==='opaque'){const c=q.clone();caches.open(V).then(k=>k.put(r.mode==='navigate'?'./':r,c))}return q};
  /* the page itself: newest when online, saved copy when not or when the network is slow */
  if(r.mode==='navigate'){e.respondWith(new Promise(ok=>{let done=0;const old=()=>caches.match('./').then(q=>{if(q&&!done){done=1;ok(q)}});const t=setTimeout(old,3000);fetch(r).then(q=>{clearTimeout(t);keep(q);if(!done){done=1;ok(q)}}).catch(()=>{clearTimeout(t);caches.match('./').then(q=>{if(!done){done=1;ok(q||Response.error())}})})}));return}
  e.respondWith(caches.match(r).then(q=>q||fetch(r).then(keep)));
});
