// オフライン用。オンラインのときは常に最新を取りに行き（network-first）、つながらないときはキャッシュを使う。
const CACHE = 'oretachi-v118';
const SHELL = [
  './', 'index.html', 'style.css', 'app.js', 'sfx.js', 'himakoroshi.js', 'rpg.js', 'enemies.js', 'enemies-stage.js', 'charart.js', 'charprof.js', 'enemyart.js', 'history.js', 'history-map.js', 'bgm.js', 'manifest.webmanifest',
  'icons/icon-192.png', 'icons/hero-lv50.svg', 'icons/hero-lv100.svg', 'icons/hero-lv150.svg', 'icons/icon-512.png', 'icons/apple-touch-icon.png', 'icons/favicon-32.png',
  'data/lib.js', 'data/subjects.js', 'data/patchnotes.js', 'data/hima-words.js', 'data/distract.js', 'data/word-wrongs.js',
  'audio/toeicL-p1.mp3', 'audio/toeicL-p2.mp3', 'audio/toeicL-p3.mp3', 'audio/toeicL-p4.mp3', // リスニングの日本語の案内（オフラインでも鳴るように）
];

// 新しい版を確実に取る：ブラウザに残った古いファイルを使わず、毎回サーバーに確かめる
function fresh(req) {
  return req.mode === 'navigate'
    ? fetch(new Request(req.url, { cache: 'no-cache', credentials: 'same-origin' }))
    : fetch(req, { cache: 'no-cache' });
}
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    fresh(req)
      .then((res) => {
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
        return res;
      })
      .catch(() => caches.match(req, { ignoreSearch: true }).then((r) => r || caches.match('index.html')))
  );
});
