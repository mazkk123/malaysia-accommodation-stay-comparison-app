// Keeps a copy of Stay finder on the phone so it opens without a signal.
// The page always comes from the network when there is one, so nobody is left on an old version.
const C='stay-finder-1',FILES=['./','manifest.webmanifest','icon.svg','icon-180.png'],WAIT=5000;
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))))});
addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==C&&k.startsWith('stay-finder-'))await caches.delete(k);await clients.claim()})()));
const keep=async(key,r)=>{if(r.ok&&(key==='./'||!/html/.test(r.headers.get('content-type')))){const c=r.clone();await(await caches.open(C)).put(key,c)}return r};
// the newest page if it arrives in time, otherwise the kept one; a hotel Wi-Fi sign-in page does not count as an answer
async function page(e){const net=fetch(e.request).then(async r=>r.ok&&!(await r.clone().text()).includes('<title>Stay finder')?{wrong:r}:keep('./',r)),old=await caches.match('./');e.waitUntil(net.catch(()=>{}));if(!old)return net.then(r=>r.wrong||r);
 const r=await Promise.race([net.catch(()=>null),new Promise(f=>setTimeout(f,WAIT))]);return r&&(r.ok||r.status===304)?r:old}
const kept=async q=>await caches.match(q)||keep(q,await fetch(q));
addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET'||u.searchParams.has('ping'))return;
 const home=new URL('./',location.href);if(q.mode==='navigate'&&u.origin===home.origin&&(u.pathname===home.pathname||u.pathname===home.pathname+'index.html'))return e.respondWith(page(e));
 if(u.origin===home.origin&&u.pathname.startsWith(home.pathname)||/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))e.respondWith(kept(q))});
