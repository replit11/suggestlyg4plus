#!/usr/bin/env node

/**
 * 🚀 Deploy Everywhere - SuggestlyG4Plus
 * Comprehensive deployment script for all major platforms
 */

const { execSync, spawn } = require('child_process');
const fs = require('fs');
const path = require('path');
const https = require('https');
const http = require('http');

// Colors for console output
const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m',
  white: '\x1b[37m',
};

const log = {
  info: (msg) => console.log(`${colors.blue}ℹ️  ${msg}${colors.reset}`),
  success: (msg) => console.log(`${colors.green}✅ ${msg}${colors.reset}`),
  warning: (msg) => console.log(`${colors.yellow}⚠️  ${msg}${colors.reset}`),
  error: (msg) => console.log(`${colors.red}❌ ${msg}${colors.reset}`),
  title: (msg) => console.log(`${colors.bright}${colors.cyan}🚀 ${msg}${colors.reset}`),
  platform: (msg) => console.log(`${colors.magenta}📦 ${msg}${colors.reset}`),
};

// Configuration
const config = {
  projectName: 'suggestlyg4plus',
  version: '3.0.0',
  platforms: {
    vercel: {
      name: 'Vercel',
      command: 'vercel --prod',
      configFile: 'vercel.json',
      envFile: '.env.vercel',
    },
    netlify: {
      name: 'Netlify',
      command: 'netlify deploy --prod',
      configFile: 'netlify.toml',
      envFile: '.env.netlify',
    },
    railway: {
      name: 'Railway',
      command: 'railway up',
      configFile: 'railway.json',
      envFile: '.env.railway',
    },
    heroku: {
      name: 'Heroku',
      command: 'git push heroku main',
      configFile: 'Procfile',
      envFile: '.env.heroku',
    },
    render: {
      name: 'Render',
      command: 'render deploy',
      configFile: 'render.yaml',
      envFile: '.env.render',
    },
    digitalocean: {
      name: 'DigitalOcean App Platform',
      command: 'doctl apps create --spec app.yaml',
      configFile: 'app.yaml',
      envFile: '.env.digitalocean',
    },
    aws: {
      name: 'AWS Amplify',
      command: 'amplify publish',
      configFile: 'amplify.yml',
      envFile: '.env.aws',
    },
    firebase: {
      name: 'Firebase Hosting',
      command: 'firebase deploy',
      configFile: 'firebase.json',
      envFile: '.env.firebase',
    },
    cloudflare: {
      name: 'Cloudflare Pages',
      command: 'wrangler pages publish dist',
      configFile: 'wrangler.toml',
      envFile: '.env.cloudflare',
    },
  },
};

