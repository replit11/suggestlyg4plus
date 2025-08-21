import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';

// Import runtime configuration
import runtimeConfig from './config/runtime.js';

// Initialize runtime configuration
runtimeConfig.init();

// Global error handler
window.addEventListener('error', (event) => {
  if (runtimeConfig.isDevelopment()) {
    console.error('Global error: ', event.error);
  } else {
    // In production, send to error tracking service
    if (runtimeConfig.get('analytics.sentry.dsn')) {
      // Sentry error reporting would go here
      console.error('Production error: ', event.error);
    }
  }
});

// Global unhandled promise rejection handler
window.addEventListener('unhandledrejection', (event) => {
  if (runtimeConfig.isDevelopment()) {
    console.error('Unhandled promise rejection: ', event.reason);
  } else {
    // In production, send to error tracking service
    if (runtimeConfig.get('analytics.sentry.dsn')) {
      // Sentry error reporting would go here
      console.error('Production promise rejection: ', event.reason);
    }
  }
});

// Performance monitoring
if (runtimeConfig.isProduction()) {
  // Initialize performance monitoring
  if (runtimeConfig.get('analytics.googleAnalytics.measurementId')) {
    // Google Analytics initialization would go here
    console.log('Analytics initialized');
  }
}

// Initialize React app
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
