#!/usr/bin/env node

/**
 * SuggestlyG4Plus - API Key Validation Script
 * Tests connectivity to various services using your API keys
 */

import { config } from 'dotenv';
import fetch from 'node-fetch';

// Load environment variables
config({ path: '.env.local' });

console.log('🔍 SuggestlyG4Plus - API Key Validation');
console.log('=====================================\n');

const tests = [
  {
    name: 'OpenAI API',
    key: process.env.VITE_OPENAI_API_KEY,
    test: async (key) => {
      if (!key || key.includes('your-openai-api-key-here')) {
        return { status: 'not-configured', message: 'OpenAI API key not configured' };
      }

      try {
        const response = await fetch('https://api.openai.com/v1/models', {
          headers: {
            Authorization: `Bearer ${key}`,
            'Content-Type': 'application/json',
          },
        });

        if (response.ok) {
          const data = await response.json();
          return {
            status: 'success',
            message: `Connected! Available models: ${data.data.length}`,
          };
        } else {
          return {
            status: 'error',
            message: `Error: ${response.status} ${response.statusText}`,
          };
        }
      } catch (error) {
        return {
          status: 'error',
          message: `Connection failed: ${error.message}`,
        };
      }
    },
  },
  {
    name: 'Stripe API',
    key: process.env.VITE_STRIPE_PUBLISHABLE_KEY,
    test: async (key) => {
      if (!key || key.includes('your-stripe-key-here')) {
        return { status: 'not-configured', message: 'Stripe API key not configured' };
      }

      try {
        const response = await fetch('https://api.stripe.com/v1/account', {
          headers: {
            Authorization: `Bearer ${key}`,
            'Content-Type': 'application/x-www-form-urlencoded',
          },
        });

        if (response.ok) {
          return {
            status: 'success',
            message: 'Stripe connection successful',
          };
        } else {
          return {
            status: 'error',
            message: `Error: ${response.status} ${response.statusText}`,
          };
        }
      } catch (error) {
        return {
          status: 'error',
          message: `Connection failed: ${error.message}`,
        };
      }
    },
  },
  {
    name: 'Firebase Config',
    key: process.env.VITE_FIREBASE_API_KEY,
    test: async (key) => {
      if (!key || key.includes('your-firebase-api-key-here')) {
        return { status: 'not-configured', message: 'Firebase configuration not set up' };
      }

      return {
        status: 'success',
        message: 'Firebase configuration detected (manual verification required)',
      };
    },
  },
  {
    name: 'GitHub Token',
    key: process.env.VITE_GITHUB_TOKEN,
    test: async (key) => {
      if (!key || key.includes('your-github-token-here')) {
        return { status: 'not-configured', message: 'GitHub token not configured' };
      }

      try {
        const response = await fetch('https://api.github.com/user', {
          headers: {
            Authorization: `token ${key}`,
            'User-Agent': 'SuggestlyG4Plus',
          },
        });

        if (response.ok) {
          const data = await response.json();
          return {
            status: 'success',
            message: `Connected as: ${data.login}`,
          };
        } else {
          return {
            status: 'error',
            message: `Error: ${response.status} ${response.statusText}`,
          };
        }
      } catch (error) {
        return {
          status: 'error',
          message: `Connection failed: ${error.message}`,
        };
      }
    },
  },
];

async function runTests() {
  console.log('Testing API key connectivity...\n');

  for (const test of tests) {
    console.log(`🔍 Testing ${test.name}...`);

    try {
      const result = await test.test(test.key);

      switch (result.status) {
        case 'success':
          console.log(`✅ ${test.name}: ${result.message}`);
          break;
        case 'error':
          console.log(`❌ ${test.name}: ${result.message}`);
          break;
        case 'not-configured':
          console.log(`⚠️  ${test.name}: ${result.message}`);
          break;
      }
    } catch (error) {
      console.log(`❌ ${test.name}: Test failed - ${error.message}`);
    }

    console.log('');
  }

  console.log('📊 Summary:');
  console.log('- ✅ Success: API key working');
  console.log('- ❌ Error: API key invalid or service unavailable');
  console.log('- ⚠️  Not configured: API key not set up yet');
  console.log('\n💡 Next steps:');
  console.log('1. Get free API keys from the links in FREE-API-KEYS-GUIDE.md');
  console.log('2. Update your .env.local file with real keys');
  console.log('3. Run this validation script again');
  console.log('4. Start development: npm run dev');
}

runTests().catch(console.error);




