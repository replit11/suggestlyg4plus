import React, { useEffect } from &#39;react&#39;;
import { useLocation } from &#39;react-router-dom&#39;;

const GoogleAnalytics = ($2) => {
  const location = useLocation();

  useEffect(() => {
    // Initialize Google Analytics
    if (typeof window !==&#39;undefined&#39; && window.gtag) {
      window.gtag(&#39;config&#39;, process.env.REACT_APP_GA_TRACKING_ID, {
        page_path: location.pathname + location.search,
      });
    }
  }, [location]);

  useEffect(() => {
    // Load Google Analytics script
    const loadGoogleAnalytics = () => {
      if (typeof window !==&#39;undefined&#39; && !window.gtag) {
        const script1 = document.createElement(&#39;script&#39;);
        script1.async = true;
        script1.src = `https://www.googletagmanager.com/gtag/js?id=${process.env.REACT_APP_GA_TRACKING_ID}`;
        document.head.appendChild(script1);

        const script2 = document.createElement(&#39;script&#39;);
        script2.innerHTML = `
          window.dataLayer = window.dataLayer || [];
          function gtag($2) {dataLayer.push(arguments);}
          gtag(&#39;js&#39;, new Date());
          gtag(&#39;config&#39;, &#39;${process.env.REACT_APP_GA_TRACKING_ID}&#39;);
        `;
        document.head.appendChild(script2);
      }
    };

    loadGoogleAnalytics();
  }, []);

  // Track custom events
  const trackEvent = (action, category, label, value) => {
    if (typeof window !==&#39;undefined&#39; && window.gtag) {
      window.gtag(&#39;event&#39;, action, {
        event_category: category,
        event_label: label,
        value: value,
      });
    }
  };

  // Track page views
  const trackPageView = (pagePath) => {
    if (typeof window !==&#39;undefined&#39; && window.gtag) {
      window.gtag(&#39;config&#39;, process.env.REACT_APP_GA_TRACKING_ID, {
        page_path: pagePath,
      });
    }
  };

  // Track user engagement
  const trackEngagement = (eventName, parameters = {}) => {
    if (typeof window !==&#39;undefined&#39; && window.gtag) {
      window.gtag(&#39;event&#39;, eventName, parameters);
    }
  };

  // Track conversions
  const trackConversion = (conversionId, conversionLabel) => {
    if (typeof window !==&#39;undefined&#39; && window.gtag) {
      window.gtag(&#39;event&#39;, &#39;conversion&#39;, {
        send_to: `${process.env.REACT_APP_GA_TRACKING_ID}/${conversionId}/${conversionLabel}`,
      });
    }
  };

  // Track ecommerce events
  const trackPurchase = (transactionId, value, currency = &#39;USD&#39;) => {
    if (typeof window !==&#39;undefined&#39; && window.gtag) {
      window.gtag(&#39;event&#39;, &#39;purchase&#39;, {
        transaction_id: transactionId,
        value: value,
        currency: currency,
      });
    }
  };

  // Track user properties
  const setUserProperties = (properties) => {
    if (typeof window !==&#39;undefined&#39; && window.gtag) {
      window.gtag(&#39;config&#39;, process.env.REACT_APP_GA_TRACKING_ID, {
        custom_map: properties,
      });
    }
  };

  // Expose tracking functions globally for use in other components
  React.useEffect(() => {
    if (typeof window !==&#39;undefined&#39;) {
      window.trackEvent = trackEvent;
      window.trackPageView = trackPageView;
      window.trackEngagement = trackEngagement;
      window.trackConversion = trackConversion;
      window.trackPurchase = trackPurchase;
      window.setUserProperties = setUserProperties;
    }
  }, []);

  return null; // This component doesn&#39;t render anything
};

export default GoogleAnalytics;
