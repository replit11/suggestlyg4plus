import { execSync } from 'child_process';
import fs from 'fs';

// Domain Setup Script for suggestlyg4plus.io
class DomainSetup {
  constructor() {
    this.domain = 'suggestlyg4plus.io';
    this.subdomains = ['www', 'api', 'cdn', 'admin', 'app', 'docs', 'blog', 'support'];
  }

  log(message, type = 'info') {
    const timestamp = new Date().toISOString();
    const prefix = type === 'error' ? '❌' : type === 'warning' ? '⚠️' : '✅';
    console.log(`${prefix} [${timestamp}] ${message}`);
  }

  async setupDomain() {
    console.log('🌐 Setting up suggestlyg4plus.io domain configuration...\n');

    try {
      // 1. Update Vite configuration for domain
      await this.updateViteConfig();

      // 2. Update package.json for domain
      await this.updatePackageJson();

      // 3. Create domain-specific environment files
      await this.createDomainEnvFiles();

      // 4. Update deployment configurations
      await this.updateDeploymentConfigs();

      // 5. Create domain verification files
      await this.createDomainVerification();

      // 6. Update DNS configuration guide
      await this.createDNSGuide();

      console.log('\n🎉 Domain setup complete!');
      console.log(`\n📋 Next steps for ${this.domain}:`);
      console.log('1. Purchase domain from Vercel or your preferred registrar');
      console.log('2. Configure DNS records as specified in DNS_GUIDE.md');
      console.log('3. Set up SSL certificates');
      console.log('4. Configure environment variables');
      console.log('5. Deploy to production');
    } catch (error) {
      this.log(`Domain setup failed: ${error.message}`, 'error');
    }
  }

  async updateViteConfig() {
    this.log('Updating Vite configuration for domain...');

    const viteConfig = `import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    host: true,
    open: true,
  },
  build: {
    outDir: 'dist',
    sourcemap: true,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          ui: ['framer-motion', 'lucide-react'],
          charts: ['recharts'],
        },
      },
    },
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  define: {
    __APP_DOMAIN__: JSON.stringify('${this.domain}'),
    __APP_VERSION__: JSON.stringify(process.env.npm_package_version),
  },
  preview: {
    port: 4173,
    host: true,
  },
});`;

    fs.writeFileSync('vite.config.js', viteConfig);
    this.log('Vite configuration updated');
  }

