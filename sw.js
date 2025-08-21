// SUGGESTLY ELITE - Service Worker
// Provides caching, offline functionality, and performance optimization

const CACHE_NAME = &#39;suggestly-elite-v1.0.0&#39;;
const STATIC_CACHE = &#39;suggestly-static-v1.0.0&#39;;
const DYNAMIC_CACHE = &#39;suggestly-dynamic-v1.0.0&#39;;

// Files to cache immediately
const STATIC_FILES = [
  &#39;/&#39;,
  &#39;/homepage-preview.html&#39;,
  &#39;/homepage-view.html&#39;,
  &#39;/pages/dashboard.html&#39;,
  &#39;/pages/ai-models.html&#39;,
  &#39;/pages/clients.html&#39;,
  &#39;/pages/quantum-status.html&#39;,
  &#39;/pages/live-data.html&#39;,
  &#39;/performance-optimizations.js&#39;,
  &#39;https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Playfair+Display:wght@400;500;600;700;800;900&display=swap&#39;,
  &#39;https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css&#39;,
  &#39;https://cdn.jsdelivr.net/npm/chart.js&#39;,
];

// Install event - cache static files
self.addEventListener(&#39;install&#39;, (event) => {
  event.waitUntil(
    caches
      .open(STATIC_CACHE)
      .then((cache) => {
        return cache.addAll(STATIC_FILES);
      })
      .then(() => {
        return self.skipWaiting();
      })
      .catch((error) => {
        })
  );
});

// Activate event - clean up old caches
self.addEventListener(&#39;activate&#39;, (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((cacheNames) => {
        return Promise.all(
          cacheNames.map((cacheName) => {
            if (cacheName !==STATIC_CACHE && cacheName !==DYNAMIC_CACHE) {
              return caches.delete(cacheName);
            }
          })
        );
      })
      .then(() => {
        return self.clients.claim();
      })
  );
});

// Fetch event - serve from cache or network
self.addEventListener(&#39;fetch&#39;, (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Skip non-GET requests
  if (request.method !==&#39;GET&#39;) {
    return;
  }

  // Handle different types of requests
  if (url.pathname === &#39;/&#39; || url.pathname.includes(&#39;.html&#39;)) {
    // HTML pages - cache first, then network
    event.respondWith(cacheFirst(request, STATIC_CACHE));
  } else if (url.pathname.includes(&#39;.css&#39;) || url.pathname.includes(&#39;.js&#39;)) {
    // Static assets - cache first, then network
    event.respondWith(cacheFirst(request, STATIC_CACHE));
  } else if (
    url.pathname.includes(&#39;.png&#39;) ||
    url.pathname.includes(&#39;.jpg&#39;) ||
    url.pathname.includes(&#39;.svg&#39;)
  ) {
    // Images - network first, then cache
    event.respondWith(networkFirst(request, DYNAMIC_CACHE));
  } else if (
    url.origin === &#39;https://fonts.googleapis.com&#39; ||
    url.origin === &#39;https://cdnjs.cloudflare.com&#39;
  ) {
    // External resources - cache first, then network
    event.respondWith(cacheFirst(request, STATIC_CACHE));
  } else {
    // API calls - network first, then cache
    event.respondWith(networkFirst(request, DYNAMIC_CACHE));
  }
});

// Cache first strategy
async function cacheFirst($2) {
  try {
    const cachedResponse = await caches.match(request);
    if (cachedResponse) {
      return cachedResponse;
    }

    const networkResponse = await fetch(request);
    if (networkResponse.ok) {
      const cache = await caches.open(cacheName);
      cache.put(request, networkResponse.clone());
    }
    return networkResponse;
  } catch (error) {
    return new Response(&#39;Offline content not available&#39;, {
      status: 503,
      statusText: &#39;Service Unavailable&#39;,
      headers: new Headers({
        &#39;Content-Type&#39;: &#39;text/plain&#39;,
      }),
    });
  }
}

// Network first strategy
async function networkFirst($2) {
  try {
    const networkResponse = await fetch(request);
    if (networkResponse.ok) {
      const cache = await caches.open(cacheName);
      cache.put(request, networkResponse.clone());
    }
    return networkResponse;
  } catch (error) {
    const cachedResponse = await caches.match(request);
    if (cachedResponse) {
      return cachedResponse;
    }

    return new Response(&#39;Offline content not available&#39;, {
      status: 503,
      statusText: &#39;Service Unavailable&#39;,
      headers: new Headers({
        &#39;Content-Type&#39;: &#39;text/plain&#39;,
      }),
    });
  }
}

// Background sync for offline actions
self.addEventListener(&#39;sync&#39;, (event) => {
  if (event.tag === &#39;background-sync&#39;) {
    event.waitUntil(doBackgroundSync());
  }
});

// Handle background sync
async function doBackgroundSync($2) {
  try {
    // Sync any pending data
    // Example: Sync form submissions
    const pendingSubmissions = await getPendingSubmissions();
    for (const submission of pendingSubmissions) {
      await syncSubmission(submission);
    }

    } catch (error) {
    }
}

// Get pending submissions from IndexedDB
async function getPendingSubmissions($2) {
  // Implementation for getting pending submissions
  return [];
}

// Sync submission to server
async function syncSubmission($2) {
  // Implementation for syncing submission
  }

// Push notification handling
self.addEventListener(&#39;push&#39;, (event) => {
  const options = {
    body: event.data ? event.data.text() : &#39;New update available!&#39;,
    icon: &#39;/icon-192x192.png&#39;,
    badge: &#39;/badge-72x72.png&#39;,
    vibrate: [100, 50, 100],
    data: {
      dateOfArrival: Date.now(),
      primaryKey: 1,
    },
    actions: [
      {
        action: &#39;explore&#39;,
        title: &#39;View Dashboard&#39;,
        icon: &#39;/icon-192x192.png&#39;,
      },
      {
        action: &#39;close&#39;,
        title: &#39;Close&#39;,
        icon: &#39;/icon-192x192.png&#39;,
      },
    ],
  };

  event.waitUntil(self.registration.showNotification(&#39;SUGGESTLY ELITE&#39;, options));
});

// Notification click handling
self.addEventListener(&#39;notificationclick&#39;, (event) => {
  event.notification.close();

  if (event.action === &#39;explore&#39;) {
    event.waitUntil(clients.openWindow(&#39;/pages/dashboard.html&#39;));
  }
});

// Message handling for communication with main thread
self.addEventListener(&#39;message&#39;, (event) => {
  if (event.data && event.data.type === &#39;SKIP_WAITING&#39;) {
    self.skipWaiting();
  }

  if (event.data && event.data.type === &#39;GET_VERSION&#39;) {
    event.ports[0].postMessage({ version: CACHE_NAME });
  }
});

// Error handling
self.addEventListener(&#39;error&#39;, (event) => {
  });

// Unhandled rejection handling
self.addEventListener(&#39;unhandledrejection&#39;, (event) => {
  });
