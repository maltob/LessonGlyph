const CACHE = 'lessonglyph-shell-v1040';
const MAX_CATALOG_BYTES = 1024 * 1024;
const MAX_PLUGIN_BYTES = 256 * 1024;
const MAX_PLUGIN_TOTAL_BYTES = 2 * 1024 * 1024;
const SHELL = [
  './', './index.html', './LICENSE', './register-sw.js?v=574', './styles.css?v=678', './demo-media.js?v=2', './project-model.js?v=661', './scenario-rules.js?v=9', './vendor/prosemirror-editor.js?v=1', './vendor/prosemirror/THIRD_PARTY_NOTICES.txt',
  './asset-store.js?v=576', './local-store.js?v=578', './archive.js?v=635', './zip.js?v=579', './import-worker.js?v=8',
  './pdf-import-worker.js', './vendor/axe-core/axe.min.js',
  './vendor/tesseract/tesseract.min.js?v=1', './vendor/tesseract/tesseract.min.js.LICENSE.txt',
  './vendor/tesseract/worker.min.js.LICENSE.txt', './vendor/tesseract/THIRD_PARTY_NOTICES.txt', './vendor/tesseract/TESSERACT-LICENSE.md', './vendor/tesseract/CORE-LICENSE',
  './vendor/axe-core/LICENSE', './vendor/axe-core/LICENSE-3RD-PARTY.txt',
  './vendor/axe-core/NOTICE.md', './vendor/pdfjs/pdf.js',
  './vendor/pdfjs/pdf.worker.js', './pdfjs-assets.json', './app.js?v=993',
  './plugin-manager.js?v=576', './svg-import.js?v=575', './spelling-worker.js?v=683', './dictionaries/en_US.dic',
  './dictionaries/en_US.aff', './dictionaries/en_GB.dic',
  './dictionaries/en_GB.aff', './dictionaries/en_CA.dic', './dictionaries/en_CA.aff', './dictionaries/README-en-CA.txt', './dictionaries/en_AU.dic', './dictionaries/en_AU.aff', './dictionaries/README-en-AU.txt', './dictionaries/fr.dic', './dictionaries/fr.aff', './dictionaries/README-fr-FR.txt', './dictionaries/es_ES.dic', './dictionaries/es_ES.aff', './dictionaries/es_MX.dic', './dictionaries/es_MX.aff', './dictionaries/es_AR.dic', './dictionaries/es_AR.aff', './dictionaries/README-es-AR.txt', './dictionaries/README-es-ES.txt', './dictionaries/LICENSE-es-ES.md', './dictionaries/LICENSE-MPL-2.0.txt', './dictionaries/README-en-US.txt',
  './dictionaries/README-en-GB.txt', './dictionaries/de_DE.dic', './dictionaries/de_DE.aff', './dictionaries/LICENSE-de-DE.txt', './dictionaries/LICENSE-GPL-3.0.txt', './dictionaries/README-de-DE.md', './dictionaries/README-de-DE-upstream.md', './dictionaries/package-de-DE.json', './dictionaries/nl.dic', './dictionaries/nl.aff', './dictionaries/LICENSE.txt', './dictionaries/README-opentaal-nl.md', './dictionaries/README.md', './dictionaries/datetimeversion.txt', './dictionaries/LICENSE-LGPL-2.1.txt',
  './dictionaries/LICENSE-LGPL-3.0.txt', './dictionaries/fa.dic', './dictionaries/fa.aff', './dictionaries/LICENSE-fa.txt', './dictionaries/README-fa.md', './dictionaries/README-fa-notes.md', './dictionaries/package-fa.json', './dictionaries/pt_PT.dic', './dictionaries/pt_PT.aff', './dictionaries/LICENSE-pt-PT.txt', './dictionaries/README-pt-PT.md', './dictionaries/README-pt-PT-notes.md', './dictionaries/package-pt-PT.json', './dictionaries/it_IT.dic', './dictionaries/it_IT.aff', './dictionaries/README-it-IT.txt', './dictionaries/NOTICE.md', './dictionaries/SHA256SUMS.txt',
  './manifest.webmanifest', './lessonglyph.svg',
  './lessonglyph-192.png', './lessonglyph-512.png'
];

async function boundedCopy(response, limit) {
  const declaredSize = Number(response.headers.get('content-length') || 0);
  if (declaredSize > limit) return null;

  let bytes;
  if (response.body?.getReader) {
    const reader = response.body.getReader();
    const chunks = [];
    let total = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > limit) {
        try { await reader.cancel(); } catch {}
        return null;
      }
      chunks.push(value);
    }
    bytes = new Uint8Array(total);
    let offset = 0;
    for (const chunk of chunks) {
      bytes.set(chunk, offset);
      offset += chunk.byteLength;
    }
  } else {
    const buffer = await response.arrayBuffer();
    if (buffer.byteLength > limit) return null;
    bytes = new Uint8Array(buffer);
  }

  const headers = new Headers(response.headers);
  headers.delete('content-length');
  headers.delete('content-encoding');
  headers.delete('transfer-encoding');
  return {
    byteLength: bytes.byteLength,
    response: new Response(bytes, {
      status: response.status,
      statusText: response.statusText,
      headers
    })
  };
}

async function fetchBounded(request, limit) {
  try {
    const response = await fetch(request, { cache: 'no-store' });
    if (!response.ok) return null;
    return await boundedCopy(response.clone(), limit);
  } catch {
    return null;
  }
}

async function fetchAndCacheBounded(cache, request, limit) {
  const bounded = await fetchBounded(request, limit);
  if (!bounded) return null;
  try { await cache.put(request, bounded.response.clone()); } catch {}
  return bounded;
}

