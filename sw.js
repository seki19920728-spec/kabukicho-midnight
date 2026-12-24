// 一度読み込んだものを端末に保存し、通信なしでも遊べるようにする。
const name='eve-567f07dc',files=["./","game.bin?v=490ccbe4","icon.png","app.webmanifest","tex/bake0.bin?v=fc1f0aaf","tex/bake1.bin?v=a04c3969","tex/bake2.bin?v=d025a97c","tex/bake3.bin?v=d7cf0ec7","tex/bake4.bin?v=bc799ed8","tex/bake5.bin?v=3bc73bc1","tex/bake6.bin?v=0fbbe1bd","tex/bake7.bin?v=577665bf","tex/p0.bin?v=ba82b7d5","tex/p1.bin?v=9f7bf352","tex/p10.bin?v=1710b417","tex/p11.bin?v=addc4512","tex/p12.bin?v=bd7dd1f6","tex/p13.bin?v=4b4ae369","tex/p14.bin?v=5e6adb6f","tex/p15.bin?v=ee3eb3d5","tex/p16.bin?v=bcf3ea54","tex/p17.bin?v=d71dcf04","tex/p18.bin?v=96739ee6","tex/p19.bin?v=9a39eb1b","tex/p2.bin?v=ba9a8456","tex/p20.bin?v=99236790","tex/p21.bin?v=07640738","tex/p22.bin?v=7df9ba90","tex/p23.bin?v=7616fc6d","tex/p24.bin?v=77393006","tex/p25.bin?v=cab51e04","tex/p26.bin?v=e498d7c1","tex/p27.bin?v=a6678dc6","tex/p28.bin?v=2d277936","tex/p29.bin?v=aedf87ae","tex/p3.bin?v=9a044419","tex/p30.bin?v=865346d2","tex/p31.bin?v=9dbbbe60","tex/p32.bin?v=0fe1c160","tex/p33.bin?v=fd628b64","tex/p34.bin?v=7bc71aac","tex/p35.bin?v=7727f6ca","tex/p36.bin?v=8b77f575","tex/p37.bin?v=e16783da","tex/p38.bin?v=39c1db0a","tex/p39.bin?v=45a9a91a","tex/p4.bin?v=576305ec","tex/p40.bin?v=e6720d7b","tex/p41.bin?v=5eccf6f6","tex/p42.bin?v=550931b9","tex/p5.bin?v=2f3a4776","tex/p6.bin?v=4d0057ec","tex/p7.bin?v=ba27b653","tex/p8.bin?v=954e6e9a","tex/p9.bin?v=86982143","tex/road.bin?v=62e8caa8","tex/signs.bin?v=2ac869ca"]
addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(name)
 for(const f of files){const old=f.includes('?')&&await caches.match(new URL(f,location).href);if(old)await c.put(f,old);else await c.add(f)}
 await skipWaiting()
})()))
addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('eve-')&&k!==name)await caches.delete(k);await clients.claim();for(const c of await clients.matchAll())c.postMessage('saved')})()))
// 入口のページだけは先に通信で確かめ、つながらなければ保存した版を使う。
addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return
 const saved=()=>caches.match(e.request,{ignoreSearch:e.request.mode==='navigate'})
 if(e.request.mode!=='navigate'){e.respondWith(saved().then(r=>r||fetch(e.request)));return}
 e.respondWith((async()=>{
  const old=await saved()
  if(!old)return fetch(e.request)
  try{const r=await Promise.race([fetch(e.request,{cache:'no-cache'}),new Promise((_,no)=>setTimeout(no,2500))]);return r.ok?r:old}catch{return old}
 })())
})
