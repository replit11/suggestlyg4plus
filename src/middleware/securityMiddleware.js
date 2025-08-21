// 🔒 Enhanced Security Middleware
// Zero-Trust Security Implementation with Advanced Threat Detection

import { SECURITY_CONFIG, SecurityUtils } from '../../security.config.js';

class SecurityMiddleware {
  constructor() {
    this.threatDetection = {
      ipBlacklist: new Set(),
      rateLimitStore: new Map(),
      suspiciousActivity: new Map(),
      failedLogins: new Map(),
    };

    this.securityHeaders = {
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'DENY',
      'X-XSS-Protection': '1; mode=block',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
      'Permissions-Policy':
        'camera=(), microphone=(), geolocation=(), payment=(), usb=(), magnetometer=(), gyroscope=()',
      'Strict-Transport-Security': 'max-age=31536000; includeSubDomains; preload',
      'X-DNS-Prefetch-Control': 'on',
      'X-Download-Options': 'noopen',
      'X-Permitted-Cross-Domain-Policies': 'none',
      'X-Robots-Tag': 'noindex, nofollow',
      'X-Debug-Token': 'disabled',
      'X-Powered-By': 'removed',
      'X-AspNet-Version': 'removed',
      'X-AspNetMvc-Version': 'removed',
    };

    this.cspDirectives = {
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
      'worker-src': ["'self'", 'blob:'],
      'child-src': ["'self'"],
      'manifest-src': ["'self'"],
      'prefetch-src': ["'self'"],
      'media-src': ["'self'"],
    };
  }

  // 🔐 Apply Security Headers
  applySecurityHeaders(req, res, next) {
    // Apply basic security headers
    Object.entries(this.securityHeaders).forEach(([key, value]) => {
      res.setHeader(key, value);
    });

    // Apply Content Security Policy
    const cspString = Object.entries(this.cspDirectives)
      .map(([directive, sources]) => `${directive} ${sources.join(' ')}`)
      .join('; ');
    
    res.setHeader('Content-Security-Policy', cspString);

    next();
  }

  // 🛡️ Rate Limiting with Enhanced Security
  rateLimit(req, res, next) {
    const key = this.generateRateLimitKey(req);
    const now = Date.now();
    const windowMs = SECURITY_CONFIG.rateLimit.windowMs;
    const max = SECURITY_CONFIG.rateLimit.max;

    // Clean old entries
    this.cleanupRateLimitStore(now, windowMs);

    // Check rate limit
    const userRequests = this.threatDetection.rateLimitStore.get(key) || [];
    const recentRequests = userRequests.filter((time) => now - time < windowMs);

    if (recentRequests.length >= max) {
      // Rate limit exceeded
      this.logSecurityEvent('rate_limit_exceeded', {
        ip: req.ip,
        userAgent: req.headers['user-agent'],
        path: req.path,
        method: req.method,
      });

      return res.status(429).json({
        error: 'Rate limit exceeded',
        retryAfter: Math.ceil(windowMs / 1000),
        message: SECURITY_CONFIG.rateLimit.message,
      });
    }

    // Add current request
    recentRequests.push(now);
    this.threatDetection.rateLimitStore.set(key, recentRequests);

    // Add rate limit headers
    res.setHeader('X-RateLimit-Limit', max);
    res.setHeader('X-RateLimit-Remaining', max - recentRequests.length);
    res.setHeader('X-RateLimit-Reset', new Date(now + windowMs).toISOString());

    next();
  }

  // 🔍 Enhanced Threat Detection
  detectThreats(req, res, next) {
    const threats = [];

    // Check for SQL injection
    if (this.detectSQLInjection(req)) {
      threats.push('sql_injection');
    }

    // Check for XSS
    if (this.detectXSS(req)) {
      threats.push('xss_attempt');
    }

    // Check for suspicious headers
    if (this.detectSuspiciousHeaders(req)) {
      threats.push('suspicious_headers');
    }

    // Check for automated attacks
    if (this.detectAutomatedAttacks(req)) {
      threats.push('automated_attack');
    }

    // Check for file upload attacks
    if (this.detectFileUploadAttacks(req)) {
      threats.push('file_upload_attack');
    }

    // Handle threats
    if (threats.length > 0) {
      this.handleThreats(req, res, threats);
      return;
    }

    next();
  }

