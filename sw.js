// Guarda só a casca do app (tela de abertura e ícones). Os dados vêm sempre da planilha.
const CACHE = 'vargas-family-v1';
const FILES = ['./', './index.html', './manifest.webmanifest', './logo.png', './icon-192.png', './icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return; // o sistema do Google nunca passa pelo cache
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});
