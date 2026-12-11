var CACHE = "slk-v51";
/* The version number is derived from CACHE so bump.js (which updates CACHE and
   the index.html ?v= tags together) keeps this file in sync automatically. */
var VER = (CACHE.match(/v(\d+)/) || [])[1] || "";
/* Versioned assets are cached under their exact ?v= URL: the version IS the
   invalidation signal. This is why the SWR branch below must NOT ignoreSearch
   for scripts — doing so would serve v47 content to a v48 request forever. */
function vp(p) { return VER ? p + "?v=" + VER : p; }
var ASSETS = [
  "./",
  "./index.html",
  vp("./css/style.css"),
  vp("./js/facts.js"),
  vp("./js/i18n.js"),
  vp("./js/i18n.zh.js"),
  vp("./js/changelog.js"),
  "./js/config.js",
  vp("./js/app.js"),
  "./vendor/workbuddy-cloud-sdk.js",
  "./manifest.json",
  "./icons/icon.svg",
  "./icons/icon-180.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-512-maskable.png",
  "./og.png",
  "./photos/tvm.jpg",
  "./photos/gate.jpg",
  "./photos/ticket.jpg",
  "./photos/gate-open.jpg",
  "./icons/qr-live.svg",
  "./icons/qr-public.svg"
];

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(ASSETS); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.map(function (k) { return k === CACHE ? null : caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

/* A 403 is the share-code gate rejecting us, and 5xx is the host having a bad
   day — neither is a page the user can do anything with. Both fall back to the
   cached copy, otherwise an installed app goes blank the day the cookie lapses. */
function usable(res) {
  return res && res.status !== 403 && res.status !== 404 && res.status < 500;
}

/* ignoreSearch is used ONLY as a safety net for navigation (index.html has no
   ?v=) and for unversioned images. Versioned scripts must match exactly — see
   the note above vp(). */
function fromCache(req) {
  return caches.match(req, { ignoreSearch: true }).then(function (cached) {
    return cached || (req.mode === "navigate" ? caches.match("./index.html") : undefined);
  });
}

/* Airport / hotel Wi-Fi often connects but stalls. A bare fetch() in
   respondWith() can hang indefinitely and keep the cached copy unused, so
   race it against a short timeout and fall back to cache when it fires. */
var NET_TIMEOUT = 2500;
function withTimeout(promise, ms) {
  return new Promise(function (resolve) {
    var done = false;
    var timer = setTimeout(function () { if (!done) resolve(null); }, ms);
    promise.then(function (v) { if (!done) { done = true; clearTimeout(timer); resolve(v); } },
                 function (e) { if (!done) { done = true; clearTimeout(timer); resolve({ __netError: e }); } });
  });
}

/* Documents: network-first with a timeout, so a fresh deploy is seen at once
   but a slow airport network still yields to the cached copy after 2.5 s. */
function networkFirst(e) {
  return withTimeout(fetch(e.request), NET_TIMEOUT).then(function (res) {
    if (res && res.__netError) return fromCache(e.request);
    if (!res) return fromCache(e.request);
    if (res.status === 200) {
      var copy = res.clone();
      caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
    }
    if (!usable(res)) {
      return fromCache(e.request).then(function (cached) { return cached || res; });
    }
    return res;
  });
}

/* Scripts, styles and the SDK: stale-while-revalidate. Hand over the cached
   copy immediately (fast first paint on slow Wi-Fi), refresh in the background
   for next time. The cache key includes ?v=, so an incremented version always
   misses the old cache and pulls the new build — freshness does not regress. */
function staleWhileRevalidate(e) {
  var req = e.request;
  return caches.match(req).then(function (cached) {
    var updating = fetch(req).then(function (res) {
      if (res && res.status === 200) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(req, copy); });
      }
      return res;
    }).catch(function () { return null; });
    if (cached) return cached;            /* serve now, refresh next visit */
    return updating.then(function (res) { return res || fromCache(req); });
  });
}

self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  var url = e.request.url;
  var isDoc = e.request.mode === "navigate";
  var isLiveConfig = url.indexOf("config.js") > -1 || url.indexOf("facts.js") > -1 || url.indexOf("i18n.js") > -1 || url.indexOf("i18n.zh.js") > -1 || url.indexOf("changelog.js") > -1 || url.indexOf("app.js") > -1 || url.indexOf("style.css") > -1 || url.indexOf("workbuddy-cloud-sdk.js") > -1;
  if (isDoc) { e.respondWith(networkFirst(e)); return; }
  if (isLiveConfig) { e.respondWith(staleWhileRevalidate(e)); return; }
  /* Images and icons: cache-first, still tolerant of a stray query string. */
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then(function (cached) {
      if (cached) return cached;
      /* Only same-origin replies are cached: a third-party 200 would otherwise
         land in our cache under a foreign URL. */
      var sameOrigin = url.indexOf(self.location.origin) === 0;
      return fetch(e.request).then(function (res) {
        if (res && res.status === 200 && sameOrigin) {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
        }
        return res;
      }).catch(function () {
        if (e.request.mode === "navigate") return caches.match("./index.html");
      });
    })
  );
});
