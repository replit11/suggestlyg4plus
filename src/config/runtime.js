// Runtime Configuration for SuggestlyG4Plus
const runtimeConfig = {
  // App Configuration
  app: {
    name: 'SuggestlyG4Plus',
    version: '3.0.0',
    environment: import.meta.env.MODE || 'development',
    debug: import.meta.env.DEV,
    port: import.meta.env.VITE_PORT || 3005,
    host: import.meta.env.VITE_HOST || 'localhost',
  },

  // API Configuration
  api: {
    baseUrl: import.meta.env.VITE_API_BASE_URL || 'https://api.localhost:3000',
    timeout: 30000,
    retries: 3,
  },

  // Authentication
  auth: {
    jwtExpiresIn: '24h',
    refreshTokenExpiresIn: '7d',
  },

  // Payment Processing
  payments: {
    stripe: {
      publishableKey: import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY,
    },
    paypal: {
      clientId: import.meta.env.VITE_PAYPAL_CLIENT_ID,
      mode: import.meta.env.PROD ? 'live' : 'sandbox',
    },
  },

  // AI Services
  ai: {
    openai: {
      apiKey: import.meta.env.VITE_OPENAI_API_KEY,
      model: 'gpt-4',
      maxTokens: 4000,
      temperature: 0.7,
    },
    anthropic: {
      apiKey: import.meta.env.VITE_ANTHROPIC_API_KEY,
      model: 'claude-3-sonnet-20240229',
    },
  },

  // Analytics & Monitoring
  analytics: {
    googleAnalytics: {
      measurementId: import.meta.env.VITE_GA_MEASUREMENT_ID,
      debugMode: import.meta.env.DEV,
    },
    mixpanel: {
      token: import.meta.env.VITE_MIXPANEL_TOKEN,
    },
    sentry: {
      dsn: import.meta.env.VITE_SENTRY_DSN,
      environment: import.meta.env.MODE,
    },
  },

  // File Storage
  storage: {
    aws: {
      region: import.meta.env.VITE_AWS_REGION || 'us-east-1',
      bucket: import.meta.env.VITE_AWS_S3_BUCKET,
    },
    cloudinary: {
      cloudName: import.meta.env.VITE_CLOUDINARY_CLOUD_NAME,
      apiKey: import.meta.env.VITE_CLOUDINARY_API_KEY,
    },
  },

  // Feature Flags
  features: {
    quantumComputing: import.meta.env.VITE_ENABLE_QUANTUM === 'true',
    aiAnalytics: import.meta.env.VITE_ENABLE_AI_ANALYTICS === 'true',
    realTimeData: import.meta.env.VITE_ENABLE_REALTIME === 'true',
    advancedSecurity: import.meta.env.VITE_ENABLE_ADVANCED_SECURITY === 'true',
    premiumFeatures: import.meta.env.VITE_ENABLE_PREMIUM_FEATURES === 'true',
  },

  // Development Settings
  development: {
    hotReload: import.meta.env.DEV,
    sourceMaps: import.meta.env.DEV,
    logging: {
      level: import.meta.env.DEV ? 'debug' : 'info',
    },
  },

  // Production Settings
  production: {
    minify: import.meta.env.PROD,
    optimize: import.meta.env.PROD,
    cacheBusting: import.meta.env.PROD,
    cdn: {
      enabled: import.meta.env.VITE_CDN_ENABLED === 'true',
      url: import.meta.env.VITE_CDN_URL,
    },
  },
};

// Utility wrapper
const config = {
  ...runtimeConfig,

  // Get nested config value
  get: (key) => {
    const keys = key.split('.');
    let value = runtimeConfig;
    for (const k of keys) {
      value = value?.[k];
      if (value === undefined) break;
    }
    return value;
  },

  // Feature flag check
  isFeatureEnabled: (feature) => runtimeConfig.features[feature] === true,

  // Env checks
  isDevelopment: () => import.meta.env.DEV,
  isProduction: () => import.meta.env.PROD,

  // API helpers
  getApiUrl: (endpoint) => {
    const baseUrl = runtimeConfig.api.baseUrl;
    return `${baseUrl}${endpoint.startsWith('/') ? endpoint : `/${endpoint}`}`;
  },

  // Storage helpers
  getStorageUrl: (path) => {
    if (runtimeConfig.production.cdn.enabled && runtimeConfig.production.cdn.url) {
      return `${runtimeConfig.production.cdn.url}/${path}`;
    }
    return path;
  },

  // Validate required environment variables
  validate: () => {
    const required = ['VITE_API_BASE_URL', 'VITE_STRIPE_PUBLISHABLE_KEY', 'VITE_OPENAI_API_KEY'];
    const missing = required.filter((key) => !import.meta.env[key]);
    if (missing.length > 0 && import.meta.env.PROD) {
      console.warn('Missing required environment variables: ', missing);
      return false;
    }
    return true;
  },

  // Initialize configuration
  init: () => {
    config.validate();
    if (import.meta.env.DEV) {
      console.log('Runtime Configuration:', {
        environment: runtimeConfig.app.environment,
        api: runtimeConfig.api.baseUrl,
        features: runtimeConfig.features,
      });
    }
    return config;
  },
};

// Auto-initialize
config.init();

export default config;
