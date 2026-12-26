/* 고수동굴 현장 노트 — 최소 오프라인 캐시 서비스워커
   같은 사이트의 정적 파일만 캐시합니다. 구글 시트 CSV는 브라우저가 직접 불러옵니다. */
var CACHE = 'gosu-field-v5';
var SHELL = [
  './', './index.html', './config.js', './default_data.js', './manifest.json',
  './icon.svg', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png',
  './assets/creature_bat.webp', './assets/prod_column.webp', './assets/prod_coral.webp',
  './assets/prod_curtain.webp', './assets/prod_flowstone.webp', './assets/prod_helictite.webp',
  './assets/prod_pearl.webp', './assets/prod_rimstone.webp', './assets/prod_shield.webp',
  './assets/prod_stalactite.webp', './assets/prod_stalagmite.webp', './assets/prod_straw.webp',
  './assets/prod_anthodite.webp', './assets/creature_asia_amphipod.webp', './assets/creature_kimband.webp', './assets/creature_cave_cricket.webp'
];

self.addEventListener('install', function(event){
  event.waitUntil(
    caches.open(CACHE).then(function(cache){ return cache.addAll(SHELL).catch(function(){}); }).then(function(){ return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function(event){
  event.waitUntil(
    caches.keys().then(function(keys){
      return Promise.all(keys.filter(function(k){ return k !== CACHE; }).map(function(k){ return caches.delete(k); }));
    }).then(function(){ return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function(event){
  var req = event.request;
  if(req.method !== 'GET') return;
  var url = new URL(req.url);
  if(url.origin !== self.location.origin) return; // 구글 시트 등 외부 요청은 그대로 통과
  event.respondWith(
    fetch(req).then(function(res){
      if(res && res.ok){
        var copy = res.clone();
        caches.open(CACHE).then(function(cache){ cache.put(req, copy).catch(function(){}); });
      }
      return res;
    }).catch(function(){
      return caches.match(req).then(function(hit){ return hit || caches.match('./index.html'); });
    })
  );
});
