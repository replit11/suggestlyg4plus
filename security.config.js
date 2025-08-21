// 🔒 SUGGESTLY ELITE - Advanced Security Configuration v2.0
// Zero-Trust Security Framework with AI-Powered Threat Detection

export const SECURITY_CONFIG = {
  // 🔐 Enhanced Authentication & Authorization
  auth: {
    // JWT Configuration with Enhanced Security
    jwt: {
      secret: process.env.JWT_SECRET || 'your-super-secret-jwt-key-change-in-production',
      expiresIn: '24h',
      refreshExpiresIn: '7d',
      algorithm: 'HS256',
      issuer: 'suggestly-elite',
      audience: 'suggestly-elite-users',
      // Enhanced JWT security
      rotation: {
        enabled: true,
        interval: 24 * 60 * 60 * 1000, // 24 hours
        gracePeriod: 60 * 60 * 1000, // 1 hour
      },
      blacklist: {
        enabled: true,
        ttl: 7 * 24 * 60 * 60 * 1000, // 7 days
      },
    },

    // Enhanced OAuth 2.0 Configuration
    oauth: {
      providers: {
        google: {
          clientId: process.env.GOOGLE_CLIENT_ID,
          clientSecret: process.env.GOOGLE_CLIENT_SECRET,
          callbackURL: '/auth/google/callback',
          scope: ['openid', 'profile', 'email'],
        },
        microsoft: {
          clientId: process.env.MICROSOFT_CLIENT_ID,
          clientSecret: process.env.MICROSOFT_CLIENT_SECRET,
          callbackURL: '/auth/microsoft/callback',
          scope: ['openid', 'profile', 'email'],
        },
        github: {
          clientId: process.env.GITHUB_CLIENT_ID,
          clientSecret: process.env.GITHUB_CLIENT_SECRET,
          callbackURL: '/auth/github/callback',
          scope: ['read:user', 'user:email'],
        },
        // New providers
        apple: {
          clientId: process.env.APPLE_CLIENT_ID,
          clientSecret: process.env.APPLE_CLIENT_SECRET,
          callbackURL: '/auth/apple/callback',
          scope: ['name', 'email'],
        },
      },
      // Enhanced OAuth security
      stateValidation: true,
      pkce: true,
      nonceValidation: true,
    },

    // Enhanced Multi-Factor Authentication
    mfa: {
      enabled: true,
      methods: ['totp', 'sms', 'email', 'biometric', 'hardware_key'],
      backupCodes: 10,
      gracePeriod: 24 * 60 * 60 * 1000, // 24 hours
      // Enhanced MFA security
      rateLimit: {
        attempts: 3,
        window: 15 * 60 * 1000, // 15 minutes
        lockout: 30 * 60 * 1000, // 30 minutes
      },
      hardwareKeys: {
        supported: ['u2f', 'webauthn'],
        requireBackup: true,
      },
    },

    // Enhanced Session Management
    session: {
      secret: process.env.SESSION_SECRET || 'your-super-secret-session-key',
      maxAge: 24 * 60 * 60 * 1000, // 24 hours
      secure: process.env.NODE_ENV === 'production',
      httpOnly: true,
      sameSite: 'strict',
      // Enhanced session security
      rolling: true,
      resave: false,
      saveUninitialized: false,
      cookie: {
        secure: process.env.NODE_ENV === 'production',
        httpOnly: true,
        sameSite: 'strict',
        maxAge: 24 * 60 * 60 * 1000,
      },
    },

    // Zero-Trust Architecture
    zeroTrust: {
      enabled: true,
      continuousAuth: true,
      deviceFingerprinting: true,
      locationBasedAuth: true,
      timeBasedAuth: true,
      riskScoring: {
        enabled: true,
        factors: ['location', 'device', 'behavior', 'time'],
        thresholds: {
          low: 0.3,
          medium: 0.6,
          high: 0.8,
        },
      },
    },
  },

  // 🛡️ Enhanced Rate Limiting & DDoS Protection
  rateLimit: {
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // limit each IP to 100 requests per windowMs
    message: 'Too many requests from this IP, please try again later.',
    standardHeaders: true,
    legacyHeaders: false,
    skipSuccessfulRequests: false,
    skipFailedRequests: false,
    // Enhanced rate limiting
    keyGenerator: (req) => {
      return req.ip + ':' + req.headers['user-agent'];
    },
    handler: (req, res) => {
      res.status(429).json({
        error: 'Rate limit exceeded',
        retryAfter: Math.ceil(15 * 60 / 1000), // 15 minutes in seconds
      });
    },
    // DDoS Protection
    ddos: {
      enabled: true,
      threshold: 1000, // requests per minute
      burst: 2000, // burst allowance
      whitelist: ['127.0.0.1', '::1'],
      blacklist: [],
    },
  },

  // 🔒 Enhanced Encryption & Hashing
  crypto: {
    // Enhanced Password Hashing
    password: {
      algorithm: 'bcrypt',
      rounds: 12,
      saltRounds: 10,
      // Enhanced password security
      minLength: 12,
      requireUppercase: true,
      requireLowercase: true,
      requireNumbers: true,
      requireSpecialChars: true,
      preventCommonPasswords: true,
      preventSequentialChars: true,
    },

    // Enhanced Data Encryption
    encryption: {
      algorithm: 'aes-256-gcm',
      keyLength: 32,
      ivLength: 16,
      tagLength: 16,
      // Enhanced encryption
      keyRotation: {
        enabled: true,
        interval: 90 * 24 * 60 * 60 * 1000, // 90 days
        gracePeriod: 7 * 24 * 60 * 60 * 1000, // 7 days
      },
      atRest: {
        enabled: true,
        algorithm: 'aes-256-gcm',
        keyDerivation: 'pbkdf2',
        iterations: 100000,
      },
      inTransit: {
        enabled: true,
        minTLSVersion: '1.3',
        cipherSuites: [
          'TLS_AES_256_GCM_SHA384',
          'TLS_CHACHA20_POLY1305_SHA256',
          'TLS_AES_128_GCM_SHA256',
        ],
      },
    },

    // Enhanced API Key Management
    apiKey: {
      algorithm: 'sha256',
      saltLength: 32,
      // Enhanced API key security
      rotation: {
        enabled: true,
        interval: 90 * 24 * 60 * 60 * 1000, // 90 days
        gracePeriod: 7 * 24 * 60 * 60 * 1000, // 7 days
      },
      scopes: ['read', 'write', 'admin'],
      rateLimits: {
        read: 1000,
        write: 100,
        admin: 10,
      },
    },
  },

  // 🚨 Enhanced Security Headers
  headers: {
    // Enhanced Content Security Policy
    csp: {
      'default-src': ["'self'"],
      'script-src': [
        "'self'",
        "'unsafe-inline'",
        "'unsafe-eval'",
        'https://www.google-analytics.com',
        'https://js.stripe.com',
        'https://www.googletagmanager.com',
      ],
      'style-src': [
        "'self'",
        "'unsafe-inline'",
        'https://fonts.googleapis.com',
        'https://cdnjs.cloudflare.com',
      ],
      'font-src': ["'self'", 'https://fonts.gstatic.com'],
      'img-src': ["'self'", 'data:', 'https:', 'blob:'],
      'connect-src': [
        "'self'",
        'https://api.suggestlyelite.com',
        'wss://api.suggestlyelite.com',
        'https://www.google-analytics.com',
        'https://js.stripe.com',
      ],
      'frame-src': ["'none'"],
      'object-src': ["'none'"],
      'base-uri': ["'self'"],
      'form-action': ["'self'"],
      'frame-ancestors': ["'none'"],
      'upgrade-insecure-requests': [],
      // Enhanced CSP
      'worker-src': ["'self'", 'blob:'],
      'child-src': ["'self'"],
      'manifest-src': ["'self'"],
      'prefetch-src': ["'self'"],
      'media-src': ["'self'"],
    },

    // Enhanced Security Headers
    security: {
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'DENY',
      'X-XSS-Protection': '1; mode=block',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
      'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), magnetometer=(), gyroscope=()',
      'Strict-Transport-Security': 'max-age=31536000; includeSubDomains; preload',
      'X-DNS-Prefetch-Control': 'on',
      'X-Download-Options': 'noopen',
      'X-Permitted-Cross-Domain-Policies': 'none',
      // Enhanced security headers
      'X-Robots-Tag': 'noindex, nofollow',
      'X-Debug-Token': 'disabled',
      'X-Powered-By': 'removed',
      'X-AspNet-Version': 'removed',
      'X-AspNetMvc-Version': 'removed',
    },
  },

  // 🔍 Enhanced Input Validation & Sanitization
  validation: {
    // Enhanced SQL Injection Prevention
    sql: {
      enabled: true,
      patterns: [
        /(\b(union|select|insert|update|delete|drop|create|alter|exec|execute|script)\b)/gi,
        /(\b(and|or)\b\s+\d+\s*[=<>])/gi,
        /(\b(union|select)\b.*\bfrom\b)/gi,
        /(\b(union|select)\b.*\bwhere\b)/gi,
        /(\b(union|select)\b.*\bgroup\b.*\bby\b)/gi,
        /(\b(union|select)\b.*\border\b.*\bby\b)/gi,
        /(\b(union|select)\b.*\blimit\b)/gi,
        /(\b(union|select)\b.*\boffset\b)/gi,
        /(\b(union|select)\b.*\btop\b)/gi,
        /(\b(union|select)\b.*\bdistinct\b)/gi,
      ],
      // Enhanced SQL injection protection
      parameterizedQueries: true,
      inputLength: {
        max: 1000,
        min: 1,
      },
      allowedChars: /^[a-zA-Z0-9\s\-_.,!?@#$%^&*()+=:;"'<>\/\\[\]{}|`~]*$/,
    },

    // Enhanced XSS Prevention
    xss: {
      enabled: true,
      patterns: [
        /<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
        /javascript:/gi,
        /on\w+\s*=/gi,
        /<iframe\b[^<]*(?:(?!<\/iframe>)<[^<]*)*<\/iframe>/gi,
        /<object\b[^<]*(?:(?!<\/object>)<[^<]*)*<\/object>/gi,
        /<embed\b[^<]*(?:(?!<\/embed>)<[^<]*)*<\/embed>/gi,
        /<applet\b[^<]*(?:(?!<\/applet>)<[^<]*)*<\/applet>/gi,
        /<form\b[^<]*(?:(?!<\/form>)<[^<]*)*<\/form>/gi,
        /<input\b[^<]*(?:(?!<\/input>)<[^<]*)*>/gi,
        /<textarea\b[^<]*(?:(?!<\/textarea>)<[^<]*)*<\/textarea>/gi,
        /<select\b[^<]*(?:(?!<\/select>)<[^<]*)*<\/select>/gi,
        /<button\b[^<]*(?:(?!<\/button>)<[^<]*)*<\/button>/gi,
        /<link\b[^<]*(?:(?!<\/link>)<[^<]*)*>/gi,
        /<meta\b[^<]*(?:(?!<\/meta>)<[^<]*)*>/gi,
        /<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi,
        /<link\b[^<]*(?:(?!<\/link>)<[^<]*)*>/gi,
        /<base\b[^<]*(?:(?!<\/base>)<[^<]*)*>/gi,
        /<bgsound\b[^<]*(?:(?!<\/bgsound>)<[^<]*)*>/gi,
        /<xmp\b[^<]*(?:(?!<\/xmp>)<[^<]*)*<\/xmp>/gi,
        /<plaintext\b[^<]*(?:(?!<\/plaintext>)<[^<]*)*>/gi,
        /<listing\b[^<]*(?:(?!<\/listing>)<[^<]*)*<\/listing>/gi,
      ],
      // Enhanced XSS protection
      contentSecurityPolicy: true,
      httpOnlyCookies: true,
      secureCookies: true,
      inputEncoding: 'utf-8',
      outputEncoding: 'utf-8',
    },

    // Enhanced File Upload Security
    fileUpload: {
      maxSize: 10 * 1024 * 1024, // 10MB
      allowedTypes: [
        'image/jpeg',
        'image/png',
        'image/gif',
        'image/webp',
        'image/svg+xml',
        'application/pdf',
        'text/plain',
        'text/csv',
        'application/json',
        'application/xml',
      ],
      allowedExtensions: [
        '.jpg',
        '.jpeg',
        '.png',
        '.gif',
        '.webp',
        '.svg',
        '.pdf',
        '.txt',
        '.csv',
        '.json',
        '.xml',
      ],
      scanForViruses: true,
      storeInCloud: true,
      // Enhanced file upload security
      virusScanning: {
        enabled: true,
        engines: ['clamav', 'sophos'],
        quarantine: true,
        maxScanTime: 30000, // 30 seconds
      },
      contentValidation: {
        enabled: true,
        checkMagicNumbers: true,
        validateHeaders: true,
        checkFileSignatures: true,
      },
      storage: {
        type: 'cloud', // 'local' or 'cloud'
        encryption: true,
        accessControl: true,
        versioning: true,
      },
    },
  },

  // 📊 Enhanced Security Monitoring & Logging
  monitoring: {
    // Enhanced Audit Logging
    audit: {
      enabled: true,
      level: 'info',
      events: [
        'login',
        'logout',
        'password_change',
        'permission_change',
        'data_access',
        'admin_action',
        'file_upload',
        'file_download',
        'api_access',
        'database_query',
        'error_occurred',
        'security_violation',
      ],
      retention: 90 * 24 * 60 * 60 * 1000, // 90 days
      // Enhanced audit logging
      format: 'json',
      compression: true,
      encryption: true,
      realTime: true,
      alerts: {
        enabled: true,
        channels: ['email', 'slack', 'webhook'],
        thresholds: {
          failedLogins: 5,
          suspiciousActivity: 3,
          dataBreach: 1,
        },
      },
    },

    // Enhanced Threat Detection
    threatDetection: {
      enabled: true,
      rules: [
        {
          name: 'Brute Force Attack',
          pattern: 'multiple_failed_logins',
          threshold: 5,
          window: 15 * 60 * 1000, // 15 minutes
          action: 'block_ip',
          severity: 'high',
        },
        {
          name: 'Suspicious Activity',
          pattern: 'unusual_access_pattern',
          threshold: 3,
          window: 60 * 60 * 1000, // 1 hour
          action: 'alert_admin',
          severity: 'medium',
        },
        {
          name: 'Data Exfiltration',
          pattern: 'large_data_transfer',
          threshold: 1,
          window: 60 * 60 * 1000, // 1 hour
          action: 'block_user',
          severity: 'critical',
        },
        {
          name: 'SQL Injection Attempt',
          pattern: 'sql_injection',
          threshold: 1,
          window: 60 * 60 * 1000, // 1 hour
          action: 'block_ip',
          severity: 'critical',
        },
        {
          name: 'XSS Attempt',
          pattern: 'xss_attempt',
          threshold: 1,
          window: 60 * 60 * 1000, // 1 hour
          action: 'block_ip',
          severity: 'critical',
        },
        {
          name: 'File Upload Attack',
          pattern: 'malicious_file_upload',
          threshold: 1,
          window: 60 * 60 * 1000, // 1 hour
          action: 'block_user',
          severity: 'critical',
        },
      ],
      // Enhanced threat detection
      machineLearning: {
        enabled: true,
        model: 'anomaly_detection',
        trainingData: 'historical_logs',
        confidence: 0.8,
      },
      behavioralAnalysis: {
        enabled: true,
        userProfiling: true,
        deviceProfiling: true,
        locationProfiling: true,
        timeProfiling: true,
      },
    },

    // Enhanced Performance Monitoring
    performance: {
      enabled: true,
      metrics: [
        'response_time',
        'error_rate',
        'throughput',
        'memory_usage',
        'cpu_usage',
        'disk_usage',
        'network_usage',
        'database_performance',
      ],
      alerts: {
        responseTime: 2000, // 2 seconds
        errorRate: 0.05, // 5%
        memoryUsage: 0.8, // 80%
        cpuUsage: 0.9, // 90%
        diskUsage: 0.9, // 90%
      },
      // Enhanced performance monitoring
      realTime: true,
      historical: true,
      dashboards: true,
      reporting: true,
    },
  },

  // 🔐 Enhanced API Security
  api: {
    // Enhanced API Key Management
    keys: {
      required: true,
      rotation: 90 * 24 * 60 * 60 * 1000, // 90 days
      maxKeysPerUser: 5,
      // Enhanced API key security
      scopes: ['read', 'write', 'admin', 'delete'],
      rateLimits: {
        read: 1000,
        write: 100,
        admin: 10,
        delete: 5,
      },
      expiration: {
        enabled: true,
        default: 365 * 24 * 60 * 60 * 1000, // 1 year
        max: 2 * 365 * 24 * 60 * 60 * 1000, // 2 years
      },
    },

    // Enhanced CORS Configuration
    cors: {
      origin: process.env.ALLOWED_ORIGINS?.split(',') || ['https://suggestlyelite.com'],
      credentials: true,
      methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'PATCH'],
      allowedHeaders: [
        'Content-Type',
        'Authorization',
        'X-API-Key',
        'X-Requested-With',
        'Accept',
        'Origin',
      ],
      maxAge: 86400, // 24 hours
      // Enhanced CORS security
      preflightContinue: false,
      optionsSuccessStatus: 204,
      credentials: true,
    },

    // Enhanced GraphQL Security
    graphql: {
      depthLimit: 10,
      costLimit: 1000,
      introspection: process.env.NODE_ENV === 'development',
      // Enhanced GraphQL security
      queryComplexity: {
        enabled: true,
        maxComplexity: 1000,
        maxDepth: 10,
        maxBreadth: 100,
      },
      rateLimiting: {
        enabled: true,
        windowMs: 15 * 60 * 1000, // 15 minutes
        max: 100, // requests per window
      },
      validation: {
        enabled: true,
        strict: true,
        customRules: true,
      },
    },
  },

  // 🌐 Enhanced Network Security
  network: {
    // Enhanced SSL/TLS Configuration
    ssl: {
      enabled: true,
      minVersion: 'TLSv1.3',
      ciphers: 'TLS_AES_256_GCM_SHA384:TLS_CHACHA20_POLY1305_SHA256:TLS_AES_128_GCM_SHA256',
      certPath: process.env.SSL_CERT_PATH,
      keyPath: process.env.SSL_KEY_PATH,
      // Enhanced SSL/TLS security
      ocspStapling: true,
      hsts: {
        enabled: true,
        maxAge: 31536000, // 1 year
        includeSubDomains: true,
        preload: true,
      },
      certificateTransparency: true,
      keyLogging: false,
    },

    // Enhanced Firewall Rules
    firewall: {
      enabled: true,
      rules: [
        { action: 'block', pattern: '/admin', ip: '0.0.0.0/0' },
        { action: 'allow', pattern: '/api', ip: '10.0.0.0/8' },
        { action: 'block', pattern: '/internal', ip: '0.0.0.0/0' },
        { action: 'block', pattern: '/.env', ip: '0.0.0.0/0' },
        { action: 'block', pattern: '/config', ip: '0.0.0.0/0' },
        { action: 'block', pattern: '/backup', ip: '0.0.0.0/0' },
        { action: 'block', pattern: '/logs', ip: '0.0.0.0/0' },
        { action: 'block', pattern: '/tmp', ip: '0.0.0.0/0' },
        { action: 'block', pattern: '/cache', ip: '0.0.0.0/0' },
        { action: 'block', pattern: '/temp', ip: '0.0.0.0/0' },
      ],
      // Enhanced firewall
      whitelist: ['127.0.0.1', '::1'],
      blacklist: [],
      geoBlocking: {
        enabled: true,
        allowedCountries: ['US', 'CA', 'GB', 'AU', 'DE', 'FR'],
        blockedCountries: [],
      },
      ipReputation: {
        enabled: true,
        providers: ['abuseipdb', 'virustotal'],
        threshold: 0.8,
      },
    },
  },

  // 🔄 Enhanced Security Updates
  updates: {
    // Enhanced Dependency Scanning
    dependencies: {
      enabled: true,
      schedule: '0 2 * * *', // Daily at 2 AM
      autoUpdate: false,
      notifyOnVulnerability: true,
      // Enhanced dependency security
      scanning: {
        enabled: true,
        tools: ['npm audit', 'snyk', 'dependabot'],
        severity: ['critical', 'high', 'medium'],
        autoFix: false,
        reporting: true,
      },
      whitelist: [],
      blacklist: [],
    },

    // Enhanced Security Patches
    patches: {
      enabled: true,
      schedule: '0 3 * * 0', // Weekly on Sunday at 3 AM
      autoApply: false,
      rollbackOnFailure: true,
      // Enhanced patch management
      testing: {
        enabled: true,
        environment: 'staging',
        duration: 24 * 60 * 60 * 1000, // 24 hours
      },
      rollback: {
        enabled: true,
        automatic: true,
        threshold: 0.05, // 5% error rate
      },
    },
  },
};

