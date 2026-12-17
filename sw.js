// Service Worker (Vorlage – beim Build wird die Dateiliste eingesetzt, siehe vite.config.js).
// - Installation: komplette App inkl. Engine (WASM) und Eröffnungsbuch vorab cachen → voll offline nutzbar
// - Navigation: Netzwerk zuerst, offline → zwischengespeicherte index.html
// - App-Dateien: Cache zuerst
// - Avatare von Chess.com: Cache zuerst (offline sichtbar)
// - Chess.com-API: nie cachen (Daten liegen in IndexedDB)
// - Erinnerungen: "periodicsync" prüft fällige Puzzles und zeigt eine Benachrichtigung

const BUILD = 'mxr6omaw';
const FILES = ["./","./index.html","./assets/source-serif-4-cyrillic-ext-wght-normal-DHTKMUil.woff2","./assets/source-serif-4-greek-wght-normal-BpXpdlRW.woff2","./assets/source-serif-4-latin-wght-normal-DMe4EKeb.woff2","./assets/source-serif-4-vietnamese-wght-normal-BsaNuasd.woff2","./assets/source-serif-4-latin-ext-wght-normal-BVZ5su8S.woff2","./assets/source-serif-4-cyrillic-wght-normal-B1g8a0vD.woff2","./assets/index-Crgpw9o2.css","./assets/versus-Cz_uF0oR.css","./assets/trailer-C8h3GZ82.css","./assets/finisher-B-0IfEQu.css","./assets/tacticFlash-BH3Im9FD.css","./assets/cine-BJbh2s_U.css","./assets/index-ezZ4gWFr.js","./assets/home-C1jwq8Ud.js","./assets/menu-B_j2J-Vs.js","./assets/games--nDfKMF9.js","./assets/game-cuG5LdlQ.js","./assets/dashboard-BeN7F0XV.js","./assets/coach-CpXWt3Nv.js","./assets/training-weg5Xo1b.js","./assets/dashCharts-BRiG4Kj8.js","./assets/stats-D3VIhMkt.js","./assets/versus-D7xMXGDF.js","./assets/trainerBoard-D7e82PGj.js","./assets/glyphBoard-Byg0DAnu.js","./assets/staticBoard-C1uE3XUv.js","./assets/profile-CJ-OEG2u.js","./assets/importDialog-pz0notok.js","./assets/settings-DOUl3U8w.js","./assets/exportImage-BMRxINvR.js","./assets/notation-DEpnJFVj.js","./assets/cinema-DRqJD_d2.js","./assets/format-BwYppMK_.js","./assets/hero-R-ITbiIc.js","./assets/index-drlazH0j.js","./assets/openings-e50fTZHQ.js","./assets/casket-CpLkHbr2.js","./assets/keychain3d-C8ybrPjU.js","./assets/clock-xwgxK5hr.js","./assets/scale-CP0pDT2X.js","./assets/machine-B4d6myGK.js","./assets/mvp-DddzERmW.js","./assets/relief-Bgc6omT7.js","./assets/trailer-Dwd39Qzz.js","./assets/index-DXOxzwtE.js","./assets/finisher-DlrdMARt.js","./assets/spotlight-CJQ83Tkw.js","./assets/inksac-BS4a8DOy.js","./assets/tacticFlash-D3MVAJW0.js","./assets/promotion-BvFQF98h.js","./assets/stalemate-BJCfjS57.js","./assets/repetition-CTuAqggJ.js","./assets/cine-CuxO6of5.js","./assets/stage-CMO_jljj.js","./assets/trophy-aCdxTU9U.js","./assets/three.module-D-c8iEgt.js","./assets/RoomEnvironment-ncIXZHr7.js","./assets/models-CBPTNMEy.js","./assets/RoundedBoxGeometry-CipQFZUo.js","./assets/glb-Dva52DYr.js","./assets/board3d-osdptQT-.js","./assets/props-C0CQ81xL.js","./assets/medals-Btp3hJ1e.js","./assets/levelmap-QrjUwXs3.js","./assets/forgeCase-BwW0FzyD.js","./assets/mountain-Cq0UCZLm.js","./assets/inkStory-gykbAYaM.js","./assets/shot-CYR7W9Pl.js","./assets/bookshelf-C7TioXlt.js","./assets/openingLines-BUKseFdn.js","./assets/duel-BkxJPFgO.js","./assets/qrcode-TX7ZlNo8.js","./assets/card-B0y_ywdm.js","./assets/workshop-DnPC0Bdl.js","./assets/node.browser-Lg_oR8pb.js","./assets/node.browser-DiR8DMLW.js","./charms/dashboard.webp","./charms/games.webp","./charms/profile.webp","./charms/settings.webp","./charms/training.webp","./charms/versus.webp","./engine/stockfish.js","./engine/stockfish.wasm","./icons/apple-touch-icon.png","./icons/icon-192.png","./icons/icon-512.png","./icons/icon-maskable-512.png","./icons/icon.svg","./manifest.webmanifest","./models/bench.glb","./models/bishop.glb","./models/casket.glb","./models/clock.glb","./models/gear.glb","./models/king.glb","./models/knight.glb","./models/pawn.glb","./models/queen.glb","./models/rook.glb","./models/scalestand.glb","./models/trophy.glb","./puzzles/index.json","./puzzles/p1000.json","./puzzles/p1100.json","./puzzles/p1200.json","./puzzles/p1300.json","./puzzles/p1400.json","./puzzles/p1500.json","./puzzles/p1600.json","./puzzles/p1700.json","./puzzles/p1800.json","./puzzles/p1900.json","./puzzles/p2000.json","./puzzles/p2100.json","./puzzles/p2200.json","./puzzles/p2300.json","./puzzles/p2400.json","./puzzles/p2500.json","./puzzles/p2600.json","./puzzles/p2700.json","./puzzles/p2800.json","./puzzles/p400.json","./puzzles/p500.json","./puzzles/p600.json","./puzzles/p700.json","./puzzles/p800.json","./puzzles/p900.json"];
const CACHE = `sb-${BUILD}`;
const IMAGES = 'sb-images';

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches
      .open(CACHE)
      .then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' }))))
      // Erste Installation sofort aktivieren; Updates warten auf Bestätigung in der App
      .then(() => self.registration.active || self.skipWaiting()),
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('sb-') && k !== CACHE && k !== IMAGES).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('message', (e) => {
  if (e.data?.type === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  // Android „Teilen“: Screenshot ins Freie Brett
  if (req.method === 'POST' && new URL(req.url).pathname.endsWith('/share-target')) {
    e.respondWith(
      (async () => {
        try {
          const file = (await req.formData()).get('image');
          if (file && file.size) {
            const c = await caches.open('lc-share');
            await c.put(new URL('shared-image', self.registration.scope).href, new Response(file, { headers: { 'content-type': file.type || 'image/png' } }));
          }
        } catch {}
        return Response.redirect(new URL('./#/training?tab=sandbox&shot=shared', self.registration.scope).href, 303);
      })(),
    );
    return;
  }
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.hostname.endsWith('chess.com') && url.hostname.startsWith('api.')) return;
  if (url.hostname === 'api.anthropic.com') return;
  // Große Engine (~79 MB, mehrere Worker) nicht über den Service Worker leiten –
  // der normale HTTP-Cache übernimmt das; offline fällt die App auf die kleine Engine zurück.
  if (url.pathname.includes('/engine/full/')) return;

  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put('./index.html', copy));
          return res;
        })
        .catch(() => caches.match('./index.html', { ignoreSearch: true, ignoreVary: true })),
    );
    return;
  }
  if (url.origin === self.location.origin) {
    e.respondWith(caches.match(req, { ignoreSearch: true, ignoreVary: true }).then((hit) => hit || fetch(req).then((res) => putIn(CACHE, req, res))));
    return;
  }
  if (req.destination === 'image') {
    e.respondWith(caches.match(req, { ignoreVary: true }).then((hit) => hit || fetch(req).then((res) => putIn(IMAGES, req, res)).catch(() => Response.error())));
  }
});

