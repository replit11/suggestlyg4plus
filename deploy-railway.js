#!/usr/bin/env node
import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';

console.log('🚂 RAILWAY DEPLOYMENT SCRIPT');
console.log('============================');

// Check if we're in the right directory
if (!fs.existsSync('package.json')) {
  console.error('❌ No package.json found. Please run this from the project root.');
  process.exit(1);
}

// Check if Railway CLI is installed
try {
  execSync('railway --version', { stdio: 'ignore' });
  console.log('✅ Railway CLI is installed');
} catch (error) {
  console.log('📦 Installing Railway CLI...');
  try {
    execSync('npm install -g @railway/cli', { stdio: 'inherit' });
    console.log('✅ Railway CLI installed successfully');
  } catch (installError) {
    console.error('❌ Failed to install Railway CLI');
    process.exit(1);
  }
}

// Check if user is logged in to Railway
try {
  execSync('railway whoami', { stdio: 'ignore' });
  console.log('✅ Logged in to Railway');
} catch (error) {
  console.log('🔐 Please log in to Railway...');
  try {
    execSync('railway login', { stdio: 'inherit' });
    console.log('✅ Login successful');
  } catch (loginError) {
    console.error('❌ Login failed');
    process.exit(1);
  }
}

// Check if project is linked
try {
  const status = execSync('railway status', { encoding: 'utf8' });
  if (status.includes('Project: railway link') || status.includes('Service: None')) {
    console.log('🔗 Project not linked. Initializing...');
    try {
      execSync('railway init', { stdio: 'inherit' });
      console.log('✅ Project initialized');
    } catch (initError) {
      console.error('❌ Failed to initialize project');
      console.log('💡 You may need to create a project manually at https://railway.app');
      process.exit(1);
    }
  } else {
    console.log('✅ Project is linked');
  }
} catch (error) {
  console.log('🔗 Linking project...');
  try {
    execSync('railway init', { stdio: 'inherit' });
    console.log('✅ Project linked');
  } catch (initError) {
    console.error('❌ Failed to link project');
    process.exit(1);
  }
}

// Install dependencies if needed
if (!fs.existsSync('node_modules')) {
  console.log('📦 Installing dependencies...');
  try {
    execSync('npm install', { stdio: 'inherit' });
    console.log('✅ Dependencies installed');
  } catch (installError) {
    console.error('❌ Failed to install dependencies');
    process.exit(1);
  }
}

// Build the project
console.log('🔨 Building project...');
try {
  execSync('npm run build', { stdio: 'inherit' });
  console.log('✅ Build successful');
} catch (buildError) {
  console.error('❌ Build failed');
  process.exit(1);
}

// Deploy to Railway
console.log('🚀 Deploying to Railway...');
try {
  execSync('railway up', { stdio: 'inherit' });
  console.log('✅ Deployment successful');

  // Get the deployment URL
  try {
    const url = execSync('railway domain', { encoding: 'utf8' }).trim();
    console.log(`🌐 Your app is live at: ${url}`);
  } catch (urlError) {
    console.log('💡 Check Railway dashboard for your deployment URL');
  }
} catch (deployError) {
  console.error('❌ Deployment failed');
  console.log('💡 Check Railway dashboard for more details');
  process.exit(1);
}

console.log('🎉 Railway deployment completed successfully!');