// Utility functions
const execCommand = (command, options = {}) => {
  try {
    log.info(`Executing: ${command}`);
    const result = execSync(command, {
      stdio: 'inherit',
      encoding: 'utf8',
      ...options,
    });
    return { success: true, output: result };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

const checkDependency = (dependency) => {
  try {
    execSync(`which ${dependency}`, { stdio: 'ignore' });
    return true;
  } catch {
    return false;
  }
};

const createConfigFile = (platform, config) => {
  const configs = {
    vercel: {
      version: 2,
      builds: [
        {
          src: 'package.json',
          use: '@vercel/static-build',
          config: { distDir: 'dist' },
        },
      ],
      routes: [{ handle: 'filesystem' }, { src: '/(.*)', dest: '/index.html' }],
    },
    netlify: {
      build: {
        command: 'npm run build',
        publish: 'dist',
      },
      redirects: [{ from: '/*', to: '/index.html', status: 200 }],
    },
    railway: {
      build: {
        builder: 'nixpacks',
      },
      deploy: {
        startCommand: 'npm start',
      },
    },
    heroku: {
      web: 'npm start',
    },
    render: {
      services: [
        {
          type: 'web',
          name: 'suggestlyg4plus',
          env: 'node',
          buildCommand: 'npm install && npm run build',
          startCommand: 'npm start',
        },
      ],
    },
    digitalocean: {
      name: 'suggestlyg4plus',
      services: [
        {
          name: 'web',
          source_dir: '/',
          github: {
            repo: 'suggestlyg4plus/suggestlyg4plus',
            branch: 'main',
          },
          run_command: 'npm start',
          build_command: 'npm install && npm run build',
        },
      ],
    },
    amplify: {
      version: 1,
      frontend: {
        phases: {
          preBuild: {
            commands: ['npm install'],
          },
          build: {
            commands: ['npm run build'],
          },
        },
        artifacts: {
          baseDirectory: 'dist',
          files: ['**/*'],
        },
      },
    },
    firebase: {
      hosting: {
        public: 'dist',
        ignore: ['firebase.json', '**/.*', '**/node_modules/**'],
        rewrites: [{ source: '**', destination: '/index.html' }],
      },
    },
    cloudflare: {
      name: 'suggestlyg4plus',
      compatibility_date: '2024-01-01',
      compatibility_flags: ['nodejs_compat'],
    },
  };

  const configContent = configs[platform];
  if (configContent) {
    const configFile = config.configFile;
    const content =
      typeof configContent === 'object' ? JSON.stringify(configContent, null, 2) : configContent;

    fs.writeFileSync(configFile, content);
    log.success(`Created ${configFile}`);
  }
};

const createEnvFile = (platform) => {
  const envTemplate = `# ${platform.name} Environment Variables
NODE_ENV=production
PORT=3000
REACT_APP_API_URL=https://api.suggestlyg4plus.com
REACT_APP_ANALYTICS_ID=GA_MEASUREMENT_ID
REACT_APP_SLACK_WEBHOOK_URL=your_slack_webhook_url
REACT_APP_EMAIL_SERVICE=smtp.gmail.com
REACT_APP_EMAIL_PORT=587
REACT_APP_EMAIL_USER=your_email@gmail.com
REACT_APP_EMAIL_PASS=your_email_password
REACT_APP_STRIPE_PUBLIC_KEY=pk_test_your_stripe_key
REACT_APP_SENTRY_DSN=your_sentry_dsn
REACT_APP_LOG_LEVEL=info
REACT_APP_FEATURE_FLAGS=analytics,slack,email,payments
REACT_APP_VERSION=${config.version}
REACT_APP_BUILD_DATE=${new Date().toISOString()}
REACT_APP_DEPLOYMENT_PLATFORM=${platform.name}
`;

  fs.writeFileSync(platform.envFile, envTemplate);
  log.success(`Created ${platform.envFile}`);
};

const checkHealth = (url) => {
  return new Promise((resolve) => {
    const client = url.startsWith('https') ? https : http;
    const req = client.get(url, (res) => {
      resolve({ success: res.statusCode === 200, status: res.statusCode });
    });

    req.on('error', () => {
      resolve({ success: false, status: 'error' });
    });

    req.setTimeout(10000, () => {
      req.destroy();
      resolve({ success: false, status: 'timeout' });
    });
  });
};

const deployToPlatform = async (platformKey, platform) => {
  log.platform(`Deploying to ${platform.name}...`);

  // Check if platform CLI is installed
  const cliName =
    platformKey === 'vercel'
      ? 'vercel'
      : platformKey === 'netlify'
        ? 'netlify'
        : platformKey === 'railway'
          ? 'railway'
          : platformKey === 'heroku'
            ? 'heroku'
            : platformKey === 'render'
              ? 'render'
              : platformKey === 'digitalocean'
                ? 'doctl'
                : platformKey === 'aws'
                  ? 'amplify'
                  : platformKey === 'firebase'
                    ? 'firebase'
                    : platformKey === 'cloudflare'
                      ? 'wrangler'
                      : null;

  if (cliName && !checkDependency(cliName)) {
    log.warning(`${platform.name} CLI not found. Skipping...`);
    return { success: false, reason: 'CLI not installed' };
  }

  // Create configuration files
  createConfigFile(platformKey, platform);
  createEnvFile(platform);

  // Build the project
  log.info('Building project...');
  const buildResult = execCommand('npm run build');
  if (!buildResult.success) {
    log.error(`Build failed: ${buildResult.error}`);
    return { success: false, reason: 'Build failed' };
  }

  // Deploy to platform
  log.info(`Deploying to ${platform.name}...`);
  const deployResult = execCommand(platform.command);

  if (deployResult.success) {
    log.success(`Successfully deployed to ${platform.name}!`);
    return { success: true, platform: platform.name };
  } else {
    log.error(`Failed to deploy to ${platform.name}: ${deployResult.error}`);
    return { success: false, reason: deployResult.error };
  }
};

const main = async () => {
  log.title('🚀 Deploy Everywhere - SuggestlyG4Plus');
  log.info(`Version: ${config.version}`);
  log.info(`Project: ${config.projectName}`);
  log.info('Starting comprehensive deployment...\n');

  // Check prerequisites
  log.info('Checking prerequisites...');
  const requiredDeps = ['node', 'npm', 'git'];
  for (const dep of requiredDeps) {
    if (checkDependency(dep)) {
      log.success(`${dep} is installed`);
    } else {
      log.error(`${dep} is not installed`);
      process.exit(1);
    }
  }

  // Check if we're in the right directory
  if (!fs.existsSync('package.json')) {
    log.error('package.json not found. Please run this script from the project root.');
    process.exit(1);
  }

  // Install dependencies
  log.info('Installing dependencies...');
  const installResult = execCommand('npm install');
  if (!installResult.success) {
    log.error('Failed to install dependencies');
    process.exit(1);
  }

  // Deploy to all platforms
  const results = [];
  const platforms = Object.entries(config.platforms);

  for (const [key, platform] of platforms) {
    log.info(`\n--- Deploying to ${platform.name} ---`);
    const result = await deployToPlatform(key, platform);
    results.push({ platform: platform.name, ...result });

    // Add delay between deployments
    if (key !== platforms[platforms.length - 1][0]) {
      log.info('Waiting 5 seconds before next deployment...');
      await new Promise((resolve) => setTimeout(resolve, 5000));
    }
  }

  // Summary
  log.title('\n📊 Deployment Summary');
  const successful = results.filter((r) => r.success);
  const failed = results.filter((r) => !r.success);

  log.success(`✅ Successfully deployed to ${successful.length} platforms:`);
  successful.forEach((result) => {
    log.success(`   - ${result.platform}`);
  });

  if (failed.length > 0) {
    log.warning(`⚠️  Failed to deploy to ${failed.length} platforms:`);
    failed.forEach((result) => {
      log.warning(`   - ${result.platform}: ${result.reason}`);
    });
  }

  // Health check URLs (these would be the actual URLs after deployment)
  const healthCheckUrls = {
    Vercel: 'https://suggestlyg4plus.vercel.app',
    Netlify: 'https://suggestlyg4plus.netlify.app',
    Railway: 'https://suggestlyg4plus.railway.app',
    Heroku: 'https://suggestlyg4plus.herokuapp.com',
    Render: 'https://suggestlyg4plus.onrender.com',
    DigitalOcean: 'https://suggestlyg4plus.ondigitalocean.app',
    'AWS Amplify': 'https://main.d1234567890.amplifyapp.com',
    Firebase: 'https://suggestlyg4plus.web.app',
    Cloudflare: 'https://suggestlyg4plus.pages.dev',
  };

  log.title('\n🔍 Health Check Results');
  for (const [platform, url] of Object.entries(healthCheckUrls)) {
    if (successful.some((r) => r.platform === platform)) {
      log.info(`Checking ${platform}...`);
      const health = await checkHealth(url);
      if (health.success) {
        log.success(`${platform}: ✅ Online (${url})`);
      } else {
        log.warning(`${platform}: ⚠️  Offline (${url}) - Status: ${health.status}`);
      }
    }
  }

  log.title('\n🎉 Deployment Complete!');
  log.info(`Successfully deployed to ${successful.length}/${platforms.length} platforms`);
  log.info('Your SuggestlyG4Plus application is now live across multiple platforms!');

  // Generate deployment report
  const report = {
    timestamp: new Date().toISOString(),
    version: config.version,
    project: config.projectName,
    results: results,
    summary: {
      total: platforms.length,
      successful: successful.length,
      failed: failed.length,
    },
  };

  fs.writeFileSync('deployment-report.json', JSON.stringify(report, null, 2));
  log.success('Deployment report saved to deployment-report.json');

  log.title('\n📋 Next Steps:');
  log.info('1. Set up custom domains for your deployments');
  log.info('2. Configure environment variables for each platform');
  log.info('3. Set up monitoring and analytics');
  log.info('4. Configure CI/CD pipelines for automatic deployments');
  log.info('5. Set up SSL certificates and security headers');
  log.info('6. Configure CDN and caching strategies');
  log.info('7. Set up backup and disaster recovery');
  log.info('8. Monitor performance and optimize');
};

// Run the deployment
if (require.main === module) {
  main().catch((error) => {
    log.error(`Deployment failed: ${error.message}`);
    process.exit(1);
  });
}

module.exports = { deployToPlatform, checkHealth, config };
