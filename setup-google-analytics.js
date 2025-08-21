#!/usr/bin/env node

/**
 * @fileoverview Google Analytics Setup Script
 * @author Tyron Mitchell
 * @version 2.0.0
 * @created 2025-01-27
 * @lastModified 2025-01-27
 * @description Automated Google Analytics setup for SuggestlyG4Plus
 * @copyright © 2025 SuggestlyG4Plus. All rights reserved.
 * @license MIT
 */

const fs = require(&#39;fs&#39;);
const path = require(&#39;path&#39;);
const readline = require(&#39;readline&#39;);

// Colors for console output
const colors = {
  reset: &#39;\x1b[0m&#39;,
  bright: &#39;\x1b[1m&#39;,
  red: &#39;\x1b[31m&#39;,
  green: &#39;\x1b[32m&#39;,
  yellow: &#39;\x1b[33m&#39;,
  blue: &#39;\x1b[34m&#39;,
  magenta: &#39;\x1b[35m&#39;,
  cyan: &#39;\x1b[36m&#39;,
  white: &#39;\x1b[37m&#39;,
};

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// Helper functions
const log = (message, color = &#39;white&#39;) => {
  };

const logHeader = (message) => {
  );
  log(message, &#39;bright&#39;);
  );
};

const logSuccess = (message) => {
  log(`✅ ${message}`, &#39;green&#39;);
};

const logError = (message) => {
  log(`❌ ${message}`, &#39;red&#39;);
};

const logWarning = (message) => {
  log(`⚠️  ${message}`, &#39;yellow&#39;);
};

const logInfo = (message) => {
  log(`ℹ️  ${message}`, &#39;blue&#39;);
};

// Google Analytics Setup Instructions
const setupInstructions = `
🚀 GOOGLE ANALYTICS SETUP INSTRUCTIONS
=====================================

1. Go to Google Analytics: https://analytics.google.com/
2. Sign in with your Google account
3. Click &quot;Start measuring&quot;
4. Enter your account name (e.g., &quot;SuggestlyG4Plus&quot;)
5. Click &quot;Next&quot;
6. Enter property name (e.g., &quot;SuggestlyG4Plus Platform&quot;)
7. Select your timezone and currency
8. Click &quot;Next&quot;
9. Enter business information
10. Click &quot;Create&quot;
11. Accept the terms of service
12. Choose &quot;Web&quot; as your platform
13. Enter your website URL: https://suggestly-elite-business-platform-ipaedw9nk.vercel.app
14. Enter industry category and business size
15. Click &quot;Create stream&quot;
16. Copy your Measurement ID (starts with &quot;G-&quot;)
`;

// Update environment file
const updateEnvironmentFile = (trackingId) => {
  try {
    const envPath = path.join(process.cwd(), &#39;.env.local&#39;);
    const envExamplePath = path.join(process.cwd(), &#39;env.example&#39;);

    let envContent = &#39;&#39;;

    // Read existing .env.local if it exists
    if (fs.existsSync(envPath)) {
      envContent = fs.readFileSync(envPath, &#39;utf8&#39;);
    } else if (fs.existsSync(envExamplePath)) {
      // Copy from env.example if .env.local doesn&#39;t exist
      envContent = fs.readFileSync(envExamplePath, &#39;utf8&#39;);
    }

    // Update or add GA tracking ID
    const gaLine = `REACT_APP_GA_TRACKING_ID=${trackingId}`;

    if (envContent.includes(&#39;REACT_APP_GA_TRACKING_ID=&#39;)) {
      // Replace existing line
      envContent = envContent.replace(/REACT_APP_GA_TRACKING_ID=.*/g, gaLine);
    } else {
      // Add new line
      envContent += `\n# Google Analytics\n${gaLine}\n`;
    }

    // Write updated content
    fs.writeFileSync(envPath, envContent);
    logSuccess(&#39;Environment file updated successfully&#39;);

    return true;
  } catch (error) {
    logError(`Failed to update environment file: ${error.message}`);
    return false;
  }
};

// Create analytics configuration
const createAnalyticsConfig = (trackingId) => {
  try {
    const configContent = `// Google Analytics Configuration
export const GA_CONFIG = {
  trackingId: &#39;${trackingId}&#39;,
  debug: process.env.NODE_ENV === &#39;development&#39;,
  anonymizeIp: true,
  allowGoogleSignals: false,
  allowAdPersonalizationSignals: false,
  customMap: {
    &#39;custom_parameter_1&#39;: &#39;service_tier&#39;,
    &#39;custom_parameter_2&#39;: &#39;lead_quality&#39;,
    &#39;custom_parameter_3&#39;: &#39;user_type&#39;
  }
};

// Event tracking configuration
export const GA_EVENTS = {
  // User engagement
  PAGE_VIEW: &#39;page_view&#39;,
  BUTTON_CLICK: &#39;button_click&#39;,
  FORM_SUBMIT: &#39;form_submit&#39;,
  FILE_UPLOAD: &#39;file_upload&#39;,
  
  // E-commerce
  PURCHASE: &#39;purchase&#39;,
  ADD_TO_CART: &#39;add_to_cart&#39;,
  BEGIN_CHECKOUT: &#39;begin_checkout&#39;,
  
  // AI interactions
  AI_INTERACTION: &#39;ai_interaction&#39;,
  AI_GENERATION: &#39;ai_generation&#39;,
  
  // Deployment
  DEPLOYMENT: &#39;deployment&#39;,
  DEPLOYMENT_SUCCESS: &#39;deployment_success&#39;,
  DEPLOYMENT_ERROR: &#39;deployment_error&#39;,
  
  // User actions
  SIGN_UP: &#39;sign_up&#39;,
  LOGIN: &#39;login&#39;,
  LOGOUT: &#39;logout&#39;,
  
  // Search
  SEARCH: &#39;search&#39;,
  
  // Social
  SOCIAL_SHARE: &#39;social_share&#39;,
  SOCIAL_CLICK: &#39;social_click&#39;,
  
  // Video
  VIDEO_START: &#39;video_start&#39;,
  VIDEO_COMPLETE: &#39;video_complete&#39;,
  
  // Performance
  PERFORMANCE: &#39;performance&#39;,
  ERROR: &#39;error&#39;
};

// Custom dimensions
export const GA_DIMENSIONS = {
  USER_TYPE: &#39;user_type&#39;,
  SERVICE_TIER: &#39;service_tier&#39;,
  PLATFORM: &#39;platform&#39;,
  FEATURE: &#39;feature&#39;,
  ERROR_TYPE: &#39;error_type&#39;
};

// Custom metrics
export const GA_METRICS = {
  SESSION_DURATION: &#39;session_duration&#39;,
  PAGE_LOAD_TIME: &#39;page_load_time&#39;,
  ERROR_COUNT: &#39;error_count&#39;,
  CONVERSION_RATE: &#39;conversion_rate&#39;
};
`;

    const configPath = path.join(process.cwd(), &#39;src&#39;, &#39;config&#39;, &#39;analytics.js&#39;);

    // Ensure config directory exists
    const configDir = path.dirname(configPath);
    if (!fs.existsSync(configDir)) {
      fs.mkdirSync(configDir, { recursive: true });
    }

    fs.writeFileSync(configPath, configContent);
    logSuccess(&#39;Analytics configuration file created&#39;);

    return true;
  } catch (error) {
    logError(`Failed to create analytics config: ${error.message}`);
    return false;
  }
};

// Create analytics service
const createAnalyticsService = () => {
  try {
    const serviceContent = `import { GA_CONFIG, GA_EVENTS, GA_DIMENSIONS, GA_METRICS } from &#39;../config/analytics&#39;;

// Enhanced Analytics Service
class AnalyticsService {
  constructor() {
    this.isInitialized = false;
    this.trackingId = GA_CONFIG.trackingId;
  }

  // Initialize Google Analytics
  initialize() {
    if (this.isInitialized) return;

    try {
      // Load Google Analytics script
      const script = document.createElement(&#39;script&#39;);
      script.async = true;
      script.src = \`https://www.googletagmanager.com/gtag/js?id=\${this.trackingId}\`;
      document.head.appendChild(script);

      // Initialize gtag
      window.dataLayer = window.dataLayer || [];
      window.gtag = function() {
        window.dataLayer.push(arguments);
      };

      window.gtag(&#39;js&#39;, new Date());
      window.gtag(&#39;config&#39;, this.trackingId, {
        anonymize_ip: GA_CONFIG.anonymizeIp,
        allow_google_signals: GA_CONFIG.allowGoogleSignals,
        allow_ad_personalization_signals: GA_CONFIG.allowAdPersonalizationSignals,
        custom_map: GA_CONFIG.customMap
      });

      this.isInitialized = true;
      } catch (error) {
      }
  }

  // Track page view
  trackPageView(pagePath, pageTitle = null) {
    if (!this.isInitialized) return;

    try {
      window.gtag(&#39;config&#39;, this.trackingId, {
        page_path: pagePath,
        page_title: pageTitle || document.title,
        page_location: window.location.href
      });
    } catch (error) {
      }
  }

  // Track custom event
  trackEvent(eventName, parameters = {}) {
    if (!this.isInitialized) return;

    try {
      window.gtag(&#39;event&#39;, eventName, {
        event_category: parameters.category || &#39;general&#39;,
        event_label: parameters.label || &#39;&#39;,
        value: parameters.value || undefined,
        ...parameters
      });
    } catch (error) {
      }
  }

  // Track user engagement
  trackEngagement(action, label, value = null) {
    this.trackEvent(GA_EVENTS.BUTTON_CLICK, {
      action,
      label,
      value,
      category: &#39;engagement&#39;
    });
  }

  // Track e-commerce events
  trackPurchase(transactionId, value, currency = &#39;USD&#39;) {
    this.trackEvent(GA_EVENTS.PURCHASE, {
      transaction_id: transactionId,
      value,
      currency,
      category: &#39;ecommerce&#39;
    });
  }

  // Track AI interactions
  trackAIInteraction(action, model = null) {
    this.trackEvent(GA_EVENTS.AI_INTERACTION, {
      action,
      model,
      category: &#39;ai&#39;
    });
  }

  // Track deployment events
  trackDeployment(platform, success = true) {
    this.trackEvent(success ? GA_EVENTS.DEPLOYMENT_SUCCESS : GA_EVENTS.DEPLOYMENT_ERROR, {
      platform,
      success,
      category: &#39;deployment&#39;
    });
  }

  // Track errors
  trackError(errorType, errorMessage) {
    this.trackEvent(GA_EVENTS.ERROR, {
      error_type: errorType,
      error_message: errorMessage,
      category: &#39;error&#39;
    });
  }

  // Set user properties
  setUserProperties(properties) {
    if (!this.isInitialized) return;

    try {
      window.gtag(&#39;config&#39;, this.trackingId, {
        custom_map: properties
      });
    } catch (error) {
      }
  }
}

// Export singleton instance
export const analytics = new AnalyticsService();
export default analytics;
`;

    const servicePath = path.join(process.cwd(), &#39;src&#39;, &#39;services&#39;, &#39;analyticsService.js&#39;);

    // Ensure services directory exists
    const serviceDir = path.dirname(servicePath);
    if (!fs.existsSync(serviceDir)) {
      fs.mkdirSync(serviceDir, { recursive: true });
    }

    fs.writeFileSync(servicePath, serviceContent);
    logSuccess(&#39;Analytics service file created&#39;);

    return true;
  } catch (error) {
    logError(`Failed to create analytics service: ${error.message}`);
    return false;
  }
};

// Create analytics hook
const createAnalyticsHook = () => {
  try {
    const hookContent = `import { useEffect } from &#39;react&#39;;
import { useLocation } from &#39;react-router-dom&#39;;
import { analytics } from &#39;../services/analyticsService&#39;;

export const useAnalytics = () => {
  const location = useLocation();

  useEffect(() => {
    // Initialize analytics on component mount
    analytics.initialize();
  }, []);

  useEffect(() => {
    // Track page views on route changes
    if (analytics.isInitialized) {
      analytics.trackPageView(location.pathname, document.title);
    }
  }, [location]);

  return {
    trackEvent: analytics.trackEvent.bind(analytics),
    trackEngagement: analytics.trackEngagement.bind(analytics),
    trackPurchase: analytics.trackPurchase.bind(analytics),
    trackAIInteraction: analytics.trackAIInteraction.bind(analytics),
    trackDeployment: analytics.trackDeployment.bind(analytics),
    trackError: analytics.trackError.bind(analytics),
    setUserProperties: analytics.setUserProperties.bind(analytics)
  };
};
`;

    const hookPath = path.join(process.cwd(), &#39;src&#39;, &#39;hooks&#39;, &#39;useAnalytics.js&#39;);

    // Ensure hooks directory exists
    const hookDir = path.dirname(hookPath);
    if (!fs.existsSync(hookDir)) {
      fs.mkdirSync(hookDir, { recursive: true });
    }

    fs.writeFileSync(hookPath, hookContent);
    logSuccess(&#39;Analytics hook file created&#39;);

    return true;
  } catch (error) {
    logError(`Failed to create analytics hook: ${error.message}`);
    return false;
  }
};

// Main setup function
const setupGoogleAnalytics = async () => {
  logHeader(&#39;GOOGLE ANALYTICS SETUP FOR SUGGESTLY ELITE&#39;);

  logInfo(&#39;This script will help you set up Google Analytics for your platform.&#39;);
  logInfo(&#39;You will need to create a Google Analytics account and get your tracking ID.&#39;);

  // Ask for tracking ID
  const trackingId = await new Promise((resolve) => {
    rl.question(&#39;\\n📊 Enter your Google Analytics Measurement ID (G-XXXXXXXXXX): &#39;, (answer) => {
      resolve(answer.trim());
    });
  });

  if (!trackingId || !trackingId.startsWith(&#39;G-&#39;)) {
    logError(
      &#39;Invalid tracking ID. Please enter a valid Google Analytics Measurement ID (starts with G-)&#39;
    );
    rl.close();
    return;
  }

  logInfo(&#39;Setting up Google Analytics...&#39;);

  // Update environment file
  const envUpdated = updateEnvironmentFile(trackingId);

  // Create analytics configuration
  const configCreated = createAnalyticsConfig(trackingId);

  // Create analytics service
  const serviceCreated = createAnalyticsService();

  // Create analytics hook
  const hookCreated = createAnalyticsHook();

  if (envUpdated && configCreated && serviceCreated && hookCreated) {
    logSuccess(&#39;Google Analytics setup completed successfully!&#39;);

    logInfo(&#39;\\n📋 Next steps:&#39;);
    logInfo(&#39;1. Restart your development server&#39;);
    logInfo(&#39;2. Visit your site to verify tracking is working&#39;);
    logInfo(&#39;3. Check Google Analytics dashboard for data&#39;);
    logInfo(&#39;4. Set up conversion goals in Google Analytics&#39;);

    logInfo(&#39;\\n🔗 Useful URLs:&#39;);
    logInfo(`- Your site: https://suggestly-elite-business-platform-ipaedw9nk.vercel.app`);
    logInfo(&#39;- Google Analytics: https://analytics.google.com/&#39;);
    logInfo(&#39;- Analytics Dashboard: /analytics-dashboard&#39;);
  } else {
    logError(&#39;Some files could not be created. Please check the errors above.&#39;);
  }

  rl.close();
};

// Run setup
if (require.main === module) {
  setupGoogleAnalytics().catch((error) => {
    logError(`Setup failed: ${error.message}`);
    process.exit(1);
  });
}

module.exports = { setupGoogleAnalytics };
