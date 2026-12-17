/* Horae service worker.
   Rendered by Hugo from assets/horae/sw.js — VERSION is the same build stamp the
   page passes to office.js as DATA_VER, so each deploy is a new cache.
   Strategy: everything the Hours need is precached at install (the app page,
   every /data/*.json at its ?v= URL, the Exsurge script, the icons) and served
   cache-first; a new deploy installs a new worker, which replaces the old cache. */
"use strict";
var VERSION = "{{ .ver }}";
var CACHE = "horae-" + VERSION;
var SCOPE = "{{ .scope }}";
var DATA_BASE = "/data/";
var EXSURGE = {{ .exsurge | jsonify }};
var DATA = {{ .data | jsonify }};
var PRECACHE = [SCOPE, SCOPE + "manifest.webmanifest",
  SCOPE + "icons/icon.svg", SCOPE + "icons/icon-192.png", SCOPE + "icons/icon-512.png",
  SCOPE + "icons/apple-touch-icon.png"]
  .concat(DATA.map(function (n) { return DATA_BASE + n + "?v=" + VERSION; }));

// A navigation can't be answered with a response that was itself redirected.
function unredirect(r) {
  if (!r || !r.redirected) return Promise.resolve(r);
  return r.blob().then(function (b) { return new Response(b, { status: r.status, statusText: r.statusText, headers: r.headers }); });
}

self.addEventListener("install", function (event) {
  event.waitUntil(caches.open(CACHE).then(function (cache) {
    var core = Promise.all(PRECACHE.map(function (u) {
      return fetch(new Request(u, { cache: "reload" })).then(function (r) {
        if (!r.ok) throw new Error("precache " + u + " → " + r.status);
        return unredirect(r).then(function (clean) { return cache.put(u, clean); });
      });
    }));
    // Exsurge lives on a CDN. Cache it if we can; never let it block the install
    // (said mode and all texts still work without it).
    var chant = fetch(EXSURGE, { mode: "cors", cache: "reload" })
      .then(function (r) { return r.ok ? r : fetch(EXSURGE, { mode: "no-cors" }); })
      .catch(function () { return fetch(EXSURGE, { mode: "no-cors" }); })
      .then(function (r) { return cache.put(EXSURGE, r); })
      .catch(function () {});
    return Promise.all([core, chant]);
  }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener("activate", function (event) {
  event.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k.indexOf("horae-") === 0 && k !== CACHE; })
      .map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

function fromCache(req, opts) {
  return caches.open(CACHE).then(function (c) { return c.match(req, opts); });
}
function cacheFirst(req, key, putIfMissing) {
  return fromCache(key || req).then(function (hit) {
    if (hit) return hit;
    return fetch(req).then(function (r) {
      if (putIfMissing && r && (r.ok || r.type === "opaque")) {
        var copy = r.clone();
        caches.open(CACHE).then(function (c) { c.put(key || req, copy); });
      }
      return r;
    }, function (err) {
      // Offline and not under this exact URL: any cached copy of the file will do.
      return fromCache(key || req, { ignoreSearch: true }).then(function (loose) {
        if (loose) return loose;
        throw err;
      });
    });
  });
}

self.addEventListener("fetch", function (event) {
  var req = event.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);

  if (req.mode === "navigate") {
    // The app page itself, with or without ?date=…
    if (url.origin === self.location.origin &&
        (url.pathname === SCOPE || url.pathname === SCOPE + "index.html")) {
      event.respondWith(fromCache(SCOPE).then(function (hit) {
        return hit || fetch(req);
      }));
    }
    return;
  }
  if (url.href === EXSURGE) { event.respondWith(cacheFirst(req, EXSURGE, true)); return; }
  if (url.origin === self.location.origin &&
      (url.pathname.indexOf(DATA_BASE) === 0 || url.pathname.indexOf(SCOPE) === 0)) {
    event.respondWith(cacheFirst(req, null, true));
  }
});