  async updatePackageJson() {
    this.log('Updating package.json for domain...');

    const packageJsonPath = 'package.json';
    const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));

    // Update package information
    packageJson.name = 'suggestlyg4plus';
    packageJson.description = `Elite Business Platform - ${this.domain}`;
    packageJson.homepage = `https://${this.domain}`;
    packageJson.repository = {
      type: 'git',
      url: `https://github.com/your-username/suggestlyg4plus.git`,
    };

    // Add domain-specific scripts
    packageJson.scripts = {
      ...packageJson.scripts,
      'deploy:domain': `vercel --prod --name ${this.domain}`,
      'deploy:staging': `vercel --name staging.${this.domain}`,
      'domain:verify': 'node scripts/verify-domain.mjs',
      'domain:setup': 'node scripts/domain-setup.mjs',
    };

    fs.writeFileSync(packageJsonPath, JSON.stringify(packageJson, null, 2));
    this.log('Package.json updated');
  }

  async createDomainEnvFiles() {
    this.log('Creating domain-specific environment files...');

    // Production environment
    const prodEnv = `# Production Environment - ${this.domain}
NODE_ENV=production
VITE_APP_DOMAIN=${this.domain}
VITE_APP_ENVIRONMENT=production
VITE_API_BASE_URL=https://api.${this.domain}
VITE_CDN_URL=https://cdn.${this.domain}
VITE_APP_URL=https://${this.domain}

# API Keys (Set these in Vercel dashboard)
VITE_OPENAI_API_KEY=\${OPENAI_API_KEY}
VITE_STRIPE_PUBLISHABLE_KEY=\${STRIPE_PUBLISHABLE_KEY}
VITE_FIREBASE_API_KEY=\${FIREBASE_API_KEY}
VITE_GITHUB_TOKEN=\${GITHUB_TOKEN}

# Analytics
VITE_GOOGLE_ANALYTICS_ID=\${GOOGLE_ANALYTICS_ID}
VITE_SENTRY_DSN=\${SENTRY_DSN}

# Feature Flags
VITE_ENABLE_AI_FEATURES=true
VITE_ENABLE_ANALYTICS=true
VITE_ENABLE_PAYMENTS=true
VITE_ENABLE_NOTIFICATIONS=true`;

    fs.writeFileSync('.env.production', prodEnv);

    // Staging environment
    const stagingEnv = `# Staging Environment - staging.${this.domain}
NODE_ENV=staging
VITE_APP_DOMAIN=staging.${this.domain}
VITE_APP_ENVIRONMENT=staging
VITE_API_BASE_URL=https://api.staging.${this.domain}
VITE_CDN_URL=https://cdn.staging.${this.domain}
VITE_APP_URL=https://staging.${this.domain}

# API Keys (Set these in Vercel dashboard)
VITE_OPENAI_API_KEY=\${OPENAI_API_KEY}
VITE_STRIPE_PUBLISHABLE_KEY=\${STRIPE_PUBLISHABLE_KEY}
VITE_FIREBASE_API_KEY=\${FIREBASE_API_KEY}
VITE_GITHUB_TOKEN=\${GITHUB_TOKEN}

# Analytics
VITE_GOOGLE_ANALYTICS_ID=\${GOOGLE_ANALYTICS_ID}
VITE_SENTRY_DSN=\${SENTRY_DSN}

# Feature Flags
VITE_ENABLE_AI_FEATURES=true
VITE_ENABLE_ANALYTICS=false
VITE_ENABLE_PAYMENTS=false
VITE_ENABLE_NOTIFICATIONS=true`;

    fs.writeFileSync('.env.staging', stagingEnv);

    this.log('Environment files created');
  }

  async updateDeploymentConfigs() {
    this.log('Updating deployment configurations...');

    // Update Vercel configuration
    const vercelConfig = `{
  "version": 2,
  "name": "suggestlyg4plus",
  "domains": ["${this.domain}", "www.${this.domain}"],
  "builds": [
    {
      "src": "package.json",
      "use": "@vercel/static-build",
      "config": {
        "distDir": "dist"
      }
    }
  ],
  "routes": [
    {
      "src": "/api/(.*)",
      "dest": "/api/$1"
    },
    {
      "src": "/(.*)",
      "dest": "/index.html"
    }
  ],
  "env": {
    "NODE_ENV": "production"
  },
  "functions": {
    "api/**/*.js": {
      "runtime": "nodejs18.x"
    }
  }
}`;

    fs.writeFileSync('vercel.json', vercelConfig);

    // Update GitHub Actions for domain
    const ciWorkflow = fs.readFileSync('.github/workflows/ci.yml', 'utf8');
    const updatedCiWorkflow = ciWorkflow.replace(
      /name: Deploy to Vercel/,
      `name: Deploy to ${this.domain}`,
    );
    fs.writeFileSync('.github/workflows/ci.yml', updatedCiWorkflow);

    this.log('Deployment configurations updated');
  }

  async createDomainVerification() {
    this.log('Creating domain verification files...');

    // Create verification file for domain providers
    const verificationContent = `<!-- Domain verification for ${this.domain} -->
<!-- This file is used by domain providers to verify ownership -->
<!-- Do not remove this file -->
<html>
<head>
    <title>Domain Verification - ${this.domain}</title>
    <meta name="description" content="Domain verification for SuggestlyG4Plus">
</head>
<body>
    <h1>Domain Verification</h1>
    <p>This domain is verified for SuggestlyG4Plus Elite Business Platform.</p>
    <p>Domain: ${this.domain}</p>
    <p>Verification Date: ${new Date().toISOString()}</p>
</body>
</html>`;

    fs.writeFileSync('public/domain-verification.html', verificationContent);

    // Create robots.txt for domain
    const robotsTxt = `User-agent: *
Allow: /

# Sitemap
Sitemap: https://${this.domain}/sitemap.xml

# Disallow admin and API routes
Disallow: /admin/
Disallow: /api/
Disallow: /_next/
Disallow: /static/`;

    fs.writeFileSync('public/robots.txt', robotsTxt);

    // Create sitemap
    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://${this.domain}/</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://${this.domain}/pricing</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://${this.domain}/ai-solutions</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://${this.domain}/analytics</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://${this.domain}/security</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
</urlset>`;

    fs.writeFileSync('public/sitemap.xml', sitemap);

    this.log('Domain verification files created');
  }

  async createDNSGuide() {
    this.log('Creating DNS configuration guide...');

    const dnsGuide = `# DNS Configuration Guide for ${this.domain}

## Overview
This guide provides the DNS configuration needed to set up ${this.domain} for the SuggestlyG4Plus Elite Business Platform.

## DNS Records Required

### A Records
| Name | Value | TTL |
|------|-------|-----|
| @ | 76.76.19.19 | 3600 |
| www | 76.76.19.19 | 3600 |

### CNAME Records
| Name | Value | TTL |
|------|-------|-----|
| api | cname.vercel-dns.com | 3600 |
| cdn | cname.vercel-dns.com | 3600 |
| admin | cname.vercel-dns.com | 3600 |
| app | cname.vercel-dns.com | 3600 |
| docs | cname.vercel-dns.com | 3600 |
| blog | cname.vercel-dns.com | 3600 |
| support | cname.vercel-dns.com | 3600 |

### MX Records (for email)
| Name | Value | Priority | TTL |
|------|-------|----------|-----|
| @ | mail.${this.domain} | 10 | 3600 |

### TXT Records
| Name | Value | TTL |
|------|-------|-----|
| @ | "v=spf1 include:_spf.google.com ~all" | 3600 |
| _vercel | "vercel-verification" | 3600 |

## Vercel Configuration

1. Add domain in Vercel dashboard
2. Configure environment variables
3. Set up SSL certificates
4. Configure redirects

## SSL Certificate
Vercel will automatically provision SSL certificates for your domain.

## Verification
After setting up DNS records, verify domain ownership:
- Visit: https://${this.domain}/domain-verification.html
- Check SSL certificate status
- Test all subdomains

## Support
For DNS issues, contact your domain registrar or Vercel support.
`;

    fs.writeFileSync('DNS_GUIDE.md', dnsGuide);
    this.log('DNS configuration guide created');
  }
}

// Run domain setup
const setup = new DomainSetup();
setup.setupDomain();
