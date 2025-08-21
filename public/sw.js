// SUGGESTLY ELITE - Modern Service Worker
// Cutting-edge offline functionality and performance optimization

const CACHE_NAME = &#39;suggestly-elite-v2.0.0&#39;;
const STATIC_CACHE = &#39;suggestly-elite-static-v2.0.0&#39;;
const DYNAMIC_CACHE = &#39;suggestly-elite-dynamic-v2.0.0&#39;;

// Core assets to cache immediately
const STATIC_ASSETS = [
  &#39;/&#39;,
  &#39;/index.html&#39;,
  &#39;/static/js/bundle.js&#39;,
  &#39;/static/css/main.css&#39;,
  &#39;/manifest.json&#39;,
  &#39;/favicon.ico&#39;,
  &#39;/apple-touch-icon.png&#39;,
  &#39;https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700;800;900&family=Inter:wght@300;400;500;600;700;800;900&display=swap&#39;,
];

// API endpoints to cache
const API_CACHE = [&#39;/api/analytics&#39;, &#39;/api/payments&#39;, &#39;/api/ai-services&#39;];

// Install event - cache core assets
self.addEventListener(&#39;install&#39;, (event) => {
  event.waitUntil(
    caches
      .open(STATIC_CACHE)
      .then((cache) => {
        return cache.addAll(STATIC_ASSETS);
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
  if (isStaticAsset(request)) {
    event.respondWith(handleStaticAsset(request));
  } else if (isAPIRequest(request)) {
    event.respondWith(handleAPIRequest(request));
  } else {
    event.respondWith(handleDynamicRequest(request));
  }
});

// Check if request is for static assets
function isStaticAsset($2) {
  const url = new URL(request.url);
  return (
    url.origin === self.location.origin &&
    (url.pathname.startsWith(&#39;/static/&#39;) ||
      url.pathname.startsWith(&#39;/assets/&#39;) ||
      url.pathname === &#39;/&#39; ||
      url.pathname === &#39;/index.html&#39; ||
      url.pathname.endsWith(&#39;.css&#39;) ||
      url.pathname.endsWith(&#39;.js&#39;) ||
      url.pathname.endsWith(&#39;.ico&#39;) ||
      url.pathname.endsWith(&#39;.png&#39;) ||
      url.pathname.endsWith(&#39;.jpg&#39;) ||
      url.pathname.endsWith(&#39;.svg&#39;))
  );
}

// Check if request is for API
function isAPIRequest($2) {
  const url = new URL(request.url);
  return url.pathname.startsWith(&#39;/api/&#39;);
}

// Handle static assets with cache-first strategy
async function handleStaticAsset($2) {
  try {
    const cachedResponse = await caches.match(request);
    if (cachedResponse) {
      return cachedResponse;
    }

    const networkResponse = await fetch(request);
    if (networkResponse.ok) {
      const cache = await caches.open(STATIC_CACHE);
      cache.put(request, networkResponse.clone());
    }
    return networkResponse;
  } catch (error) {
    return new Response(&#39;Offline - Static asset not available&#39;, {
      status: 503,
    });
  }
}

// Handle API requests with network-first strategy
async function handleAPIRequest($2) {
  try {
    const networkResponse = await fetch(request);
    if (networkResponse.ok) {
      const cache = await caches.open(DYNAMIC_CACHE);
      cache.put(request, networkResponse.clone());
    }
    return networkResponse;
  } catch (error) {
    const cachedResponse = await caches.match(request);
    if (cachedResponse) {
      return cachedResponse;
    }
    return new Response(&#39;Offline - API not available&#39;, { status: 503 });
  }
}

// Handle dynamic requests with stale-while-revalidate strategy
async function handleDynamicRequest($2) {
  try {
    const cache = await caches.open(DYNAMIC_CACHE);
    const cachedResponse = await cache.match(request);

    const networkPromise = fetch(request).then((response) => {
      if (response.ok) {
        cache.put(request, response.clone());
      }
      return response;
    });

    if (cachedResponse) {
      return cachedResponse;
    }

    return networkPromise;
  } catch (error) {
    const cachedResponse = await caches.match(request);
    if (cachedResponse) {
      return cachedResponse;
    }
    return new Response(&#39;Offline - Content not available&#39;, { status: 503 });
  }
}

// Background sync for offline actions
self.addEventListener(&#39;sync&#39;, (event) => {
  if (event.tag === &#39;background-sync&#39;) {
    event.waitUntil(performBackgroundSync());
  }
});

// Perform background sync tasks
async function performBackgroundSync($2) {
  try {
    // Sync analytics data
    await syncAnalyticsData();

    // Sync payment data
    await syncPaymentData();

    } catch (error) {
    }
}

// Sync analytics data
async function syncAnalyticsData($2) {
  const analyticsData = await getStoredAnalyticsData();
  if (analyticsData.length > 0) {
    for (const data of analyticsData) {
      try {
        await fetch(&#39;/api/analytics&#39;, {
          method: &#39;POST&#39;,
          headers: { &#39;Content-Type&#39;: &#39;application/json&#39; },
          body: JSON.stringify(data),
        });
        await removeStoredAnalyticsData(data.id);
      } catch (error) {
        }
    }
  }
}

// Sync payment data
async function syncPaymentData($2) {
  const paymentData = await getStoredPaymentData();
  if (paymentData.length > 0) {
    for (const data of paymentData) {
      try {
        await fetch(&#39;/api/payments&#39;, {
          method: &#39;POST&#39;,
          headers: { &#39;Content-Type&#39;: &#39;application/json&#39; },
          body: JSON.stringify(data),
        });
        await removeStoredPaymentData(data.id);
      } catch (error) {
        }
    }
  }
}

// Helper functions for IndexedDB operations
async function getStoredAnalyticsData($2) {
  // Implementation would use IndexedDB
  return [];
}

async function removeStoredAnalyticsData($2) {
  // Implementation would use IndexedDB
  return;
}

async function getStoredPaymentData($2) {
  // Implementation would use IndexedDB
  return [];
}

async function removeStoredPaymentData($2) {
  // Implementation would use IndexedDB
  return;
}

// Push notification handling
self.addEventListener(&#39;push&#39;, (event) => {
  const options = {
    body: event.data ? event.data.text() : &#39;New update from SUGGESTLY ELITE&#39;,
    icon: &#39;/apple-touch-icon.png&#39;,
    badge: &#39;/favicon.ico&#39;,
    vibrate: [100, 50, 100],
    data: {
      dateOfArrival: Date.now(),
      primaryKey: 1,
    },
    actions: [
      {
        action: &#39;explore&#39;,
        title: &#39;View Details&#39;,
        icon: &#39;/favicon.ico&#39;,
      },
      {
        action: &#39;close&#39;,
        title: &#39;Close&#39;,
        icon: &#39;/favicon.ico&#39;,
      },
    ],
  };

  event.waitUntil(self.registration.showNotification(&#39;SUGGESTLY ELITE&#39;, options));
});

// Notification click handling
self.addEventListener(&#39;notificationclick&#39;, (event) => {
  event.notification.close();

  if (event.action === &#39;explore&#39;) {
    event.waitUntil(clients.openWindow(&#39;/&#39;));
  }
});

// Message handling for communication with main thread
self.addEventListener(&#39;message&#39;, (event) => {
  if (event.data && event.data.type === &#39;SKIP_WAITING&#39;) {
    self.skipWaiting();
  }

  if (event.data && event.data.type === &#39;CACHE_URLS&#39;) {
    event.waitUntil(caches.open(STATIC_CACHE).then((cache) => cache.addAll(event.data.urls)));
  }
});

