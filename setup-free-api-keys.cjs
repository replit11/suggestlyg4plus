#!/usr/bin/env node

/**
 * SuggestlyG4Plus - Free API Key Setup Script
 * This script helps you set up free API keys for development
 */

const fs = require('fs');
const path = require('path');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log('🚀 SuggestlyG4Plus - Free API Key Setup');
console.log('=====================================\n');

const envContent = `# SuggestlyG4Plus - FREE API Keys Configuration
# Domain: suggestlyg4plus.io

# Vite Configuration
VITE_APP_TITLE=SuggestlyG4Plus Elite Business Platform
VITE_APP_VERSION=3.0.0
VITE_APP_DOMAIN=suggestlyg4plus.io

# ========================================
# FREE API KEYS - GET THESE FROM LINKS BELOW
# ========================================

# 1. OPENAI API KEY (Free Tier - $5 credit)
# Get from: https://platform.openai.com/api-keys
# Free tier includes $5 credit monthly
VITE_OPENAI_API_KEY=sk-your-openai-api-key-here

# 2. STRIPE PUBLISHABLE KEY (Free Tier)
# Get from: https://dashboard.stripe.com/apikeys
# Free tier includes 10 test transactions/month
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_your-stripe-key-here

# 3. FIREBASE CONFIGURATION (Free Tier)
# Get from: https://console.firebase.google.com/project/_/settings/general
# Free tier includes 1GB storage, 10GB/month bandwidth
VITE_FIREBASE_API_KEY=your-firebase-api-key-here
VITE_FIREBASE_AUTH_DOMAIN=suggestlyg4plus.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=suggestlyg4plus
VITE_FIREBASE_STORAGE_BUCKET=suggestlyg4plus.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=your-firebase-app-id-here

# 4. GITHUB TOKEN (Free Tier)
# Get from: https://github.com/settings/tokens
# Free tier includes unlimited public repos
VITE_GITHUB_TOKEN=your-github-token-here

# 5. VERCEL TOKEN (Free Tier)
# Get from: https://vercel.com/account/tokens
# Free tier includes unlimited deployments
VITE_VERCEL_TOKEN=your-vercel-token-here

# 6. GOOGLE ANALYTICS (Free Tier)
# Get from: https://analytics.google.com/
# Free tier includes unlimited tracking
VITE_GOOGLE_ANALYTICS_ID=GA-XXXXXXXXX-X

# 7. ALTERNATIVE FREE AI SERVICES
# Anthropic Claude (Free Tier)
VITE_ANTHROPIC_API_KEY=your-anthropic-key-here

# Hugging Face (Free Tier)
VITE_HUGGINGFACE_API_KEY=your-huggingface-key-here

# Development Configuration
VITE_DEV_MODE=true
VITE_API_BASE_URL=https://api.suggestlyg4plus.io
VITE_CDN_URL=https://cdn.suggestlyg4plus.io

# Feature Flags
VITE_ENABLE_AI_FEATURES=true
VITE_ENABLE_ANALYTICS=true
VITE_ENABLE_PAYMENTS=true
VITE_ENABLE_NOTIFICATIONS=true

# ========================================
# FREE API KEY SETUP INSTRUCTIONS
# ========================================

# 1. OPENAI API KEY:
# - Go to: https://platform.openai.com/api-keys
# - Sign up for free account
# - Create new API key
# - Free tier: $5 credit monthly

# 2. STRIPE PUBLISHABLE KEY:
# - Go to: https://dashboard.stripe.com/apikeys
# - Sign up for free account
# - Use test keys for development
# - Free tier: 10 test transactions/month

# 3. FIREBASE CONFIGURATION:
# - Go to: https://console.firebase.google.com/
# - Create new project
# - Add web app
# - Copy configuration
# - Free tier: 1GB storage, 10GB/month bandwidth

# 4. GITHUB TOKEN:
# - Go to: https://github.com/settings/tokens
# - Generate new token
# - Select scopes: repo, workflow
# - Free tier: unlimited public repos

# 5. VERCEL TOKEN:
# - Go to: https://vercel.com/account/tokens
# - Create new token
# - Free tier: unlimited deployments

# 6. GOOGLE ANALYTICS:
# - Go to: https://analytics.google.com/
# - Create new property
# - Copy tracking ID
# - Free tier: unlimited tracking
`;

console.log('📋 Creating .env.local file with free API key configuration...\n');

// Write the environment file
fs.writeFileSync('.env.local', envContent);

console.log('✅ .env.local file created successfully!\n');

console.log('🔗 FREE API KEY SETUP LINKS:\n');
console.log('1. OpenAI API Key (Free $5 credit):');
console.log('   https://platform.openai.com/api-keys\n');

console.log('2. Stripe Publishable Key (Free test mode):');
console.log('   https://dashboard.stripe.com/apikeys\n');

console.log('3. Firebase Configuration (Free tier):');
console.log('   https://console.firebase.google.com/\n');

console.log('4. GitHub Token (Free):');
console.log('   https://github.com/settings/tokens\n');

console.log('5. Vercel Token (Free):');
console.log('   https://vercel.com/account/tokens\n');

console.log('6. Google Analytics (Free):');
console.log('   https://analytics.google.com/\n');

console.log('📝 NEXT STEPS:');
console.log('1. Visit each link above to get your free API keys');
console.log('2. Replace the placeholder values in .env.local with your actual keys');
console.log('3. Run: npm run dev to start the development server');
console.log('4. Your app will now work with free API services!\n');

console.log('⚠️  SECURITY NOTES:');
console.log('- Never commit .env.local to version control');
console.log('- Use test keys for development');
console.log('- Free tiers have usage limits\n');

console.log('🎉 Setup complete! Your SuggestlyG4Plus project is ready for free API integration!');

rl.close();

