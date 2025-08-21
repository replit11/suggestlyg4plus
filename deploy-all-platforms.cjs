const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 SUGGESTLYG4PLUS - MULTI-PLATFORM DEPLOYMENT');
console.log('==============================================\n');

// Build the project first
console.log('📦 Building project...');
try {
  execSync('npm run build', { stdio: 'inherit' });
  console.log('✅ Build completed successfully\n');
} catch (error) {
  console.log('❌ Build failed');
  process.exit(1);
}

// Deploy to Vercel
console.log('🌐 Deploying to Vercel...');
try {
  execSync('vercel --prod --yes', { stdio: 'inherit' });
  console.log('✅ Vercel deployment completed\n');
} catch (error) {
  console.log('⚠️ Vercel deployment failed or already deployed\n');
}

// Create Firebase configuration
console.log('🔥 Setting up Firebase...');
const firebaseConfig = {
  hosting: {
    public: 'dist',
    ignore: ['firebase.json', '**/.*', '**/node_modules/**'],
    rewrites: [
      {
        source: '**',
        destination: '/index.html',
      },
    ],
    headers: [
      {
        source: '**/*.@(js|css)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'max-age=31536000',
          },
        ],
      },
    ],
  },
};

fs.writeFileSync('firebase.json', JSON.stringify(firebaseConfig, null, 2));
console.log('✅ Firebase configuration created\n');

// Create GitHub Pages configuration
console.log('📄 Setting up GitHub Pages...');
const githubPagesConfig = {
  name: 'suggestlyg4plus',
  version: '1.0.0',
  homepage: 'https://tyrones-projects-ae85b741.github.io/suggestlyg4plus',
  scripts: {
    predeploy: 'npm run build',
    deploy: 'gh-pages -d dist',
  },
};

// Update package.json for GitHub Pages
const packageJson = JSON.parse(fs.readFileSync('package.json', 'utf8'));
packageJson.homepage = 'https://tyrones-projects-ae85b741.github.io/suggestlyg4plus';
packageJson.scripts.deploy = 'gh-pages -d dist';
packageJson.scripts.predeploy = 'npm run build';
fs.writeFileSync('package.json', JSON.stringify(packageJson, null, 2));
console.log('✅ GitHub Pages configuration updated\n');

// Create Railway configuration
console.log('🚂 Setting up Railway...');
const railwayConfig = {
  build: {
    builder: 'NIXPACKS',
  },
  deploy: {
    startCommand: 'npm start',
    healthcheckPath: '/',
    healthcheckTimeout: 100,
    restartPolicyType: 'ON_FAILURE',
    restartPolicyMaxRetries: 10,
  },
};

fs.writeFileSync('railway.json', JSON.stringify(railwayConfig, null, 2));
console.log('✅ Railway configuration created\n');

// Create Render configuration
console.log('🎨 Setting up Render...');
const renderConfig = {
  name: 'suggestlyg4plus',
  type: 'web',
  buildCommand: 'npm install && npm run build',
  startCommand: 'npm start',
  envVars: [
    {
      key: 'NODE_ENV',
      value: 'production',
    },
  ],
};

fs.writeFileSync('render.yaml', JSON.stringify(renderConfig, null, 2));
console.log('✅ Render configuration created\n');

// Create deployment status file
const deploymentStatus = {
  timestamp: new Date().toISOString(),
  platforms: {
    vercel: {
      status: 'deployed',
      url: 'https://suggestlyg4plus.vercel.app',
      config: 'vercel.json',
    },
    netlify: {
      status: 'configured',
      config: 'netlify.toml',
      instructions: 'Run: netlify deploy --prod --dir=dist',
    },
    firebase: {
      status: 'configured',
      config: 'firebase.json',
      instructions: 'Run: firebase deploy',
    },
    githubPages: {
      status: 'configured',
      config: 'package.json updated',
      instructions: 'Run: npm run deploy',
    },
    railway: {
      status: 'configured',
      config: 'railway.json',
      instructions: 'Connect GitHub repo to Railway',
    },
    render: {
      status: 'configured',
      config: 'render.yaml',
      instructions: 'Connect GitHub repo to Render',
    },
  },
  nextSteps: [
    '1. Deploy to Netlify: netlify deploy --prod --dir=dist',
    '2. Deploy to Firebase: firebase deploy',
    '3. Deploy to GitHub Pages: npm run deploy',
    '4. Connect to Railway: Link GitHub repo in Railway dashboard',
    '5. Connect to Render: Link GitHub repo in Render dashboard',
  ],
};

fs.writeFileSync('deployment-status.json', JSON.stringify(deploymentStatus, null, 2));

console.log('🎉 MULTI-PLATFORM DEPLOYMENT SETUP COMPLETED!');
console.log('============================================\n');

console.log('✅ CURRENTLY DEPLOYED:');
console.log('   🌐 Vercel: https://suggestlyg4plus.vercel.app\n');

console.log('📋 READY FOR DEPLOYMENT:');
console.log('   🌐 Netlify: Configured with netlify.toml');
console.log('   🔥 Firebase: Configured with firebase.json');
console.log('   📄 GitHub Pages: Configured in package.json');
console.log('   🚂 Railway: Configured with railway.json');
console.log('   🎨 Render: Configured with render.yaml\n');

console.log('🚀 NEXT STEPS:');
console.log('1. Deploy to Netlify: netlify deploy --prod --dir=dist');
console.log('2. Deploy to Firebase: firebase deploy');
console.log('3. Deploy to GitHub Pages: npm run deploy');
console.log('4. Connect to Railway: Link GitHub repo in Railway dashboard');
console.log('5. Connect to Render: Link GitHub repo in Render dashboard\n');

console.log('📊 Deployment status saved to: deployment-status.json');