function putIn(name, req, res) {
  if (res.ok || res.type === 'opaque') {
    const copy = res.clone();
    caches.open(name).then((c) => c.put(req, copy));
  }
  return res;
}

// ---------- Erinnerungen ----------
self.addEventListener('periodicsync', (e) => {
  if (e.tag === 'puzzle-reminder') e.waitUntil(remind());
  if (e.tag === 'revanche-letters') e.waitUntil(letters());
});

// ---------- Push: Partie beendet (Supabase-Funktion „game-push“) ----------
self.addEventListener('push', (e) => {
  let d = {};
  try {
    d = e.data ? e.data.json() : {};
  } catch {
    d = { body: e.data ? e.data.text() : '' };
  }
  e.waitUntil(
    self.registration.showNotification(d.title || 'LucidChess', {
      body: d.body || '',
      icon: './icons/icon-192.png',
      badge: './icons/icon-192.png',
      tag: d.tag || 'lucidchess',
      data: { url: d.url || '#/games' },
    }),
  );
});

self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  // Partie-Nachrichten bringen ihr Ziel mit, die Puzzle-Erinnerung führt zum Training
  const path = e.notification.data?.url || '#/training';
  const target = new URL('./' + path, self.registration.scope).href;
  e.waitUntil(
    (async () => {
      const list = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
      const win = list.find((c) => 'focus' in c);
      if (!win) return self.clients.openWindow(target);
      // Offene App nach vorn holen und zur Partie springen (klappt auch dort, wo navigate() fehlt)
      await win.focus();
      win.postMessage({ type: 'open-route', hash: path });
    })(),
  );
});

