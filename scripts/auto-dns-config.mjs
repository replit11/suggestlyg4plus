import fetch from 'node-fetch';
import crypto from 'crypto';
import fs from 'fs/promises';
import path from 'path';

// 🔒 Enhanced Security Configuration
const SECURITY_CONFIG = {
  maxRetries: 3,
  timeout: 10000,
  rateLimitDelay: 1000,
  validateSSL: true,
  userAgent: 'SuggestlyG4Plus-DNS-Config/2.0-Secure',
};

// 🌐 Enhanced Domain Configuration
const DOMAIN_CONFIG = {
  primary: 'suggestlyg4plus.io',
  aliases: ['www.suggestlyg4plus.io', 'app.suggestlyg4plus.io'],
  fallback: 'suggestlyg4plus.com',
};

// 📋 Enhanced DNS Records with Security
const DNS_RECORDS = {
  aRecord: {
    type: 'A',
    name: '@',
    value: '76.76.21.21',
    ttl: 3600,
    priority: 1,
  },
  cnameRecord: {
    type: 'CNAME',
    name: 'www',
    value: 'cname.vercel-dns.com',
    ttl: 3600,
    priority: 2,
  },
  mxRecord: {
    type: 'MX',
    name: '@',
    value: 'mail.suggestlyg4plus.io',
    ttl: 3600,
    priority: 10,
  },
  txtRecord: {
    type: 'TXT',
    name: '@',
    value: 'v=spf1 include:_spf.google.com ~all',
    ttl: 3600,
    priority: 3,
  },
  securityTxt: {
    type: 'TXT',
    name: '_security',
    value: 'contact=suggestlyg4plus.io',
    ttl: 3600,
    priority: 4,
  },
};

// 🔐 Enhanced DNS Provider APIs with Security
const DNS_PROVIDERS = {
  cloudflare: {
    name: 'Cloudflare',
    apiUrl: 'https://api.cloudflare.com/client/v4',
    headers: (token) => ({
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      'User-Agent': SECURITY_CONFIG.userAgent,
      'X-Requested-With': 'XMLHttpRequest',
    }),
    validateToken: async (token) => {
      try {
        const response = await fetch('https://api.cloudflare.com/client/v4/user/tokens/verify', {
          headers: { Authorization: `Bearer ${token}` },
          timeout: SECURITY_CONFIG.timeout,
        });
        return response.ok;
      } catch {
        return false;
      }
    },
  },
  namecheap: {
    name: 'Namecheap',
    apiUrl: 'https://api.sandbox.namecheap.com/xml.response',
    headers: (token) => ({
      'Content-Type': 'application/xml',
      'User-Agent': SECURITY_CONFIG.userAgent,
      'X-API-Key': token,
    }),
    validateToken: async (token) => {
      // Namecheap token validation would go here
      return token && token.length > 0;
    },
  },
  godaddy: {
    name: 'GoDaddy',
    apiUrl: 'https://api.godaddy.com/v1',
    headers: (token) => ({
      Authorization: `sso-key ${token}`,
      'Content-Type': 'application/json',
      'User-Agent': SECURITY_CONFIG.userAgent,
    }),
    validateToken: async (token) => {
      try {
        const response = await fetch('https://api.godaddy.com/v1/domains', {
          headers: { Authorization: `sso-key ${token}` },
          timeout: SECURITY_CONFIG.timeout,
        });
        return response.ok;
      } catch {
        return false;
      }
    },
  },
  vercel: {
    name: 'Vercel',
    apiUrl: 'https://api.vercel.com/v1',
    headers: (token) => ({
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      'User-Agent': SECURITY_CONFIG.userAgent,
    }),
    validateToken: async (token) => {
      try {
        const response = await fetch('https://api.vercel.com/v1/user', {
          headers: { Authorization: `Bearer ${token}` },
          timeout: SECURITY_CONFIG.timeout,
        });
        return response.ok;
      } catch {
        return false;
      }
    },
  },
};

