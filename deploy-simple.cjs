#!/usr/bin/env node

/**
 * @fileoverview Simplified Deployment Script
 * @author Tyron Mitchell
 * @version 1.0.0
 * @created 2025-01-27
 * @description Build and prepare SuggestlyG4Plus for deployment
 * @copyright © 2025 SuggestlyG4Plus. All rights reserved.
 * @license MIT
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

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
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

function logStep(step, message) {
  log(`\n${colors.bright}${step}${colors.reset}`, 'cyan');
  log(message, 'yellow');
}

function logSuccess(message) {
  log(`✅ ${message}`, 'green');
}

function logError(message) {
  log(`❌ ${message}`, 'red');
}

function logWarning(message) {
  log(`⚠️  ${message}`, 'yellow');
}

// Check prerequisites
function checkPrerequisites() {
  logStep('STEP 1', 'Checking prerequisites...');

  const checks = [
    { name: 'Node.js', command: 'node --version' },
    { name: 'npm', command: 'npm --version' },
    { name: 'Git', command: 'git --version' },
  ];

  for (const check of checks) {
    try {
      const version = execSync(check.command, { encoding: 'utf8' }).trim();
      logSuccess(`${check.name}: ${version}`);
    } catch (error) {
      logError(`${check.name} is not installed or not in PATH`);
      process.exit(1);
    }
  }
}

// Install dependencies
function installDependencies() {
  logStep('STEP 2', 'Installing dependencies...');

  try {
    log('Installing npm dependencies...');
    execSync('npm install', { stdio: 'inherit' });
    logSuccess('Dependencies installed successfully');
  } catch (error) {
    logError('Failed to install dependencies');
    process.exit(1);
  }
}

// Build the project
function buildProject() {
  logStep('STEP 3', 'Building the project...');

  try {
    log('Running build process...');
    execSync('npm run build', { stdio: 'inherit' });
    logSuccess('Project built successfully');
  } catch (error) {
    logError('Build failed');
    process.exit(1);
  }
}

// Create deployment configuration
function createDeploymentConfig() {
  logStep('STEP 4', 'Creating deployment configuration...');

  try {
    // Create vercel.json for deployment
    const vercelConfig = {
      version: 2,
      name: 'suggestlyg4plus',
      builds: [
        {
          src: 'package.json',
          use: '@vercel/static-build',
          config: {
            distDir: 'build',
          },
        },
      ],
      routes: [
        {
          src: '/static/(.*)',
          dest: '/static/$1',
        },
        {
          src: '/(.*)',
          dest: '/index.html',
        },
      ],
    };

    fs.writeFileSync('vercel.json', JSON.stringify(vercelConfig, null, 2));
    logSuccess('Vercel configuration created');

    // Create advanced configuration
    const advancedConfig = {
      voiceService: {
        enabled: true,
        personalities: ['sales', 'technical', 'friendly', 'executive'],
        neuralVoices: true,
      },
      aiLearning: {
        enabled: true,
        continuousLearning: true,
        adaptiveResponses: true,
      },
      salesEnquiry: {
        enabled: true,
        leadScoring: true,
        automatedResponses: true,
      },
      domain: {
        name: 'www.suggestlyg4plus.io',
        ssl: true,
        cdn: true,
      },
    };

    fs.writeFileSync('advanced-config.json', JSON.stringify(advancedConfig, null, 2));
    logSuccess('Advanced features configuration created');
  } catch (error) {
    logError('Failed to create deployment configuration');
    process.exit(1);
  }
}

// Generate deployment report
function generateReport() {
  logStep('STEP 5', 'Generating deployment report...');

  const report = {
    timestamp: new Date().toISOString(),
    project: 'suggestlyg4plus',
    domain: 'www.suggestlyg4plus.io',
    build: {
      status: 'success',
      framework: 'create-react-app',
      outputDirectory: 'build',
    },
    features: {
      advancedVoice: true,
      aiLearning: true,
      salesEnquiryBot: true,
      domainConfiguration: true,
    },
    services: [
      'Advanced Voice Service',
      'AI Learning Service',
      'Sales Enquiry Service',
      'Domain Configuration Service',
    ],
    deploymentOptions: [
      'Vercel (recommended)',
      'Netlify',
      'Firebase Hosting',
      'AWS Amplify',
      'DigitalOcean App Platform',
    ],
    nextSteps: [
      'Set up Vercel account and get API credentials',
      'Configure environment variables',
      'Deploy using: vercel --prod',
      'Add domain: vercel domains add www.suggestlyg4plus.io',
      'Test voice functionality',
      'Verify AI learning capabilities',
      'Test sales enquiry bot',
    ],
  };

  try {
    fs.writeFileSync('deployment-report.json', JSON.stringify(report, null, 2));
    logSuccess('Deployment report generated');

    log('\n📋 DEPLOYMENT SUMMARY:', 'bright');
    log(`Project: ${report.project}`, 'green');
    log(`Domain: ${report.domain}`, 'green');
    log(`Build Status: ${report.build.status}`, 'green');
    log(`Framework: ${report.build.framework}`, 'green');

    log('\n🚀 ADVANCED FEATURES ENABLED:', 'bright');
    report.services.forEach((service) => {
      log(`• ${service}`, 'cyan');
    });

    log('\n🌐 DEPLOYMENT OPTIONS:', 'bright');
    report.deploymentOptions.forEach((option) => {
      log(`• ${option}`, 'blue');
    });

    log('\n📝 NEXT STEPS:', 'bright');
    report.nextSteps.forEach((step) => {
      log(`• ${step}`, 'yellow');
    });
  } catch (error) {
    logError('Failed to generate deployment report');
  }
}

// Main deployment function
async function main() {
  log('🚀 SUGGESTLYG4PLUS SIMPLIFIED DEPLOYMENT', 'bright');
  log('Ultra-Premium AI-Powered Website Build & Prepare', 'cyan');
  log('==================================================\n', 'bright');

  try {
    checkPrerequisites();
    installDependencies();
    buildProject();
    createDeploymentConfig();
    generateReport();

    log('\n🎉 BUILD COMPLETED SUCCESSFULLY!', 'bright');
    log('Your SuggestlyG4Plus application is ready for deployment!', 'green');
    log('\nTo deploy to Vercel:', 'yellow');
    log('1. Install Vercel CLI: npm i -g vercel', 'blue');
    log('2. Login to Vercel: vercel login', 'blue');
    log('3. Deploy: vercel --prod', 'blue');
    log('4. Add domain: vercel domains add www.suggestlyg4plus.io', 'blue');
  } catch (error) {
    logError('Build failed');
    logError(error.message);
    process.exit(1);
  }
}

// Run deployment
if (require.main === module) {
  main().catch((error) => {
    logError('Unexpected error during build');
    logError(error.message);
    process.exit(1);
  });
}

module.exports = {
  buildProject,
  createDeploymentConfig,
  generateReport,
};