function idb() {
  return new Promise((ok, fail) => {
    const r = indexedDB.open('schachblick');
    r.onsuccess = () => ok(r.result);
    r.onerror = () => fail(r.error);
  });
}
const get = (db, store, key) =>
  new Promise((ok) => {
    const q = db.transaction(store).objectStore(store).get(key);
    q.onsuccess = () => ok(q.result);
    q.onerror = () => ok(null);
  });
const all = (db, store, index, key) =>
  new Promise((ok) => {
    const q = db.transaction(store).objectStore(store).index(index).getAll(key);
    q.onsuccess = () => ok(q.result || []);
    q.onerror = () => ok([]);
  });

// Revanche-Briefe der Bots: fällige, noch nicht gemeldete Briefe als Benachrichtigung
async function letters() {
  const db = await idb();
  const r = (await get(db, 'meta', 'revanche'))?.value;
  if (!r?.enabled) return;
  const sent = new Set(r.notified || []);
  const due = (r.letters || []).filter((l) => l.due <= Date.now() && !sent.has(l.id)).slice(0, 2);
  for (const l of due) {
    await self.registration.showNotification(l.title, { body: l.body, icon: './icons/icon-192.png', badge: './icons/icon-192.png', tag: l.id, data: { url: '#/training?tab=bots' } });
    sent.add(l.id);
  }
  if (!due.length) return;
  await new Promise((ok) => {
    const tx = db.transaction('meta', 'readwrite');
    tx.objectStore('meta').put({ key: 'revanche', value: { ...r, notified: [...sent].slice(-200) } });
    tx.oncomplete = tx.onerror = () => ok();
  });
}

async function remind() {
  const db = await idb();
  const r = (await get(db, 'meta', 'reminder'))?.value;
  if (!r?.enabled || !r.account) return;
  const [hh, mm] = (r.time || '18:00').split(':').map(Number);
  const now = new Date();
  if (now.getHours() * 60 + now.getMinutes() < hh * 60 + mm) return;
  const day = now.toLocaleDateString('sv-SE');
  const stats = (await get(db, 'meta', `puzzleStats:${r.account}`))?.value;
  if ((stats?.days?.[day] || 0) >= (r.goal || 5)) return;
  const due = (await all(db, 'puzzles', 'account', r.account)).filter((p) => p.due <= Date.now()).length;
  if (!due) return;
  await self.registration.showNotification('Zeit für deine Puzzles', {
    body: `${due} Puzzles aus deinen eigenen Fehlern warten auf dich.`,
    icon: './icons/icon-192.png',
    badge: './icons/icon-192.png',
    tag: 'puzzle-reminder',
  });
}
