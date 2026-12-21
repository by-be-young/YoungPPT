import {readdir, readFile, writeFile} from 'node:fs/promises'
import {join, relative, sep} from 'node:path'
import {createHash} from 'node:crypto'

// 构建结束后生成带版本号的 Service Worker，预缓存当前构建产物以支持离线使用。
export function pwaServiceWorker(){
  let root, outDir
  return {
    name:'youngppt-pwa',
    apply:'build',
    configResolved(config){root=config.root;outDir=config.build.outDir},
    async closeBundle(){
      const dir=join(root,outDir),files=[]
      async function walk(current){
        for(const entry of await readdir(current,{withFileTypes:true})){
          const full=join(current,entry.name)
          if(entry.isDirectory())await walk(full)
          else files.push(relative(dir,full).split(sep).join('/'))
        }
      }
      await walk(dir)
      const precache=files
        .filter(file=>file!=='sw.js'&&!file.endsWith('.map')&&!/\.(woff|ttf|eot)$/i.test(file))
        .sort()
      const hash=createHash('sha256')
      for(const file of precache){
        hash.update(file)
        hash.update(await readFile(join(dir,file)))
      }
      const cache='youngppt-'+hash.digest('hex').slice(0,10)
      const urls=['./',...precache.map(file=>'./'+file)]
      const source=`const CACHE = ${JSON.stringify(cache)};
const PRECACHE = ${JSON.stringify(urls,null,2)};
const INDEX = new URL('./index.html', self.location.href).href;
const ROOT = new URL('./', self.location.href).href;

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(PRECACHE);
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith('youngppt-') && key !== CACHE).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      try {
        const response = await fetch(request);
        if (response.ok) await cache.put(INDEX, response.clone());
        return response;
      } catch {
        return (await cache.match(INDEX)) || (await cache.match(ROOT)) || Response.error();
      }
    })());
    return;
  }

  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const cached = await cache.match(request, { ignoreSearch: true });
    if (cached) return cached;
    try {
      const response = await fetch(request);
      if (response.ok && response.type === 'basic') await cache.put(request, response.clone());
      return response;
    } catch {
      return Response.error();
    }
  })());
});
`
      await writeFile(join(dir,'sw.js'),source)
      console.log(`PWA service worker generated (${cache}, ${precache.length} assets)`)
    }
  }
}