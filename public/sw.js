// Service Worker v19.7: abre sem internet e não trava no Wi-Fi fraco
const CACHE_NAME = 'adma-bible-v19.7';
const PAGE = '/index.html';
const LIST = '/precache.json';
const NAV_TIMEOUT = 3500;
const IS_PREVIEW_HOST = /^(localhost|127\.0\.0\.1)$/.test(self.location.hostname) || /^ais-(dev|pre)-/.test(self.location.hostname);

const PRECACHE_ASSETS = ['/icon.svg', '/icon-192.png', '/icon-512.png', '/manifest.json', '/art/ouro.webp', '/art/ebd.webp', '/art/disc.webp', '/art/devo.webp', '/art/planos.webp', '/art/ranking.webp', '/art/mural.webp',
  ...['teologia','impossivel','familia','formosa','evangelho','dons','concilios','dispensacoes','historia','ebd','jesus','biblia','caminho','pergaminho','seara'].map((n) => `/art/capas/${n}.webp`),
  ...['student','teacher','quiz','thematic'].map((n) => `/art/tiles/${n}.webp`), '/art/rank/podio.webp', '/art/rank/duelo.webp', '/art/quem.webp'];

// Nunca guardar a página HTML no lugar de um arquivo (o Vercel devolve index.html para o que não existe)
const isFile = (res) => res && res.status === 200 && !(res.headers.get('content-type') || '').includes('text/html');

// Guarda os arquivos da versão publicada e só depois a página, para nunca ficar pela metade
async function saveVersion(pageResponse) {
  const cache = await caches.open(CACHE_NAME);
  const listResponse = await fetch(LIST, { cache: 'no-store' });
  if (!isFile(listResponse)) return;
  const files = await listResponse.clone().json();
  // Se saiu um deploy no meio do caminho, a página e a lista não combinam: não guardar
  const main = (await pageResponse.clone().text()).match(/\/assets\/index-[^"]+\.js/);
  if (!main || !files.includes(main[0])) return;
  for (const file of files) {
    if (await cache.match(file)) continue;
    const res = await fetch(file);
    if (!isFile(res)) return;
    await cache.put(file, res);
  }
  const previousResponse = await cache.match(LIST);
  const previous = previousResponse ? await previousResponse.json() : [];
  await cache.put(PAGE, pageResponse);
  await cache.put(LIST, listResponse);
  // Apaga arquivos de versões antigas (mantém a anterior, que pode estar aberta)
  const keep = new Set([...files, ...previous]);
  for (const request of await cache.keys()) {
    const path = new URL(request.url).pathname;
    if (request.url.startsWith(self.location.origin) && path.startsWith('/assets/') && /\.(js|css)$/.test(path) && !keep.has(path)) {
      await cache.delete(request);
    }
  }
}

self.addEventListener('install', (event) => {
  self.skipWaiting();
  if (IS_PREVIEW_HOST) return;
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await Promise.allSettled(PRECACHE_ASSETS.map((asset) => cache.add(asset)));
  })());
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('activate', (event) => {
  if (IS_PREVIEW_HOST) {
    event.waitUntil((async () => {
      const keys = await caches.keys();
      await Promise.all(keys.map((key) => caches.delete(key)));
      await self.registration.unregister().catch(() => {});
      await self.clients.claim();
    })());
    return;
  }
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

async function openPage(event) {
  const cached = await caches.match(PAGE);
  const network = fetch(new Request(event.request.url, { cache: 'no-store', credentials: 'same-origin', redirect: 'manual' }))
    .then((response) => {
      if (response.type === 'opaqueredirect' || (response.status >= 300 && response.status < 400)) {
        return response;
      }
      if (response.ok && (response.headers.get('content-type') || '').includes('text/html')) {
        event.waitUntil(saveVersion(response.clone()).catch(() => {}));
      }
      return response;
    });
  if (!cached) return network;
  event.waitUntil(network.catch(() => {}));
  const timeout = new Promise((resolve) => setTimeout(() => resolve(cached.clone()), NAV_TIMEOUT));
  return Promise.race([
    network.then((res) => (res && (res.ok || res.type === 'opaqueredirect' || (res.status >= 300 && res.status < 400)) ? res : cached.clone())).catch(() => cached.clone()),
    timeout
  ]);
}

self.addEventListener('fetch', (event) => {
  if (IS_PREVIEW_HOST) return;
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);

  // Nunca interceptar rotas internas/auth da prévia
  if (url.pathname.startsWith('/__') || url.pathname.startsWith('/_aistudio') || url.searchParams.has('__aistudio_auth_token')) {
    return;
  }

  // 1. APIs dinâmicas nunca passam pelo cache do SW
  if (url.pathname.startsWith('/api/') || url.hostname.includes('googleapis.com') && !url.hostname.startsWith('fonts.')) {
    return;
  }

  // 2. Fontes e Scripts Externos (usa o guardado e atualiza por trás)
  if (url.hostname.includes('fonts') || url.hostname.includes('cdn.tailwindcss') || url.hostname.includes('esm.sh')) {
    event.respondWith(
      caches.open(CACHE_NAME).then(async (cache) => {
        const cached = await cache.match(event.request);
        const network = fetch(event.request).then((res) => {
          // O Tailwind vem como resposta "opaca"; sem guardar, o app abre sem estilo offline
          if (res && (res.ok || res.type === 'opaque')) cache.put(event.request, res.clone());
          return res;
        }).catch(() => cached);
        if (cached) event.waitUntil(network);
        return cached || network;
      })
    );
    return;
  }

  if (url.origin !== self.location.origin) return;

  // 3. Página: tenta a internet; se demorar ou falhar, abre a guardada
  if (event.request.mode === 'navigate') {
    event.respondWith(openPage(event));
    return;
  }

  // 4. Arquivos com nome único por versão: usa o guardado primeiro
  if (url.pathname.startsWith('/assets/') && /\.(js|css)$/.test(url.pathname)) {
    event.respondWith(
      caches.match(url.pathname).then((cached) => cached || fetch(event.request).then((res) => {
        if (isFile(res)) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(url.pathname, copy));
        }
        return res;
      }))
    );
    return;
  }

  // Imagens do app: usa a guardada no celular, sem baixar de novo.
  // Ao trocar o desenho de uma imagem sem mudar o nome, mude a versão no CACHE_NAME.
  if (url.pathname.startsWith('/art/')) {
    event.respondWith(
      caches.match(url.pathname).then((cached) => cached || fetch(event.request).then((res) => {
        if (isFile(res)) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(url.pathname, copy));
        }
        return res;
      }))
    );
    return;
  }

  // 5. Demais arquivos do site: internet primeiro, guardado se falhar
  event.respondWith(
    fetch(event.request)
      .then((res) => {
        if (isFile(res) && res.type === 'basic') {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return res;
      })
      .catch(() => caches.match(event.request, { ignoreSearch: true }).then((res) => res || Response.error()))
  );
});