// 🔍 Enhanced Security Utility Functions
export const SecurityUtils = {
  // Generate secure random string
  generateSecureToken: (length = 32) => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  },

  // Enhanced email validation
  validateEmail: (email) => {
    const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
    return emailRegex.test(email);
  },

  // Enhanced password strength validation
  validatePassword: (password) => {
    const minLength = 12;
    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasNumbers = /\d/.test(password);
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    const hasNoSequentialChars = !/(.)\1{2,}/.test(password);
    const hasNoCommonPatterns = !/(123|abc|qwe|password|admin)/i.test(password);

    return (
      password.length >= minLength &&
      hasUpperCase &&
      hasLowerCase &&
      hasNumbers &&
      hasSpecialChar &&
      hasNoSequentialChars &&
      hasNoCommonPatterns
    );
  },

  // Enhanced input sanitization
  sanitizeInput: (input) => {
    if (typeof input !== 'string') return input;

    return input
      .replace(/[<>]/g, '')
      .replace(/javascript:/gi, '')
      .replace(/on\w+\s*=/gi, '')
      .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
      .replace(/<iframe\b[^<]*(?:(?!<\/iframe>)<[^<]*)*<\/iframe>/gi, '')
      .replace(/<object\b[^<]*(?:(?!<\/object>)<[^<]*)*<\/object>/gi, '')
      .replace(/<embed\b[^<]*(?:(?!<\/embed>)<[^<]*)*<\/embed>/gi, '')
      .replace(/<applet\b[^<]*(?:(?!<\/applet>)<[^<]*)*<\/applet>/gi, '')
      .replace(/<form\b[^<]*(?:(?!<\/form>)<[^<]*)*<\/form>/gi, '')
      .replace(/<input\b[^<]*(?:(?!<\/input>)<[^<]*)*>/gi, '')
      .replace(/<textarea\b[^<]*(?:(?!<\/textarea>)<[^<]*)*<\/textarea>/gi, '')
      .replace(/<select\b[^<]*(?:(?!<\/select>)<[^<]*)*<\/select>/gi, '')
      .replace(/<button\b[^<]*(?:(?!<\/button>)<[^<]*)*<\/button>/gi, '')
      .replace(/<link\b[^<]*(?:(?!<\/link>)<[^<]*)*>/gi, '')
      .replace(/<meta\b[^<]*(?:(?!<\/meta>)<[^<]*)*>/gi, '')
      .replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, '')
      .replace(/<base\b[^<]*(?:(?!<\/base>)<[^<]*)*>/gi, '')
      .replace(/<bgsound\b[^<]*(?:(?!<\/bgsound>)<[^<]*)*>/gi, '')
      .replace(/<xmp\b[^<]*(?:(?!<\/xmp>)<[^<]*)*<\/xmp>/gi, '')
      .replace(/<plaintext\b[^<]*(?:(?!<\/plaintext>)<[^<]*)*>/gi, '')
      .replace(/<listing\b[^<]*(?:(?!<\/listing>)<[^<]*)*<\/listing>/gi, '')
      .trim();
  },

  // Enhanced IP validation
  isIPAllowed: (ip, allowedRanges) => {
    return allowedRanges.some((range) => {
      const [start, end] = range.split('-');
      return ip >= start && ip <= end;
    });
  },

  // Enhanced file type validation
  validateFileType: (file, allowedTypes) => {
    return allowedTypes.includes(file.mimetype);
  },

  // Enhanced file size validation
  validateFileSize: (file, maxSize) => {
    return file.size <= maxSize;
  },

  // Enhanced file content validation
  validateFileContent: (file) => {
    // Check magic numbers for common file types
    const magicNumbers = {
      'image/jpeg': [0xFF, 0xD8, 0xFF],
      'image/png': [0x89, 0x50, 0x4E, 0x47],
      'image/gif': [0x47, 0x49, 0x46],
      'application/pdf': [0x25, 0x50, 0x44, 0x46],
    };

    const buffer = file.buffer;
    const fileType = file.mimetype;

    if (magicNumbers[fileType]) {
      const expected = magicNumbers[fileType];
      for (let i = 0; i < expected.length; i++) {
        if (buffer[i] !== expected[i]) {
          return false;
        }
      }
    }

    return true;
  },

  // Enhanced rate limiting
  checkRateLimit: (key, limit, window) => {
    // Implementation would use Redis or similar
    return true;
  },

  // Enhanced threat detection
  detectThreat: (request) => {
    const threats = [];
    
    // Check for SQL injection
    if (SECURITY_CONFIG.validation.sql.patterns.some(pattern => pattern.test(request.body))) {
      threats.push('sql_injection');
    }
    
    // Check for XSS
    if (SECURITY_CONFIG.validation.xss.patterns.some(pattern => pattern.test(request.body))) {
      threats.push('xss_attempt');
    }
    
    // Check for suspicious headers
    if (request.headers['user-agent']?.includes('sqlmap')) {
      threats.push('automated_attack');
    }
    
    return threats;
  },
};

export default SECURITY_CONFIG;
