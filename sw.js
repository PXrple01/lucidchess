// Service Worker (Vorlage – beim Build wird die Dateiliste eingesetzt, siehe vite.config.js).
// - Installation: komplette App inkl. Engine (WASM) und Eröffnungsbuch vorab cachen → voll offline nutzbar.
//   Bei einem Update werden unveränderte Dateien (gleicher Inhalts-Hash) aus dem alten Cache übernommen,
//   nur Geändertes wird neu geladen.
// - Navigation: Netzwerk zuerst, offline → zwischengespeicherte index.html
// - App-Dateien: Cache zuerst
// - Avatare von Chess.com: Cache zuerst (offline sichtbar)
// - Chess.com-API: nie cachen (Daten liegen in IndexedDB)
// - Erinnerungen: "periodicsync" prüft fällige Puzzles und zeigt eine Benachrichtigung

const BUILD = 'mxu3nvk7';
const FILES = [["./",""],["./index.html",""],["./assets/source-serif-4-cyrillic-ext-wght-normal-DHTKMUil.woff2","d0584e39fde6"],["./assets/source-serif-4-cyrillic-wght-normal-B1g8a0vD.woff2","13f8b59da295"],["./assets/source-serif-4-greek-wght-normal-BpXpdlRW.woff2","66f7153d144a"],["./assets/source-serif-4-vietnamese-wght-normal-BsaNuasd.woff2","a282d043227b"],["./assets/source-serif-4-latin-ext-wght-normal-BVZ5su8S.woff2","d903af399404"],["./assets/source-serif-4-latin-wght-normal-DMe4EKeb.woff2","fb34450b3254"],["./assets/index-Dq_FGNLd.css","6c1b56bc4285"],["./assets/versus-Cz_uF0oR.css","2f9a5dd81599"],["./assets/trailer-C8h3GZ82.css","19fb6d292d7e"],["./assets/finisher-B-0IfEQu.css","a852a4b3be2e"],["./assets/core-tn0RQdqM.css","07a059b9dadd"],["./assets/cine-Dg6i7PNP.css","c599884653ba"],["./assets/tacticFlash-BH3Im9FD.css","52848b47cfc9"],["./assets/index-ni5Havbq.js","1e77b705827c"],["./assets/quickSearch-wSyfvj9z.js","f88b23627898"],["./assets/home-D8NPT6B4.js","cc1bb7127f80"],["./assets/menu-bdpoUVw3.js","9135ce4f28e1"],["./assets/games-DLJK8k5Z.js","782690c9291b"],["./assets/game-DHlSjtAL.js","8eff72ea397e"],["./assets/today-B8vXkUzN.js","b1b1c943642c"],["./assets/dashboard-DR-cDSJ5.js","5e8360b973ad"],["./assets/coach-fLN6njNb.js","4bcc82b207dc"],["./assets/training-CrAB9ohT.js","139506ec407d"],["./assets/bots-I7u31ZlI.js","67db7550878a"],["./assets/dashCharts-CxKtou6R.js","679d63881b1a"],["./assets/stats-CqPAvb6e.js","34bd2d10baea"],["./assets/versus-DZlX0PAN.js","fd9901fb9daf"],["./assets/trainerBoard-DgqXOVaf.js","571216e56d0c"],["./assets/glyphBoard-Byg0DAnu.js","553e918428fd"],["./assets/staticBoard-C1uE3XUv.js","67b51ef13cd1"],["./assets/profile-CAghULhj.js","72c4bb332266"],["./assets/importDialog-Drtykx8D.js","edec381f9c71"],["./assets/settings-BWCGMRe1.js","5ec92158deff"],["./assets/backup-CAfxF6OV.js","06371ef39ba5"],["./assets/claude-Bf4tpldV.js","9a3379fe98b4"],["./assets/exportImage-B_n46Yug.js","d6fe69a5d32a"],["./assets/notation-vTCrINQi.js","055a20d5eec3"],["./assets/cinema-LGCoRDx0.js","f5cd4b2c869f"],["./assets/format-B_exnC0m.js","4803adc2af04"],["./assets/hero-BXt5qhEP.js","e4113221e3a9"],["./assets/index-drlazH0j.js","b304b02905df"],["./assets/en-DvNLKEDE.js","b9ce0c1fc0f8"],["./assets/openings-e50fTZHQ.js","58908a72107d"],["./assets/casket-QA8LVBOS.js","532953b52941"],["./assets/keychain3d-CwBvzvgv.js","4f4cd0239e16"],["./assets/clock-Den5YBfS.js","3e1cb3859f03"],["./assets/scale-CM5VuU70.js","1ddf67a71ad4"],["./assets/machine-uolY31S2.js","8e2c5b36ec2d"],["./assets/mvp-ClLXVED5.js","38ebc1c67647"],["./assets/relief-B3OMSpkJ.js","b8edff40343e"],["./assets/trailer-Ci9ftJZ6.js","c3867436dd4a"],["./assets/index-WIfcvv3U.js","78963cc47b6d"],["./assets/finisher-DwNOpb9U.js","fcd6f2126a1e"],["./assets/core-id3CxPCx.js","e6bd39adf6c0"],["./assets/spotlight-CjDHscNJ.js","fd4d8317c7aa"],["./assets/stage-9TeatVxl.js","b49b1946e639"],["./assets/three.module-DAfjJb5G.js","45e0cd7456e6"],["./assets/RoomEnvironment-Cwdk_cOz.js","7489f579eed8"],["./assets/models-Chl6Sp-v.js","da6379db8096"],["./assets/RoundedBoxGeometry-CkxBwPtX.js","3de382969c08"],["./assets/glb-lq8a0JFU.js","c4e64d163d03"],["./assets/board3d-Dv57uMid.js","89d6705d4a7c"],["./assets/props-NX69VaTe.js","1bd45ee495ac"],["./assets/cine-B6KNwZvz.js","d1dc1cec7615"],["./assets/slice-CyGHtcZD.js","5e44aa9b1ee9"],["./assets/inksac-s5KiPSSF.js","9dd27448d141"],["./assets/tacticFlash-DDlJj0hG.js","7b605c8784f0"],["./assets/promotion-kptLhgrL.js","79bfdfad3dc9"],["./assets/stalemate-XE5zfqiI.js","5974f7cb5384"],["./assets/repetition-DOWaRd-A.js","d213df6861e6"],["./assets/trophy-Bco8ZAQz.js","971b2778ce42"],["./assets/medals-Bte9AiIO.js","795eb546a529"],["./assets/levelmap-Dl_lEBi7.js","d31710b3b975"],["./assets/forgeCase-V4ZPaSLB.js","51526912a069"],["./assets/mountain-DZZVWm3W.js","99e153295494"],["./assets/inkStory-DKQcz5Ju.js","a1fa6aa22e78"],["./assets/shot-CRUIgjnx.js","9bad35c02664"],["./assets/bookshelf-D2yfh5Dg.js","d793f7517d5f"],["./assets/openingLines-BUKseFdn.js","5173dc4d60c4"],["./assets/duel-luqGKmNG.js","df2194fa7b56"],["./assets/qrcode-TX7ZlNo8.js","706c1ef283e0"],["./assets/card-By5RiHNw.js","a37f277990e4"],["./assets/workshop-BrYmYMJB.js","b0affded8449"],["./assets/node.browser-CRVPmeW1.js","3272fca6ff77"],["./assets/node.browser-CfuFHOQk.js","849cd4768b38"],["./assets/tempest-DCygNxN_.js","5507e5ff358b"],["./assets/tidalEffects-BFd_179h.js","6d9eaccec72f"],["./assets/tidal-PsUugbjr.js","6dd1302f702e"],["./assets/sea-BoMl3xWX.js","7031ffb33f67"],["./assets/ninja-CQ5aokxr.js","8d785ec00642"],["./charms/dashboard.webp","8152d9f00f6f"],["./charms/games.webp","7f5326ddc695"],["./charms/profile.webp","51ea49601dfa"],["./charms/settings.webp","ba447c14bf88"],["./charms/training.webp","e6d0a85244b8"],["./charms/versus.webp","a304b3bd8509"],["./engine/stockfish.js","679cb1cee9cf"],["./engine/stockfish.wasm","94d63a5379df"],["./icons/apple-touch-icon.png","e00e201f21d4"],["./icons/icon-192.png","8c4dd8d76d83"],["./icons/icon-512.png","33f1dacf797b"],["./icons/icon-maskable-512.png","236e48429989"],["./icons/icon.svg","bb3f2793c233"],["./manifest.webmanifest","77134715453b"],["./models/bench.glb","b78c0ef13523"],["./models/bishop.glb","80182d0028ff"],["./models/casket.glb","06f455fb2bbe"],["./models/clock.glb","6dc10711d727"],["./models/gear.glb","491889a8a53e"],["./models/king.glb","21ec4e92adb2"],["./models/knight.glb","fe0423c3d8d3"],["./models/pawn.glb","eca154182262"],["./models/queen.glb","7c4e02595236"],["./models/rook.glb","ec781f2bd8c4"],["./models/scalestand.glb","c95a7990a3d0"],["./models/trophy.glb","ba839c4a6536"],["./puzzles/index.json","814a6d886924"],["./puzzles/p1000.json","5a1b020af57d"],["./puzzles/p1100.json","de3fa4d1842c"],["./puzzles/p1200.json","d0120ef2a883"],["./puzzles/p1300.json","4471270914f9"],["./puzzles/p1400.json","446666c3dc5c"],["./puzzles/p1500.json","b0a737534072"],["./puzzles/p1600.json","6371c24e4142"],["./puzzles/p1700.json","928903ef8ecb"],["./puzzles/p1800.json","051a4c7b9310"],["./puzzles/p1900.json","064046b77f7c"],["./puzzles/p2000.json","4b5d5a3eb843"],["./puzzles/p2100.json","c432e04e4ac2"],["./puzzles/p2200.json","f68382754736"],["./puzzles/p2300.json","20f545d4b19e"],["./puzzles/p2400.json","aebaf483da34"],["./puzzles/p2500.json","4f2b17088973"],["./puzzles/p2600.json","a61b30499e3a"],["./puzzles/p2700.json","a10300f03a8b"],["./puzzles/p2800.json","085d9e879338"],["./puzzles/p400.json","e324c5f3a4b5"],["./puzzles/p500.json","e6674aa804a6"],["./puzzles/p600.json","11415f608a54"],["./puzzles/p700.json","591b6a6627a9"],["./puzzles/p800.json","6ea1022b678a"],["./puzzles/p900.json","361af831891a"]]; // [[Pfad, Inhalts-Hash]]
const CACHE = `sb-${BUILD}`;
const IMAGES = 'sb-images';

const TAG = 'x-lc-v';
self.addEventListener('install', (e) => {
  e.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE);
      const old = await Promise.all((await caches.keys()).filter((k) => k.startsWith('sb-') && k !== CACHE && k !== IMAGES).map((k) => caches.open(k)));
      await Promise.all(
        FILES.map(async ([f, v]) => {
          const req = new Request(f);
          if (v) {
            for (const oc of old) {
              const hit = await oc.match(req);
              if (hit && hit.headers.get(TAG) === v) return cache.put(req, hit);
            }
          }
          const res = await fetch(new Request(f, { cache: 'reload' }));
          if (!res.ok) throw new Error(`${f}: ${res.status}`);
          if (!v) return cache.put(req, res);
          const headers = new Headers(res.headers);
          headers.set(TAG, v);
          return cache.put(req, new Response(res.body, { status: res.status, statusText: res.statusText, headers }));
        }),
      );
      // Erste Installation sofort aktivieren; Updates warten auf Bestätigung in der App
      if (!self.registration.active) await self.skipWaiting();
    })(),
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
