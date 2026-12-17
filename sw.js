// Network first, cached copy when offline
self.addEventListener('fetch', e => {
  const u = e.request.url;
  if (e.request.method !== 'GET' || !(u.startsWith(self.location.origin) || u.includes('gstatic.com/firebasejs'))) return;
  e.respondWith(caches.open('softplay').then(c =>
    fetch(e.request).then(r => { c.put(e.request, r.clone()); return r; }).catch(() => c.match(e.request))));
});