async function networkFirstBounded(cache, request, limit) {
  try {
    const response = await fetch(request, { cache: 'no-store' });
    if (response.ok) {
      const bounded = await boundedCopy(response.clone(), limit);
      if (bounded) try { await cache.put(request, bounded.response.clone()); } catch {}
    }
    return response;
  } catch {
    return await cache.match(request) || Response.error();
  }
}

async function cacheFreshFiles(cache, files) {
  const scope = new URL(self.registration.scope);
  const requests = files.map(file => {
    const url = new URL(file, scope);
    if (url.origin !== scope.origin || !url.pathname.startsWith(scope.pathname)) throw new Error('A cached shell asset must stay within the app origin and directory.');
    return new Request(url, { cache: 'reload' });
  });
  await cache.addAll(requests);
}

function validatePdfAssetList(files) {
  if (!Array.isArray(files) || !files.length) throw new Error('The PDF.js asset manifest must be a non-empty array.');
  const seen = new Set();
  return files.map(file => {
    if (typeof file !== 'string' || !file.startsWith('./vendor/pdfjs/') || !/^[A-Za-z0-9._/-]+$/i.test(file)) {
      throw new Error('The PDF.js asset manifest contains an invalid path.');
    }
    const parts = file.split('/');
    if (parts.some(part => !part || part === '.' || part === '..')) throw new Error('The PDF.js asset manifest contains an unsafe path.');
    if (seen.has(file)) throw new Error('The PDF.js asset manifest contains a duplicate path.');
    seen.add(file);
    return file;
  });
}

async function cacheOptionalAssets(cache) {
  const scope = new URL(self.registration.scope);
  const vocabularyUrl = new URL('institutional-terms.json', scope);
  await fetchAndCacheBounded(cache, vocabularyUrl, MAX_CATALOG_BYTES);

  const catalogUrl = new URL('plugin-catalog.json', scope);
  const catalogAsset = await fetchAndCacheBounded(cache, catalogUrl, MAX_CATALOG_BYTES);
  if (!catalogAsset) return;

  let catalog;
  try { catalog = await catalogAsset.response.json(); } catch { return; }
  if (catalog?.schema !== 'avelith.plugin-catalog.v1' || catalog.runtimeSchema !== 1 ||
      !Array.isArray(catalog.packages) || catalog.packages.length > 50) return;

  let totalBytes = 0;
  for (const item of catalog.packages) {
    if (item?.status !== 'approved' || !/^\.\/plugins\/[a-z0-9-]+\.json$/.test(item.packageUrl || '')) continue;
    const packageUrl = new URL(item.packageUrl, scope);
    if (packageUrl.origin !== scope.origin) continue;
    const asset = await fetchBounded(packageUrl, MAX_PLUGIN_BYTES);
    if (!asset) continue;
    if (totalBytes + asset.byteLength > MAX_PLUGIN_TOTAL_BYTES) break;
    totalBytes += asset.byteLength;
    await cache.put(packageUrl, asset.response.clone());
  }
}

self.addEventListener('install', event => event.waitUntil(
  caches.open(CACHE).then(async cache => {
    await cacheFreshFiles(cache, SHELL);
    const assetList = await cache.match(new URL('./pdfjs-assets.json', self.registration.scope));
    if (!assetList) throw new Error('The PDF.js asset manifest was not cached.');
    await cacheFreshFiles(cache, validatePdfAssetList(await assetList.json()));
    try { await cacheOptionalAssets(cache); } catch {}
  }).then(() => self.skipWaiting())
));

self.addEventListener('activate', event => event.waitUntil(
  caches.keys()
    .then(keys => Promise.all(keys
      .filter(key => (key.startsWith('lessonglyph-shell-') || key.startsWith('avelith-shell-') || key.startsWith('courseweft-shell-')) && key !== CACHE)
      .map(key => caches.delete(key))))
    .then(() => self.clients.claim())
));

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  if (url.pathname.endsWith('/institutional-terms.json') || url.pathname.endsWith('/plugin-catalog.json')) {
    event.respondWith(caches.open(CACHE).then(cache => networkFirstBounded(cache, event.request, MAX_CATALOG_BYTES)));
    return;
  }
  if (/\/plugins\/[a-z0-9-]+\.json$/i.test(url.pathname)) {
    event.respondWith(caches.open(CACHE).then(cache => networkFirstBounded(cache, event.request, MAX_PLUGIN_BYTES)));
    return;
  }

  if (/\/vendor\/tesseract\/(?:worker\.min\.js|tesseract-core\.js|tesseract-core\.wasm|lang\/eng\.traineddata\.gz)$/i.test(url.pathname)) {
    event.respondWith(caches.open(CACHE).then(cache => networkFirstBounded(cache, event.request, 5 * 1024 * 1024)));
    return;
  }

  if (event.request.mode === 'navigate') {
    const scopeUrl = new URL(self.registration.scope);
    const shellUrl = new URL('index.html', scopeUrl);
    const isShellEntry = url.pathname === scopeUrl.pathname || url.pathname === shellUrl.pathname;
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      try {
        const response = await fetch(event.request);
        const contentType = response.headers.get('content-type') || '';
        if (isShellEntry && response.ok && /text\/html/i.test(contentType)) {
          await cache.put(shellUrl, response.clone());
        }
        if (isShellEntry && !response.ok) return await cache.match(shellUrl) || response;
        return response;
      } catch (error) {
        if (isShellEntry) return await cache.match(shellUrl) || Response.error();
        throw error;
      }
    })());
    return;
  }

  // Only installed shell files and bounded catalogs above are cached; State API reads may contain learner progress.
  event.respondWith(caches.open(CACHE).then(cache => cache.match(event.request)).then(cached => cached || fetch(event.request)));
});





