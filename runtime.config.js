/**
 * SuggestlyG4Plus Runtime Configuration
 * Production-ready configuration for optimal performance
 */

const runtimeConfig = {
  // Application Settings
  app: {
    name: 'SuggestlyG4Plus',
    version: '3.0.0',
    environment: process.env.NODE_ENV || 'development',
    debug: process.env.NODE_ENV === 'development',
    port: process.env.PORT || 3000,
    host: process.env.HOST || 'localhost',
  },

  // API Configuration
  api: {
    baseUrl: process.env.VITE_API_BASE_URL || 'https://api.suggestlyg4plus.io',
    timeout: 30000,
    retries: 3,
    rateLimit: {
      windowMs: 15 * 60 * 1000, // 15 minutes
      max: 100, // limit each IP to 100 requests per windowMs
    },
  },

  // Database Configuration
  database: {
    url: process.env.VITE_DATABASE_URL,
    pool: {
      min: 2,
      max: 10,
      acquire: 30000,
      idle: 10000,
    },
  },

  // Authentication
  auth: {
    jwtSecret: process.env.VITE_JWT_SECRET,
    jwtExpiresIn: '24h',
    refreshTokenExpiresIn: '7d',
    bcryptRounds: 12,
  },

  // Payment Processing
  payments: {
    stripe: {
      publishableKey: process.env.VITE_STRIPE_PUBLISHABLE_KEY,
      secretKey: process.env.VITE_STRIPE_SECRET_KEY,
      webhookSecret: process.env.VITE_STRIPE_WEBHOOK_SECRET,
    },
    paypal: {
      clientId: process.env.VITE_PAYPAL_CLIENT_ID,
      clientSecret: process.env.VITE_PAYPAL_CLIENT_SECRET,
      mode: process.env.NODE_ENV === 'production' ? 'live' : 'sandbox',
    },
  },

  // AI Services
  ai: {
    openai: {
      apiKey: process.env.VITE_OPENAI_API_KEY,
      model: 'gpt-4',
      maxTokens: 4000,
      temperature: 0.7,
    },
    anthropic: {
      apiKey: process.env.VITE_ANTHROPIC_API_KEY,
      model: 'claude-3-sonnet-20240229',
    },
  },

  // Analytics & Monitoring
  analytics: {
    googleAnalytics: {
      measurementId: process.env.VITE_GA_MEASUREMENT_ID,
      debugMode: process.env.NODE_ENV === 'development',
    },
    mixpanel: {
      token: process.env.VITE_MIXPANEL_TOKEN,
    },
    sentry: {
      dsn: process.env.VITE_SENTRY_DSN,
      environment: process.env.NODE_ENV,
    },
  },

  // File Storage
  storage: {
    aws: {
      accessKeyId: process.env.VITE_AWS_ACCESS_KEY_ID,
      secretAccessKey: process.env.VITE_AWS_SECRET_ACCESS_KEY,
      region: process.env.VITE_AWS_REGION || 'us-east-1',
      bucket: process.env.VITE_AWS_S3_BUCKET,
    },
    cloudinary: {
      cloudName: process.env.VITE_CLOUDINARY_CLOUD_NAME,
      apiKey: process.env.VITE_CLOUDINARY_API_KEY,
      apiSecret: process.env.VITE_CLOUDINARY_API_SECRET,
    },
  },

  // Email Services
  email: {
    provider: process.env.VITE_EMAIL_PROVIDER || 'sendgrid',
    sendgrid: {
      apiKey: process.env.VITE_SENDGRID_API_KEY,
      fromEmail: process.env.VITE_FROM_EMAIL || 'noreply@suggestlyg4plus.io',
    },
    mailgun: {
      apiKey: process.env.VITE_MAILGUN_API_KEY,
      domain: process.env.VITE_MAILGUN_DOMAIN,
    },
  },

  // Security
  security: {
    cors: {
      origin: process.env.VITE_CORS_ORIGIN || '*',
      credentials: true,
    },
    helmet: {
      contentSecurityPolicy: {
        directives: {
          defaultSrc: ["'self'"],
          styleSrc: ["'self'", "'unsafe-inline'"],
          scriptSrc: ["'self'"],
          imgSrc: ["'self'", 'data:', 'https:'],
        },
      },
    },
    rateLimit: {
      windowMs: 15 * 60 * 1000, // 15 minutes
      max: 100, // limit each IP to 100 requests per windowMs
    },
  },

  // Performance Optimization
  performance: {
    compression: true,
    caching: {
      static: {
        maxAge: 31536000, // 1 year
      },
      api: {
        maxAge: 300, // 5 minutes
      },
    },
    gzip: {
      level: 6,
      threshold: 1024,
    },
  },

  // Feature Flags
  features: {
    quantumComputing: process.env.VITE_ENABLE_QUANTUM === 'true',
    aiAnalytics: process.env.VITE_ENABLE_AI_ANALYTICS === 'true',
    realTimeData: process.env.VITE_ENABLE_REALTIME === 'true',
    advancedSecurity: process.env.VITE_ENABLE_ADVANCED_SECURITY === 'true',
    premiumFeatures: process.env.VITE_ENABLE_PREMIUM_FEATURES === 'true',
  },

  // Development Settings
  development: {
    hotReload: process.env.NODE_ENV === 'development',
    sourceMaps: process.env.NODE_ENV === 'development',
    logging: {
      level: process.env.NODE_ENV === 'development' ? 'debug' : 'info',
      format: process.env.NODE_ENV === 'development' ? 'dev' : 'combined',
    },
  },

  // Production Settings
  production: {
    minify: true,
    optimize: true,
    cacheBusting: true,
    cdn: {
      enabled: process.env.VITE_CDN_ENABLED === 'true',
      url: process.env.VITE_CDN_URL,
    },
  },
};

// Environment-specific overrides
if (process.env.NODE_ENV === 'production') {
  runtimeConfig.app.debug = false;
  runtimeConfig.development.hotReload = false;
  runtimeConfig.development.sourceMaps = false;
  runtimeConfig.performance.compression = true;
  runtimeConfig.security.helmet.contentSecurityPolicy.directives.scriptSrc.push("'unsafe-eval'");
}

// Development overrides
if (process.env.NODE_ENV === 'development') {
  runtimeConfig.api.baseUrl = process.env.VITE_API_BASE_URL || 'http://localhost:3005';
  runtimeConfig.app.debug = true;
  runtimeConfig.development.hotReload = true;
  runtimeConfig.development.sourceMaps = true;
}

// Validation function
function validateConfig() {
  const required = [
    'VITE_API_BASE_URL',
    'VITE_JWT_SECRET',
    'VITE_STRIPE_PUBLISHABLE_KEY',
    'VITE_OPENAI_API_KEY',
  ];

  const missing = required.filter((key) => !process.env[key]);

  if (missing.length > 0 && process.env.NODE_ENV === 'production') {
    console.warn('⚠️  Missing required environment variables:', missing);
  }

  return missing.length === 0;
}

// Export configuration
module.exports = {
  ...runtimeConfig,
  validate: validateConfig,
  get: (key) => {
    const keys = key.split('.');
    let value = runtimeConfig;

    for (const k of keys) {
      value = value?.[k];
      if (value === undefined) break;
    }

    return value;
  },
};