  // 🔐 SQL Injection Detection
  detectSQLInjection(req) {
    const patterns = SECURITY_CONFIG.validation.sql.patterns;
    const body = JSON.stringify(req.body || {});
    const query = JSON.stringify(req.query || {});
    const params = JSON.stringify(req.params || {});

    return patterns.some(pattern => 
      pattern.test(body) || pattern.test(query) || pattern.test(params)
    );
  }

  // 🔐 XSS Detection
  detectXSS(req) {
    const patterns = SECURITY_CONFIG.validation.xss.patterns;
    const body = JSON.stringify(req.body || {});
    const query = JSON.stringify(req.query || {});
    const params = JSON.stringify(req.params || {});

    return patterns.some(pattern => 
      pattern.test(body) || pattern.test(query) || pattern.test(params)
    );
  }

  // 🔐 Suspicious Headers Detection
  detectSuspiciousHeaders(req) {
    const suspiciousPatterns = [
      /sqlmap/i,
      /nmap/i,
      /burp/i,
      /zap/i,
      /nikto/i,
      /dirb/i,
      /gobuster/i,
    ];

    const userAgent = req.headers['user-agent'] || '';
    const referer = req.headers['referer'] || '';

    return suspiciousPatterns.some(pattern => 
      pattern.test(userAgent) || pattern.test(referer)
    );
  }

  // 🔐 Automated Attack Detection
  detectAutomatedAttacks(req) {
    const automatedPatterns = [
      /bot/i,
      /crawler/i,
      /spider/i,
      /scraper/i,
      /automation/i,
    ];

    const userAgent = req.headers['user-agent'] || '';
    const requestRate = this.getRequestRate(req.ip);

    return automatedPatterns.some(pattern => pattern.test(userAgent)) || requestRate > 100;
  }

  // 🔐 File Upload Attack Detection
  detectFileUploadAttacks(req) {
    if (!req.files || !req.files.length) return false;

    return req.files.some(file => {
      // Check file type
      if (!SECURITY_CONFIG.validation.fileUpload.allowedTypes.includes(file.mimetype)) {
        return true;
      }

      // Check file size
      if (file.size > SECURITY_CONFIG.validation.fileUpload.maxSize) {
        return true;
      }

      // Check file extension
      const extension = file.originalname.split('.').pop().toLowerCase();
      if (!SECURITY_CONFIG.validation.fileUpload.allowedExtensions.includes(`.${extension}`)) {
        return true;
      }

      return false;
    });
  }

  // 🚨 Handle Threats
  handleThreats(req, res, threats) {
    const ip = req.ip;
    const threatLevel = this.calculateThreatLevel(threats);

    // Log security event
    this.logSecurityEvent('threat_detected', {
      ip,
      threats,
      threatLevel,
      path: req.path,
      method: req.method,
      userAgent: req.headers['user-agent'],
    });

    // Block IP if threat level is high
    if (threatLevel === 'critical') {
      this.threatDetection.ipBlacklist.add(ip);
      this.logSecurityEvent('ip_blocked', { ip, reason: 'critical_threat' });
    }

    // Return appropriate response
    res.status(403).json({
      error: 'Access denied',
      message: 'Security violation detected',
      code: 'SECURITY_VIOLATION',
    });
  }

  // 🔐 IP Blacklist Check
  checkIPBlacklist(req, res, next) {
    if (this.threatDetection.ipBlacklist.has(req.ip)) {
      this.logSecurityEvent('blocked_request', {
        ip: req.ip,
        path: req.path,
        method: req.method,
      });

      return res.status(403).json({
        error: 'Access denied',
        message: 'IP address is blacklisted',
        code: 'IP_BLACKLISTED',
      });
    }

    next();
  }

