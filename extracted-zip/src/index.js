import React from &#39;react&#39;;
import ReactDOM from &#39;react-dom/client&#39;;
import &#39;./index.css&#39;;
import App from &#39;./App.jsx&#39;;
import ErrorBoundary from &#39;./components/ErrorBoundary&#39;;

// Initialize analytics and payment systems
const initializeApp = () => {
  // Google Analytics initialization
  if (typeof window !==&#39;undefined&#39;) {
    try {
      // Load Google Analytics script
      const script = document.createElement(&#39;script&#39;);
      script.async = true;
      script.src = &#39;https://www.googletagmanager.com/gtag/js?id=G-TEST123456&#39;;
      document.head.appendChild(script);

      window.dataLayer = window.dataLayer || [];
      function gtag($2) {
        if (window.dataLayer) {
          window.dataLayer.push(arguments);
        }
      }
      window.gtag = gtag;

      // Wait for script to load before configuring
      script.onload = () => {
        try {
          gtag(&#39;js&#39;, new Date());
          gtag(&#39;config&#39;, &#39;G-TEST123456&#39;, {
            page_title: &#39;SUGGESTLY ELITE - Advanced AI Platform&#39;,
            page_location: window.location.href,
            custom_map: {
              custom_parameter_1: &#39;service_tier&#39;,
              custom_parameter_2: &#39;lead_quality&#39;,
              custom_parameter_3: &#39;user_type&#39;,
            } });
        } catch (error) {
          }
      };
    } catch (error) {
      }
  }
};

// Register Service Worker for offline functionality
const registerServiceWorker = async () => {
  if (&#39;serviceWorker&#39; in navigator) {
    try {
      const registration = await navigator.serviceWorker.register(&#39;/sw.js&#39;);
      // Handle service worker updates
      registration.addEventListener(&#39;updatefound&#39;, () => {
        const newWorker = registration.installing;
        newWorker.addEventListener(&#39;statechange&#39;, () => {
          if (newWorker.state === &#39;installed&#39; && navigator.serviceWorker.controller) {
            // New service worker available
            if (window.confirm(&#39;New version available! Reload to update?&#39;)) {
              window.location.reload();
            }
          }
        });
      });
    } catch (error) {
      }
  }
};

// Initialize the app
initializeApp();
registerServiceWorker();

const root = ReactDOM.createRoot(document.getElementById(&#39;root&#39;));
root.render(
  <React.StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </React.StrictMode>
);