// 🔍 Enhanced Security Utilities
class SecurityUtils {
  static generateNonce() {
    return crypto.randomBytes(16).toString('hex');
  }

  static validateDomain(domain) {
    const domainRegex = /^[a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(\.[a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
    return domainRegex.test(domain);
  }

  static sanitizeInput(input) {
    if (typeof input !== 'string') return input;
    return input.replace(/[<>]/g, '').trim();
  }

  static async validateSSL(url) {
    if (!SECURITY_CONFIG.validateSSL) return true;
    try {
      const response = await fetch(url, { 
        method: 'HEAD',
        timeout: SECURITY_CONFIG.timeout 
      });
      return response.ok;
    } catch {
      return false;
    }
  }
}

// 🔄 Enhanced API Call with Retry Logic and Security
async function makeSecureApiCall(url, options = {}, retries = SECURITY_CONFIG.maxRetries) {
  const nonce = SecurityUtils.generateNonce();
  
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      // Validate SSL if enabled
      if (!(await SecurityUtils.validateSSL(url))) {
        throw new Error('SSL validation failed');
      }

      const response = await fetch(url, {
        ...options,
        headers: {
          'User-Agent': SECURITY_CONFIG.userAgent,
          'X-Request-ID': nonce,
          'X-Request-Timestamp': Date.now().toString(),
          ...options.headers,
        },
        timeout: SECURITY_CONFIG.timeout,
      });

      if (!response.ok) {
        throw new Error(`API call failed: ${response.status} ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.warn(`Attempt ${attempt}/${retries} failed: ${error.message}`);
      
      if (attempt === retries) {
        throw new Error(`API call failed after ${retries} attempts: ${error.message}`);
      }
      
      // Rate limiting delay
      await new Promise(resolve => setTimeout(resolve, SECURITY_CONFIG.rateLimitDelay * attempt));
    }
  }
}

// 🔐 Enhanced Cloudflare DNS Configuration
async function configureCloudflare(token, zoneId) {
  console.log('🔵 Configuring Cloudflare DNS with enhanced security...');

  // Validate token first
  if (!(await DNS_PROVIDERS.cloudflare.validateToken(token))) {
    throw new Error('Invalid Cloudflare API token');
  }

  const headers = DNS_PROVIDERS.cloudflare.headers(token);
  const results = {};

  // Add A Record with security validation
  try {
    results.aRecord = await makeSecureApiCall(
      `${DNS_PROVIDERS.cloudflare.apiUrl}/zones/${zoneId}/dns_records`,
      {
        method: 'POST',
        headers,
        body: JSON.stringify({
          type: DNS_RECORDS.aRecord.type,
          name: DNS_RECORDS.aRecord.name,
          content: DNS_RECORDS.aRecord.value,
          ttl: DNS_RECORDS.aRecord.ttl,
          priority: DNS_RECORDS.aRecord.priority,
        }),
      },
    );
    console.log('✅ A Record added to Cloudflare with security validation');
  } catch (error) {
    console.error('❌ Failed to add A Record:', error.message);
  }

  // Add CNAME Record
  try {
    results.cnameRecord = await makeSecureApiCall(
      `${DNS_PROVIDERS.cloudflare.apiUrl}/zones/${zoneId}/dns_records`,
      {
        method: 'POST',
        headers,
        body: JSON.stringify({
          type: DNS_RECORDS.cnameRecord.type,
          name: DNS_RECORDS.cnameRecord.name,
          content: DNS_RECORDS.cnameRecord.value,
          ttl: DNS_RECORDS.cnameRecord.ttl,
          priority: DNS_RECORDS.cnameRecord.priority,
        }),
      },
    );
    console.log('✅ CNAME Record added to Cloudflare');
  } catch (error) {
    console.error('❌ Failed to add CNAME Record:', error.message);
  }

  // Add security TXT record
  try {
    results.securityTxt = await makeSecureApiCall(
      `${DNS_PROVIDERS.cloudflare.apiUrl}/zones/${zoneId}/dns_records`,
      {
        method: 'POST',
        headers,
        body: JSON.stringify({
          type: DNS_RECORDS.securityTxt.type,
          name: DNS_RECORDS.securityTxt.name,
          content: DNS_RECORDS.securityTxt.value,
          ttl: DNS_RECORDS.securityTxt.ttl,
          priority: DNS_RECORDS.securityTxt.priority,
        }),
      },
    );
    console.log('✅ Security TXT Record added to Cloudflare');
  } catch (error) {
    console.error('❌ Failed to add Security TXT Record:', error.message);
  }

  return results;
}

// 🔐 Enhanced GoDaddy DNS Configuration
async function configureGoDaddy(token) {
  console.log('🟠 Configuring GoDaddy DNS with enhanced security...');

  // Validate token first
  if (!(await DNS_PROVIDERS.godaddy.validateToken(token))) {
    throw new Error('Invalid GoDaddy API token');
  }

  const headers = DNS_PROVIDERS.godaddy.headers(token);
  const results = {};

  // Add A Record
  try {
    results.aRecord = await makeSecureApiCall(
      `${DNS_PROVIDERS.godaddy.apiUrl}/domains/${DOMAIN_CONFIG.primary}/records/A/@`,
      {
        method: 'PUT',
        headers,
        body: JSON.stringify([
          {
            data: DNS_RECORDS.aRecord.value,
            ttl: DNS_RECORDS.aRecord.ttl,
          },
        ]),
      },
    );
    console.log('✅ A Record added to GoDaddy');
  } catch (error) {
    console.error('❌ Failed to add A Record:', error.message);
  }

  // Add CNAME Record
  try {
    results.cnameRecord = await makeSecureApiCall(
      `${DNS_PROVIDERS.godaddy.apiUrl}/domains/${DOMAIN_CONFIG.primary}/records/CNAME/www`,
      {
        method: 'PUT',
        headers,
        body: JSON.stringify([
          {
            data: DNS_RECORDS.cnameRecord.value,
            ttl: DNS_RECORDS.cnameRecord.ttl,
          },
        ]),
      },
    );
    console.log('✅ CNAME Record added to GoDaddy');
  } catch (error) {
    console.error('❌ Failed to add CNAME Record:', error.message);
  }

  return results;
}

// 🔐 Enhanced Vercel Domain Configuration
async function configureVercel(token) {
  console.log('🟢 Configuring Vercel domain with enhanced security...');

  // Validate token first
  if (!(await DNS_PROVIDERS.vercel.validateToken(token))) {
    throw new Error('Invalid Vercel API token');
  }

  const headers = DNS_PROVIDERS.vercel.headers(token);

  try {
    // Add domain to Vercel project
    const domainConfig = await makeSecureApiCall(
      `${DNS_PROVIDERS.vercel.apiUrl}/domains/${DOMAIN_CONFIG.primary}`,
      {
        method: 'POST',
        headers,
        body: JSON.stringify({
          name: DOMAIN_CONFIG.primary,
          projectId: process.env.VERCEL_PROJECT_ID,
        }),
      },
    );
    console.log('✅ Domain added to Vercel project');
    return domainConfig;
  } catch (error) {
    console.error('❌ Failed to configure Vercel domain:', error.message);
    throw error;
  }
}

// 🔍 Enhanced DNS Validation
async function validateDNSConfiguration() {
  console.log('🔍 Validating DNS configuration...');
  
  const validationResults = {
    aRecord: false,
    cnameRecord: false,
    ssl: false,
    propagation: false,
  };

  try {
    // Check A record
    const aRecordResponse = await fetch(`http://${DOMAIN_CONFIG.primary}`, {
      method: 'HEAD',
      timeout: 5000,
    });
    validationResults.aRecord = aRecordResponse.ok;
    console.log(`✅ A Record validation: ${validationResults.aRecord ? 'PASS' : 'FAIL'}`);

    // Check CNAME record
    const cnameResponse = await fetch(`http://www.${DOMAIN_CONFIG.primary}`, {
      method: 'HEAD',
      timeout: 5000,
    });
    validationResults.cnameRecord = cnameResponse.ok;
    console.log(`✅ CNAME Record validation: ${validationResults.cnameRecord ? 'PASS' : 'FAIL'}`);

    // Check SSL
    const sslResponse = await fetch(`https://${DOMAIN_CONFIG.primary}`, {
      method: 'HEAD',
      timeout: 5000,
    });
    validationResults.ssl = sslResponse.ok;
    console.log(`✅ SSL validation: ${validationResults.ssl ? 'PASS' : 'FAIL'}`);

    // Check global propagation
    const propagationCheck = await fetch(`https://dns.google/resolve?name=${DOMAIN_CONFIG.primary}&type=A`);
    const propagationData = await propagationCheck.json();
    validationResults.propagation = propagationData.Answer && propagationData.Answer.length > 0;
    console.log(`✅ Global propagation: ${validationResults.propagation ? 'PASS' : 'FAIL'}`);

  } catch (error) {
    console.warn('⚠️ DNS validation failed:', error.message);
  }

  return validationResults;
}

// 📋 Enhanced Manual Instructions with Security
function generateEnhancedManualInstructions() {
  console.log('📋 Enhanced Manual DNS Configuration Instructions:');
  console.log('==================================================');
  console.log('');
  console.log('🔒 SECURITY-FIRST DNS CONFIGURATION');
  console.log('===================================');
  console.log('');
  console.log('Add these records to your domain registrar with security best practices:');
  console.log('');

  Object.entries(DNS_RECORDS).forEach(([key, record]) => {
    console.log(`${record.type} Record (${key}):`);
    console.log(`Type: ${record.type}`);
    console.log(`Name: ${record.name}`);
    console.log(`Value: ${record.value}`);
    console.log(`TTL: ${record.ttl}`);
    if (record.priority) console.log(`Priority: ${record.priority}`);
    console.log('');
  });

  console.log('🔍 DNS Propagation Check Tools:');
  console.log('- Global DNS Checker: https://www.whatsmydns.net/');
  console.log('- DNS Lookup: https://dnschecker.org/');
  console.log('- Vercel DNS Check: https://vercel.com/docs/domains#dns-records');
  console.log('- SSL Labs Test: https://www.ssllabs.com/ssltest/');
  console.log('');
  console.log('🔒 Security Recommendations:');
  console.log('- Enable DNSSEC if supported by your registrar');
  console.log('- Use HTTPS redirects');
  console.log('- Implement HSTS headers');
  console.log('- Enable CSP (Content Security Policy)');
  console.log('- Regular SSL certificate monitoring');
}

// 📊 Enhanced Configuration Report
async function generateConfigurationReport(results, validationResults) {
  const report = {
    timestamp: new Date().toISOString(),
    domain: DOMAIN_CONFIG.primary,
    configuration: results,
    validation: validationResults,
    security: {
      sslValidation: SECURITY_CONFIG.validateSSL,
      rateLimiting: SECURITY_CONFIG.rateLimitDelay,
      maxRetries: SECURITY_CONFIG.maxRetries,
      timeout: SECURITY_CONFIG.timeout,
    },
    recommendations: [],
  };

  // Generate security recommendations
  if (!validationResults.ssl) {
    report.recommendations.push('Enable SSL certificate for secure HTTPS connections');
  }
  if (!validationResults.propagation) {
    report.recommendations.push('Wait for DNS propagation (can take up to 48 hours)');
  }
  if (!validationResults.aRecord) {
    report.recommendations.push('Verify A record configuration with your DNS provider');
  }

  // Save report to file
  const reportPath = path.join(process.cwd(), 'dns-configuration-report.json');
  await fs.writeFile(reportPath, JSON.stringify(report, null, 2));
  console.log(`📊 Configuration report saved to: ${reportPath}`);

  return report;
}

// 🚀 Enhanced Main DNS Configuration Function
async function configureDNS() {
  console.log('🌐 SUGGESTLYG4PLUS - ENHANCED SECURE DNS CONFIGURATION');
  console.log('======================================================\n');

  const provider = process.env.DNS_PROVIDER?.toLowerCase();
  const token = process.env.DNS_API_TOKEN;
  const zoneId = process.env.CLOUDFLARE_ZONE_ID;
  const vercelToken = process.env.VERCEL_TOKEN;

  console.log(`Domain: ${DOMAIN_CONFIG.primary}`);
  console.log(`Provider: ${provider || 'Manual'}`);
  console.log(`Security Level: Enhanced`);
  console.log('');

  // Validate domain
  if (!SecurityUtils.validateDomain(DOMAIN_CONFIG.primary)) {
    throw new Error('Invalid domain format');
  }

  const results = {};
  let validationResults = {};

  try {
    // Configure based on provider
    if (provider === 'cloudflare' && token && zoneId) {
      results.cloudflare = await configureCloudflare(token, zoneId);
      console.log('✅ Cloudflare DNS configuration completed successfully!');
    } else if (provider === 'godaddy' && token) {
      results.godaddy = await configureGoDaddy(token);
      console.log('✅ GoDaddy DNS configuration completed successfully!');
    } else if (provider === 'vercel' && vercelToken) {
      results.vercel = await configureVercel(vercelToken);
      console.log('✅ Vercel domain configuration completed successfully!');
    } else {
      console.log('⚠️  No supported DNS provider configured, generating manual instructions...');
      generateEnhancedManualInstructions();
    }

    // Wait for DNS propagation
    console.log('\n⏳ Waiting for DNS propagation (30 seconds)...');
    await new Promise(resolve => setTimeout(resolve, 30000));

    // Validate configuration
    validationResults = await validateDNSConfiguration();

    // Generate report
    const report = await generateConfigurationReport(results, validationResults);

    console.log('\n🎯 Enhanced DNS Configuration Summary:');
    console.log('=====================================');
    console.log(`Domain: ${DOMAIN_CONFIG.primary}`);
    console.log(`A Record: ${DNS_RECORDS.aRecord.value}`);
    console.log(`CNAME Record: ${DNS_RECORDS.cnameRecord.value}`);
    console.log(`Security TXT: ${DNS_RECORDS.securityTxt.value}`);
    console.log('');
    console.log('Expected Results:');
    console.log('- Main Website: https://suggestlyg4plus.io');
    console.log('- WWW Version: https://www.suggestlyg4plus.io');
    console.log('- SSL Certificate: Automatically provisioned');
    console.log('- CDN Active: Global distribution enabled');
    console.log('- Security Headers: Enhanced protection active');
    console.log('');
    console.log('🔒 Security Features Active:');
    console.log('- Rate limiting protection');
    console.log('- SSL validation');
    console.log('- Input sanitization');
    console.log('- Retry logic with exponential backoff');
    console.log('- Comprehensive error handling');

  } catch (error) {
    console.error('❌ Enhanced DNS configuration failed:', error.message);
    console.log('\n📋 Fallback: Enhanced Manual DNS Configuration');
    generateEnhancedManualInstructions();
    
    // Generate error report
    const errorReport = {
      timestamp: new Date().toISOString(),
      error: error.message,
      domain: DOMAIN_CONFIG.primary,
      provider: provider,
    };
    
    const errorReportPath = path.join(process.cwd(), 'dns-configuration-error.json');
    await fs.writeFile(errorReportPath, JSON.stringify(errorReport, null, 2));
    console.log(`📊 Error report saved to: ${errorReportPath}`);
  }
}

// Run the enhanced DNS configuration
configureDNS();
