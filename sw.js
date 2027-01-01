
const CACHE_NAME = "karrah-andaz-v1";

const FILES_TO_CACHE = [
    "./",
    "./index.html"
];

// نصب Service Worker و ذخیره فایل‌ها
self.addEventListener("install", event => {
    event.waitUntil(
        caches.open(CACHE_NAME).then(cache => {
            return cache.addAll(FILES_TO_CACHE);
        })
    );

    self.skipWaiting();
});

// فعال‌سازی و پاک‌سازی نسخه‌های قدیمی
self.addEventListener("activate", event => {
    event.waitUntil(
        caches.keys().then(keys => {
            return Promise.all(
                keys
                    .filter(key => key !== CACHE_NAME)
                    .map(key => caches.delete(key))
            );
        })
    );

    self.clients.claim();
});

// پاسخ‌گویی از حافظه کش در حالت آفلاین
self.addEventListener("fetch", event => {
    if (event.request.method !== "GET") return;

    event.respondWith(
        caches.match(event.request).then(cachedResponse => {
            return cachedResponse || fetch(event.request);
        })
    );
});
