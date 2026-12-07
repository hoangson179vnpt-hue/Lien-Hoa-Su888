// Service worker của Góc An Nhiên: giúp app mở được khi mất mạng.
// Khi sửa nội dung app, đổi số phiên bản bên dưới để máy người dùng tải bản mới.
const VERSION = 'v27';
const CACHE = `lien-hoa-su-${VERSION}`;
const OFFLINE_URLS = ['/', '/index.html', '/manifest.json', '/favicon.ico', '/icon-192x192.png'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(OFFLINE_URLS))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // phông chữ Google... để trình duyệt tự xử lý

  // Video, nhạc và yêu cầu Range: để trình duyệt tự tải (không lưu, tránh lỗi 206 làm treo app).
  if (
    req.headers.has('range') ||
    req.destination === 'video' ||
    req.destination === 'audio' ||
    /\.(mp4|mp3|webm|wav)$/i.test(url.pathname)
  ) {
    return;
  }

  // Mở trang: ưu tiên bản mới từ mạng, mất mạng thì dùng bản đã lưu.
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((res) => {
          // Chỉ lưu trang hợp lệ, không lưu trang lỗi (tránh mở app ra màn hình trắng).
          if (res.status === 200) {
            const copy = res.clone();
            caches
              .open(CACHE)
              .then((c) => c.put('/index.html', copy))
              .catch(() => {});
          }
          return res;
        })
        .catch(() => caches.match('/index.html').then((r) => r || caches.match('/'))),
    );
    return;
  }

  // Ảnh, CSS, JS: dùng bản đã lưu cho nhanh, đồng thời cập nhật ngầm.
  event.respondWith(
    caches.match(req).then((cached) => {
      const network = fetch(req)
        .then((res) => {
          // Tệp JS/CSS/ảnh mà máy chủ trả về trang HTML (tệp cũ đã bị xóa sau khi cập nhật)
          // thì không lưu và coi như lỗi, để không làm hỏng bộ nhớ đệm.
          const type = res.headers.get('content-type') || '';
          const wrongHtml = type.includes('text/html') && req.destination !== 'document';
          if (res.status === 200 && !wrongHtml) {
            const copy = res.clone();
            caches
              .open(CACHE)
              .then((c) => c.put(req, copy))
              .catch(() => {});
          }
          return wrongHtml ? cached || Response.error() : res;
        })
        .catch(() => cached || Response.error());
      return cached || network;
    }),
  );
});
