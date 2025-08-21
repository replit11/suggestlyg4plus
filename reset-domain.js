#!/usr/bin/env node

/**
 * DOMAIN RESET SCRIPT - SUGGESTLY ELITE
 *
 * This script completely resets all domain configurations and removes
 * all references to suggestlyg4plus.io from the project.
 *
 * Usage: node reset-domain.js
 */

import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

console.log('🔄 SUGGESTLY ELITE - Domain Reset Script');
console.log('==========================================\n');

// Configuration
const OLD_DOMAIN = 'suggestlyg4plus.io';
const NEW_DOMAIN = 'localhost:3000'; // Default development domain
const BACKUP_DIR = './backup/domain-reset-' + new Date().toISOString().replace(/[:.]/g, '-');

// Files to update
const FILES_TO_UPDATE = [
  'env.example',
  'src/config/runtime.js',
  'api-keys-config.json',
  'advanced-config.json',
  'app.json',
  'package.json',
  'vercel.json',
  'netlify.toml',
  'firebase.json',
  'railway.json',
  'render.yaml',
  'app.yaml',
];

// Files to remove domain references from
const FILES_TO_CLEAN = [
  'README.md',
  'DEPLOYMENT_GUIDE.md',
  'DOMAIN_SETUP.md',
  'LIVE_DEPLOYMENT_GUIDE.md',
  'DEMO_SITES.md',
  'API_KEY_GUIDE.md',
  'COMPLETE_INSTRUCTIONS_MANUAL.md',
  'COMPREHENSIVE_DEPLOYMENT_READY_COMPLETE.md',
  'DEPLOYMENT_SUCCESS.md',
  'DNS_GUIDE.md',
  'vercel-dashboard-guide.md',
  'vercel-support-request.md',
  'IMMEDIATE_ACTION_PLAN.md',
];

// Domain-related files to remove
const FILES_TO_REMOVE = [
  'add-domain-programmatically.js',
  'add-domain-simple.js',
  'domain-setup-complete.cjs',
  'domain-setup-report.json',
  'domain-setup-summary.md',
  'domain-resolution-guide.md',
  'verify-domain-status.js',
  'vercel-domain-verification.txt',
  'QUICK_DOMAIN_SETUP.py',
];

function createBackup() {
  console.log('📦 Creating backup...');

  if (!fs.existsSync(BACKUP_DIR)) {
    fs.mkdirSync(BACKUP_DIR, { recursive: true });
  }

  // Backup important files
  const filesToBackup = [...FILES_TO_UPDATE, ...FILES_TO_CLEAN].filter((file) =>
    fs.existsSync(file),
  );

  filesToBackup.forEach((file) => {
    try {
      const content = fs.readFileSync(file, 'utf8');
      fs.writeFileSync(path.join(BACKUP_DIR, file), content);
      console.log(`   ✅ Backed up: ${file}`);
    } catch (error) {
      console.log(`   ⚠️  Could not backup: ${file}`);
    }
  });

  console.log(`   📁 Backup created at: ${BACKUP_DIR}\n`);
}

function removeDomainFiles() {
  console.log('🗑️  Removing domain-related files...');

  FILES_TO_REMOVE.forEach((file) => {
    if (fs.existsSync(file)) {
      try {
        fs.unlinkSync(file);
        console.log(`   ✅ Removed: ${file}`);
      } catch (error) {
        console.log(`   ⚠️  Could not remove: ${file}`);
      }
    }
  });

  console.log('');
}

function updateFileContent(filePath, oldDomain, newDomain) {
  if (!fs.existsSync(filePath)) {
    return false;
  }

  try {
    let content = fs.readFileSync(filePath, 'utf8');
    const originalContent = content;

    // Replace domain references
    content = content.replace(new RegExp(oldDomain, 'g'), newDomain);
    content = content.replace(new RegExp(`www.${oldDomain}`, 'g'), newDomain);
    content = content.replace(new RegExp(`api.${oldDomain}`, 'g'), `${newDomain}/api`);
    content = content.replace(new RegExp(`cdn.${oldDomain}`, 'g'), newDomain);

    // Update email addresses
    content = content.replace(new RegExp(`@${oldDomain}`, 'g'), '@example.com');

    if (content !== originalContent) {
      fs.writeFileSync(filePath, content);
      return true;
    }

    return false;
  } catch (error) {
    console.log(`   ⚠️  Error updating ${filePath}: ${error.message}`);
    return false;
  }
}

function updateConfigurationFiles() {
  console.log('⚙️  Updating configuration files...');

  FILES_TO_UPDATE.forEach((file) => {
    if (updateFileContent(file, OLD_DOMAIN, NEW_DOMAIN)) {
      console.log(`   ✅ Updated: ${file}`);
    } else {
      console.log(`   ⏭️  No changes needed: ${file}`);
    }
  });

  console.log('');
}

function cleanDocumentationFiles() {
  console.log('📝 Cleaning documentation files...');

  FILES_TO_CLEAN.forEach((file) => {
    if (updateFileContent(file, OLD_DOMAIN, NEW_DOMAIN)) {
      console.log(`   ✅ Cleaned: ${file}`);
    } else {
      console.log(`   ⏭️  No changes needed: ${file}`);
    }
  });

  console.log('');
}

