const CACHE = 'aurelia-cache-v1';
const ASSETS = [
  '/', '/index.html','/shop.html','/cart.html','/product.html','/checkout.html',
  '/assets/css/styles.css','/assets/js/app.js','/assets/js/cart.js','/assets/js/product.js','/assets/js/shop.js',
  '/assets/data/products.json'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)));
});
self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});