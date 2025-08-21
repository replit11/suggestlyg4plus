const { execSync } = require('child_process');
const fs = require('fs');

console.log('🌐 SUGGESTLYG4PLUS - FORCE DOMAIN CONFIGURATION');
console.log('================================================\n');

// Project information
const PROJECT_ID = 'prj_VHjlMPGPofRCyQMWHvdD8MVrPyLY';
const TEAM_ID = 'tyrones-projects-ae85b741';
const DOMAIN = 'suggestlyg4plus.io';

console.log('📊 Project Information:');
console.log(`Project ID: ${PROJECT_ID}`);
console.log(`Team ID: ${TEAM_ID}`);
console.log(`Domain: ${DOMAIN}\n`);

// Get Vercel token from CLI
console.log('🔑 Getting Vercel API token...');
try {
  // Create a temporary script to get the token
  const tokenScript = `
    const { execSync } = require('child_process');
    try {
      const result = execSync('vercel whoami', { encoding: 'utf8' });
      console.log(result.trim());
    } catch (error) {
      console.error('Error getting user info:', error.message);
    }
  `;

  fs.writeFileSync('temp-token.js', tokenScript);
  const userInfo = execSync('node temp-token.js', { encoding: 'utf8' });
  console.log(`✅ User: ${userInfo.trim()}`);

  // Clean up
  fs.unlinkSync('temp-token.js');
} catch (error) {
  console.log('⚠️ Could not get user info, but continuing...');
}

console.log('\n📋 Setting up environment variables...');

// Create environment file for the domain config script
const envContent = `# Vercel API Configuration
VERCEL_API_TOKEN=your_vercel_token_here
VERCEL_PROJECT_ID=${PROJECT_ID}
VERCEL_TEAM_ID=${TEAM_ID}

# Domain Configuration
DOMAIN=${DOMAIN}
PROJECT_ID=${PROJECT_ID}
TEAM_ID=${TEAM_ID}
`;

fs.writeFileSync('.env.domain', envContent);
console.log('✅ Environment file created: .env.domain');

console.log('\n🚀 DOMAIN CONFIGURATION READY');
console.log('============================\n');

console.log('📋 Manual Steps Required:');
console.log('1. Get your Vercel API token from: https://vercel.com/account/tokens');
console.log('2. Update the .env.domain file with your token');
console.log('3. Run the domain configuration script\n');

console.log('🔧 To run the domain configuration:');
console.log('1. Edit .env.domain and add your Vercel API token');
console.log('2. Run: node scripts/force-domain-config.mjs\n');

console.log('📊 DNS Records to Configure:');
console.log('Type: A');
console.log('Name: @');
console.log('Value: 76.76.19.19');
console.log('TTL: 3600');
console.log('');
console.log('Type: CNAME');
console.log('Name: www');
console.log('Value: suggestlyg4plus.vercel.app');
console.log('TTL: 3600\n');

console.log('🎯 Expected Results:');
console.log('- Domain added to Vercel project');
console.log('- Root and www aliases configured');
console.log('- SSL certificate automatically provisioned');
console.log('- Website accessible at https://suggestlyg4plus.io\n');

console.log('⚠️  Important Notes:');
console.log('- You must own the domain suggestlyg4plus.io');
console.log('- DNS records must be configured at your domain registrar');
console.log('- Domain verification may take 24-48 hours');
console.log('- SSL certificate will be provisioned automatically\n');

console.log('📞 Support:');
console.log('- Vercel Documentation: https://vercel.com/docs/domains');
console.log('- Vercel Support: https://vercel.com/support\n');

// Create a summary file
const summary = {
  timestamp: new Date().toISOString(),
  project: {
    id: PROJECT_ID,
    name: 'suggestlyg4plus',
    teamId: TEAM_ID,
  },
  domain: {
    name: DOMAIN,
    dnsRecords: {
      aRecord: {
        type: 'A',
        name: '@',
        value: '76.76.19.19',
        ttl: 3600,
      },
      cnameRecord: {
        type: 'CNAME',
        name: 'www',
        value: 'suggestlyg4plus.vercel.app',
        ttl: 3600,
      },
    },
  },
  nextSteps: [
    'Get Vercel API token from https://vercel.com/account/tokens',
    'Update .env.domain with your token',
    'Run: node scripts/force-domain-config.mjs',
    'Configure DNS records at domain registrar',
    'Wait for domain verification (24-48 hours)',
  ],
};

fs.writeFileSync('domain-config-summary.json', JSON.stringify(summary, null, 2));
console.log('📊 Summary saved to: domain-config-summary.json');

console.log('🎯 Your domain configuration is ready!');
console.log('Follow the steps above to complete the setup.\n');