  // 🔐 Input Validation and Sanitization
  validateAndSanitizeInput(req, res, next) {
    // Sanitize request body
    if (req.body) {
      req.body = this.sanitizeObject(req.body);
    }

    // Sanitize query parameters
    if (req.query) {
      req.query = this.sanitizeObject(req.query);
    }

    // Sanitize URL parameters
    if (req.params) {
      req.params = this.sanitizeObject(req.params);
    }

    next();
  }

  // 🔐 File Upload Security
  validateFileUpload(req, res, next) {
    if (!req.files || !req.files.length) {
      return next();
    }

    const validationErrors = [];

    req.files.forEach(file => {
      // Validate file type
      if (!SECURITY_CONFIG.validation.fileUpload.allowedTypes.includes(file.mimetype)) {
        validationErrors.push(`Invalid file type: ${file.mimetype}`);
      }

      // Validate file size
      if (file.size > SECURITY_CONFIG.validation.fileUpload.maxSize) {
        validationErrors.push(`File too large: ${file.size} bytes`);
      }

      // Validate file extension
      const extension = file.originalname.split('.').pop().toLowerCase();
      if (!SECURITY_CONFIG.validation.fileUpload.allowedExtensions.includes(`.${extension}`)) {
        validationErrors.push(`Invalid file extension: ${extension}`);
      }

      // Validate file content (basic check)
      if (!SecurityUtils.validateFileContent(file)) {
        validationErrors.push(`Invalid file content: ${file.originalname}`);
      }
    });

    if (validationErrors.length > 0) {
      this.logSecurityEvent('file_upload_violation', {
        ip: req.ip,
        errors: validationErrors,
        files: req.files.map(f => f.originalname),
      });

      return res.status(400).json({
        error: 'File upload validation failed',
        details: validationErrors,
        code: 'FILE_UPLOAD_VIOLATION',
      });
    }

    next();
  }

  // 🔐 Authentication Security
  validateAuthentication(req, res, next) {
    // Check for valid JWT token
    const token = req.headers.authorization?.replace('Bearer ', '');
    
    if (token) {
      try {
        // Validate JWT token (implementation would use a JWT library)
        const isValid = this.validateJWTToken(token);
        
        if (!isValid) {
          this.logSecurityEvent('invalid_token', {
            ip: req.ip,
            path: req.path,
          });

          return res.status(401).json({
            error: 'Invalid authentication token',
            code: 'INVALID_TOKEN',
          });
        }
      } catch (error) {
        this.logSecurityEvent('token_validation_error', {
          ip: req.ip,
          error: error.message,
        });

        return res.status(401).json({
          error: 'Token validation failed',
          code: 'TOKEN_VALIDATION_ERROR',
        });
      }
    }

    next();
  }

  // 🔐 CORS Security
  corsSecurity(req, res, next) {
    const origin = req.headers.origin;
    const allowedOrigins = SECURITY_CONFIG.api.cors.origin;

    if (origin && !allowedOrigins.includes(origin)) {
      this.logSecurityEvent('cors_violation', {
        ip: req.ip,
        origin,
        allowedOrigins,
      });

      return res.status(403).json({
        error: 'CORS policy violation',
        code: 'CORS_VIOLATION',
      });
    }

    // Set CORS headers
    if (origin && allowedOrigins.includes(origin)) {
      res.setHeader('Access-Control-Allow-Origin', origin);
    }

    res.setHeader('Access-Control-Allow-Credentials', 'true');
    res.setHeader('Access-Control-Allow-Methods', SECURITY_CONFIG.api.cors.methods.join(', '));
    res.setHeader('Access-Control-Allow-Headers', SECURITY_CONFIG.api.cors.allowedHeaders.join(', '));
    res.setHeader('Access-Control-Max-Age', SECURITY_CONFIG.api.cors.maxAge);

    next();
  }

