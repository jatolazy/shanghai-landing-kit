var CACHE = "slk-v46";
var ASSETS = [
  "./",
  "./index.html",
  "./css/style.css",
  "./js/i18n.js",
  "./js/config.js",
  "./js/app.js",
  "./vendor/workbuddy-cloud-sdk.js",
  "./manifest.json",
  "./icons/icon.svg",
  "./icons/icon-180.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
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

function fromCache(req) {
  return caches.match(req).then(function (cached) {
    return cached || (req.mode === "navigate" ? caches.match("./index.html") : undefined);
  });
}

function networkFirst(e) {
  return fetch(e.request).then(function (res) {
    if (res && res.status === 200) {
      var copy = res.clone();
      caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
    }
    if (!usable(res)) {
      return fromCache(e.request).then(function (cached) { return cached || res; });
    }
    return res;
  }).catch(function () {
    return fromCache(e.request);
  });
}

self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  var url = e.request.url;
  var isDoc = e.request.mode === "navigate";
  var isLiveConfig = url.indexOf("config.js") > -1 || url.indexOf("i18n.js") > -1 || url.indexOf("app.js") > -1 || url.indexOf("style.css") > -1 || url.indexOf("workbuddy-cloud-sdk.js") > -1;
  if (isLiveConfig || isDoc) {
    e.respondWith(networkFirst(e));
    return;
  }
  e.respondWith(
    caches.match(e.request).then(function (cached) {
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
