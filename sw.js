const BUILD_TAG = "4d73443c54";
const SALT_B64 = "8UfI4W4Qg9uaptaI3V69OA==";
const DB_NAME = 'dyad_ark_sw_v2';
const STORE_NAME = 'keys';
const MIME_BY_EXT = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.mp3': 'audio/mpeg',
  '.ogg': 'audio/ogg',
  '.wav': 'audio/wav',
  '.ico': 'image/x-icon'
};

let activeKey = null;
let activeBuildTag = BUILD_TAG;
const mediaCache = new Map();

function getMime(relPath) {
  const dot = relPath.lastIndexOf('.');
  const ext = dot >= 0 ? relPath.slice(dot).toLowerCase() : '';
  return MIME_BY_EXT[ext] || 'application/octet-stream';
}

function openKeyDb() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      if (!req.result.objectStoreNames.contains(STORE_NAME)) {
        req.result.createObjectStore(STORE_NAME);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function saveRawKey(rawBytes) {
  const db = await openKeyDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).put({ salt: SALT_B64, raw: rawBytes }, 'aes');
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

async function loadRawKey() {
  const db = await openKeyDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readonly');
    const req = tx.objectStore(STORE_NAME).get('aes');
    req.onsuccess = () => {
      const val = req.result;
      if (val && val.salt === SALT_B64 && val.raw) {
        resolve(val.raw);
      } else {
        resolve(null);
      }
    };
    req.onerror = () => reject(req.error);
  });
}

async function clearStoredKey() {
  activeKey = null;
  mediaCache.clear();
  try {
    const db = await openKeyDb();
    await new Promise((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete('aes');
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
  } catch (_) {}
}

async function importAesKey(rawBytes) {
  return crypto.subtle.importKey('raw', rawBytes, { name: 'AES-GCM' }, false, ['decrypt']);
}

async function getAesKey() {
  if (activeKey) return activeKey;
  try {
    const raw = await loadRawKey();
    if (!raw) return null;
    activeKey = await importAesKey(raw);
    return activeKey;
  } catch (_) {
    return null;
  }
}

async function decryptAssetBuffer(encBuf, key) {
  const bytes = new Uint8Array(encBuf);
  const flag = bytes[0];
  const iv = bytes.subarray(1, 13);
  const cipher = bytes.subarray(13);
  const plainBuf = await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, cipher);
  if (flag === 1) {
    const ds = new DecompressionStream('gzip');
    return new Response(new Blob([plainBuf]).stream().pipeThrough(ds)).arrayBuffer();
  }
  return plainBuf;
}

function buildRangeResponse(buf, rangeHeader, mime) {
  const total = buf.byteLength;
  const match = /bytes=(\d*)-(\d*)/.exec(rangeHeader);
  if (!match) {
    return new Response(buf, {
      status: 200,
      headers: {
        'Content-Type': mime,
        'Content-Length': String(total),
        'Accept-Ranges': 'bytes',
        'Cache-Control': 'no-store'
      }
    });
  }
  const start = match[1] ? Number(match[1]) : 0;
  const end = match[2] ? Math.min(Number(match[2]), total - 1) : total - 1;
  if (Number.isNaN(start) || Number.isNaN(end) || start > end || start >= total) {
    return new Response(null, {
      status: 416,
      headers: { 'Content-Range': 'bytes */' + total }
    });
  }
  const slice = buf.slice(start, end + 1);
  return new Response(slice, {
    status: 206,
    headers: {
      'Content-Type': mime,
      'Content-Range': 'bytes ' + start + '-' + end + '/' + total,
      'Content-Length': String(slice.byteLength),
      'Accept-Ranges': 'bytes',
      'Cache-Control': 'no-store'
    }
  });
}

function putMediaCache(key, buf) {
  if (mediaCache.has(key)) mediaCache.delete(key);
  mediaCache.set(key, buf);
  if (mediaCache.size > 4) {
    const oldest = mediaCache.keys().next().value;
    if (oldest) mediaCache.delete(oldest);
  }
}

async function handleEncryptedFetch(request, relPath) {
  const key = await getAesKey();
  const gateUrl = new URL('./', self.registration.scope).href;
  if (!key) {
    if (request.mode === 'navigate' || relPath === 'app.html') {
      return Response.redirect(gateUrl, 302);
    }
    return new Response('Unauthorized', { status: 401 });
  }

  const mime = getMime(relPath);
  const isMedia = mime.startsWith('audio/');
  const rangeHeader = request.headers.get('range');

  if (isMedia && mediaCache.has(relPath)) {
    const cached = mediaCache.get(relPath);
    return rangeHeader
      ? buildRangeResponse(cached, rangeHeader, mime)
      : new Response(cached, {
          status: 200,
          headers: {
            'Content-Type': mime,
            'Content-Length': String(cached.byteLength),
            'Accept-Ranges': 'bytes',
            'Cache-Control': 'no-store'
          }
        });
  }

  const isHashed = relPath.startsWith('assets/');
  const encPath = 'enc/' + relPath + '.enc' + (isHashed ? '' : '?v=' + activeBuildTag);
  const encUrl = new URL(encPath, self.registration.scope).href;
  const res = await fetch(encUrl, { cache: isHashed ? 'force-cache' : 'no-cache' });
  if (!res.ok) {
    if (request.mode === 'navigate') {
      return Response.redirect(gateUrl, 302);
    }
    return new Response('Not found', { status: res.status });
  }

  try {
    const plainBuf = await decryptAssetBuffer(await res.arrayBuffer(), key);
    if (isMedia) {
      putMediaCache(relPath, plainBuf);
    }
    if (rangeHeader) {
      return buildRangeResponse(plainBuf, rangeHeader, mime);
    }
    return new Response(plainBuf, {
      status: 200,
      headers: {
        'Content-Type': mime,
        'Content-Length': String(plainBuf.byteLength),
        'Accept-Ranges': 'bytes',
        'Cache-Control': 'no-store'
      }
    });
  } catch (_) {
    await clearStoredKey();
    if (request.mode === 'navigate') {
      return Response.redirect(gateUrl, 302);
    }
    return new Response('Decrypt failed', { status: 401 });
  }
}

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('message', (event) => {
  const data = event.data || {};
  const port = event.ports && event.ports[0];
  if (data.type === 'SET_KEY' && data.rawKey) {
    event.waitUntil(
      (async () => {
        const rawBytes = new Uint8Array(data.rawKey);
        activeKey = await importAesKey(rawBytes);
        if (data.buildTag) activeBuildTag = data.buildTag;
        await saveRawKey(rawBytes);
        if (port) port.postMessage({ ok: true });
      })().catch((err) => {
        if (port) port.postMessage({ ok: false, error: String(err) });
      })
    );
  } else if (data.type === 'CLEAR_KEY') {
    event.waitUntil(
      clearStoredKey().then(() => {
        if (port) port.postMessage({ ok: true });
      })
    );
  }
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const reqUrl = new URL(event.request.url);
  if (reqUrl.origin !== self.location.origin) return;
  const scopePath = new URL(self.registration.scope).pathname;
  if (!reqUrl.pathname.startsWith(scopePath)) return;
  const relPath = decodeURIComponent(reqUrl.pathname.slice(scopePath.length));
  if (
    relPath === '' ||
    relPath === 'index.html' ||
    relPath === 'sw.js' ||
    relPath.startsWith('enc/')
  ) {
    return;
  }
  event.respondWith(handleEncryptedFetch(event.request, relPath));
});