  // 🔐 Request Logging and Monitoring
  logRequest(req, res, next) {
    const startTime = Date.now();

    // Log request start
    this.logSecurityEvent('request_start', {
      ip: req.ip,
      method: req.method,
      path: req.path,
      userAgent: req.headers['user-agent'],
      timestamp: new Date().toISOString(),
    });

    // Override res.end to log response
    const originalEnd = res.end;
    res.end = function(chunk, encoding) {
      const endTime = Date.now();
      const duration = endTime - startTime;

      // Log request completion
      this.logSecurityEvent('request_end', {
        ip: req.ip,
        method: req.method,
        path: req.path,
        statusCode: res.statusCode,
        duration,
        timestamp: new Date().toISOString(),
      });

      originalEnd.call(this, chunk, encoding);
    }.bind(this);

    next();
  }

  // 🔐 Error Handling
  errorHandler(err, req, res, next) {
    // Log error
    this.logSecurityEvent('error_occurred', {
      ip: req.ip,
      path: req.path,
      method: req.method,
      error: err.message,
      stack: err.stack,
      timestamp: new Date().toISOString(),
    });

    // Don't expose internal errors in production
    const isProduction = process.env.NODE_ENV === 'production';
    
    res.status(err.status || 500).json({
      error: isProduction ? 'Internal server error' : err.message,
      code: err.code || 'INTERNAL_ERROR',
      ...(isProduction ? {} : { stack: err.stack }),
    });
  }

  // 🔐 Utility Methods
  generateRateLimitKey(req) {
    return `${req.ip}:${req.headers['user-agent']}:${req.path}`;
  }

  cleanupRateLimitStore(now, windowMs) {
    for (const [key, requests] of this.threatDetection.rateLimitStore.entries()) {
      const validRequests = requests.filter(time => now - time < windowMs);
      if (validRequests.length === 0) {
        this.threatDetection.rateLimitStore.delete(key);
      } else {
        this.threatDetection.rateLimitStore.set(key, validRequests);
      }
    }
  }

  getRequestRate(ip) {
    const now = Date.now();
    const windowMs = 60000; // 1 minute
    const requests = this.threatDetection.rateLimitStore.get(ip) || [];
    return requests.filter(time => now - time < windowMs).length;
  }

  calculateThreatLevel(threats) {
    const criticalThreats = ['sql_injection', 'xss_attempt', 'file_upload_attack'];
    const highThreats = ['automated_attack', 'suspicious_headers'];
    
    if (threats.some(t => criticalThreats.includes(t))) {
      return 'critical';
    } else if (threats.some(t => highThreats.includes(t))) {
      return 'high';
    } else {
      return 'medium';
    }
  }

  sanitizeObject(obj) {
    const sanitized = {};
    
    for (const [key, value] of Object.entries(obj)) {
      if (typeof value === 'string') {
        sanitized[key] = SecurityUtils.sanitizeInput(value);
      } else if (typeof value === 'object' && value !== null) {
        sanitized[key] = this.sanitizeObject(value);
      } else {
        sanitized[key] = value;
      }
    }
    
    return sanitized;
  }

  validateJWTToken(token) {
    // Implementation would use a JWT library like jsonwebtoken
    // This is a placeholder for the actual implementation
    try {
      // Verify token signature, expiration, issuer, audience, etc.
      return true;
    } catch (error) {
      return false;
    }
  }

  logSecurityEvent(eventType, data) {
    const logEntry = {
      timestamp: new Date().toISOString(),
      eventType,
      ...data,
    };

    // Log to console in development
    if (process.env.NODE_ENV === 'development') {
      console.log('🔒 Security Event:', logEntry);
    }

    // In production, this would log to a secure logging service
    // or send to a security monitoring system
  }

  // 🔐 Get Middleware Stack
  getMiddlewareStack() {
    return [
      this.applySecurityHeaders.bind(this),
      this.checkIPBlacklist.bind(this),
      this.rateLimit.bind(this),
      this.detectThreats.bind(this),
      this.validateAndSanitizeInput.bind(this),
      this.validateFileUpload.bind(this),
      this.validateAuthentication.bind(this),
      this.corsSecurity.bind(this),
      this.logRequest.bind(this),
    ];
  }
}

export default SecurityMiddleware;