function updateEnvironmentFile() {
  console.log('🌍 Creating new environment file...');

  const newEnvContent = `# SuggestlyG4Plus Environment Configuration
# Domain: ${NEW_DOMAIN}

# Vite Configuration
VITE_APP_TITLE=SuggestlyG4Plus Elite Business Platform
VITE_APP_VERSION=3.0.0
VITE_APP_DOMAIN=${NEW_DOMAIN}

# API Keys (Replace with actual keys)
VITE_OPENAI_API_KEY=sk-your-openai-api-key-here
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_your-stripe-key-here
VITE_FIREBASE_API_KEY=your-firebase-api-key-here
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=your-firebase-app-id-here

# GitHub Configuration
VITE_GITHUB_TOKEN=your-github-token-here

# Vercel Configuration
VITE_VERCEL_TOKEN=your-vercel-token-here
VITE_VERCEL_ORG_ID=your-vercel-org-id-here
VITE_VERCEL_PROJECT_ID=your-vercel-project-id-here

# Development Configuration
VITE_DEV_MODE=true
VITE_API_BASE_URL=http://${NEW_DOMAIN}/api
VITE_CDN_URL=http://${NEW_DOMAIN}

# Analytics and Monitoring
VITE_GOOGLE_ANALYTICS_ID=GA-XXXXXXXXX-X
VITE_SENTRY_DSN=your-sentry-dsn-here

# Feature Flags
VITE_ENABLE_AI_FEATURES=true
VITE_ENABLE_ANALYTICS=true
VITE_ENABLE_PAYMENTS=true
VITE_ENABLE_NOTIFICATIONS=true
`;

  fs.writeFileSync('.env.example', newEnvContent);
  console.log('   ✅ Created: .env.example');
  console.log('');
}

function createResetReport() {
  console.log('📊 Creating reset report...');

  const report = {
    timestamp: new Date().toISOString(),
    oldDomain: OLD_DOMAIN,
    newDomain: NEW_DOMAIN,
    backupLocation: BACKUP_DIR,
    filesUpdated: FILES_TO_UPDATE.filter((file) => fs.existsSync(file)),
    filesCleaned: FILES_TO_CLEAN.filter((file) => fs.existsSync(file)),
    filesRemoved: FILES_TO_REMOVE.filter((file) => !fs.existsSync(file)),
    nextSteps: [
      '1. Review the backup folder for any important configurations',
      '2. Update your .env file with the new domain settings',
      '3. Test the application locally',
      '4. Update any deployment configurations',
      '5. Update any external service configurations',
    ],
  };

  fs.writeFileSync('domain-reset-report.json', JSON.stringify(report, null, 2));
  console.log('   ✅ Created: domain-reset-report.json');
  console.log('');
}

function displayNextSteps() {
  console.log('🎯 Next Steps:');
  console.log('==============');
  console.log('');
  console.log('1. 📁 Review backup folder:');
  console.log(`   ${BACKUP_DIR}`);
  console.log('');
  console.log('2. 🌍 Update environment variables:');
  console.log('   cp .env.example .env');
  console.log('   # Edit .env with your actual values');
  console.log('');
  console.log('3. 🚀 Test the application:');
  console.log('   npm install');
  console.log('   npm run dev');
  console.log('');
  console.log('4. 🔧 Update deployment settings:');
  console.log('   - Vercel: Update domain in dashboard');
  console.log('   - Netlify: Update domain in dashboard');
  console.log('   - Other platforms: Update as needed');
  console.log('');
  console.log('5. 📧 Update external services:');
  console.log('   - Email services');
  console.log('   - Analytics platforms');
  console.log('   - Payment processors');
  console.log('');
  console.log('6. 🔍 Verify everything works:');
  console.log('   - Test all features locally');
  console.log('   - Check all API endpoints');
  console.log('   - Verify external integrations');
  console.log('');
}

function main() {
  try {
    // Create backup first
    createBackup();

    // Remove domain-related files
    removeDomainFiles();

    // Update configuration files
    updateConfigurationFiles();

    // Clean documentation files
    cleanDocumentationFiles();

    // Update environment file
    updateEnvironmentFile();

    // Create reset report
    createResetReport();

    // Display next steps
    displayNextSteps();

    console.log('✅ Domain reset completed successfully!');
    console.log('');
    console.log('📋 Summary:');
    console.log(`   - Old domain: ${OLD_DOMAIN}`);
    console.log(`   - New domain: ${NEW_DOMAIN}`);
    console.log(`   - Backup location: ${BACKUP_DIR}`);
    console.log(`   - Report: domain-reset-report.json`);
    console.log('');
    console.log('🔄 Your project is now ready for a fresh domain configuration!');
  } catch (error) {
    console.error('❌ Error during domain reset:', error.message);
    console.log('');
    console.log('💡 If something went wrong, check the backup folder for original files.');
    process.exit(1);
  }
}

// Run the script
main();
