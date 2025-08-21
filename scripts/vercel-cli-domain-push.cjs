const { execSync } = require('child_process');
const fs = require('fs');

console.log('🚀 SUGGESTLYG4PLUS - VERCEL CLI DOMAIN PUSH');
console.log('============================================\n');

const DOMAIN = 'suggestlyg4plus.io';
const PROJECT_NAME = 'suggestlyg4plus';

// Helper function to execute commands
function executeCommand(command, description) {
  try {
    console.log(`📋 ${description}...`);
<<<<<<< Updated upstream
    const result = execSync(command, {
      encoding: 'utf8',
      stdio: 'pipe',
=======
    const result = execSync(command, { 
      encoding: 'utf8',
      stdio: 'pipe'
>>>>>>> Stashed changes
    });
    console.log(`✅ ${description} completed successfully`);
    return result;
  } catch (error) {
    console.log(`⚠️ ${description} failed: ${error.message}`);
    return null;
  }
}

// Main function
async function pushDomainToVercel() {
  console.log('📋 Configuration:');
  console.log(`- Domain: ${DOMAIN}`);
  console.log(`- Project: ${PROJECT_NAME}`);
  console.log('');

  try {
    // Step 1: Check current project status
    console.log('🔍 Checking current project status...');
    const projectStatus = executeCommand('vercel project ls', 'Getting project list');
    console.log('');

    // Step 2: Check current domains
    console.log('🔍 Checking current domains...');
    const domainsStatus = executeCommand('vercel domains ls', 'Getting domain list');
    console.log('');

    // Step 3: Add root domain
    console.log('🌐 Adding root domain...');
    const rootDomainResult = executeCommand(
      `vercel domains add ${DOMAIN} ${PROJECT_NAME}`,
<<<<<<< Updated upstream
      `Adding domain ${DOMAIN}`,
=======
      `Adding domain ${DOMAIN}`
>>>>>>> Stashed changes
    );
    console.log('');

    // Step 4: Add www subdomain
    console.log('🌐 Adding www subdomain...');
    const wwwDomainResult = executeCommand(
      `vercel domains add www.${DOMAIN} ${PROJECT_NAME}`,
<<<<<<< Updated upstream
      `Adding domain www.${DOMAIN}`,
=======
      `Adding domain www.${DOMAIN}`
>>>>>>> Stashed changes
    );
    console.log('');

    // Step 5: Verify domains
    console.log('🔍 Verifying domain configuration...');
    const verifyResult = executeCommand('vercel domains ls', 'Verifying domains');
    console.log('');

    // Step 6: Get deployment URLs
    console.log('📊 Getting deployment information...');
    const deploymentInfo = executeCommand('vercel project ls', 'Getting deployment info');
    console.log('');

    // Step 7: Final status
    console.log('🎯 Final Status:');
    console.log('================');
    console.log(`✅ Domain: ${DOMAIN}`);
    console.log(`✅ Project: ${PROJECT_NAME}`);
    console.log('');
    console.log('🌐 Expected URLs:');
    console.log(`- Main: https://${DOMAIN}`);
    console.log(`- WWW: https://www.${DOMAIN}`);
    console.log(`- Vercel: https://${PROJECT_NAME}.vercel.app`);
    console.log('');
    console.log('📊 Next Steps:');
    console.log('1. Configure DNS records at your domain registrar');
    console.log('2. Wait for DNS propagation (24-48 hours)');
    console.log('3. SSL certificate will be automatically provisioned');
    console.log('4. Monitor domain status in Vercel dashboard');
    console.log('');
    console.log('🔧 DNS Records Required:');
    console.log('A Record:');
    console.log('  Type: A');
    console.log('  Name: @');
    console.log('  Value: 76.76.21.21');
    console.log('  TTL: 3600');
    console.log('');
    console.log('CNAME Record:');
    console.log('  Type: CNAME');
    console.log('  Name: www');
    console.log('  Value: cname.vercel-dns.com');
    console.log('  TTL: 3600');
<<<<<<< Updated upstream
=======

>>>>>>> Stashed changes
  } catch (error) {
    console.error('❌ Domain push failed:', error.message);
    console.log('');
    console.log('📋 Troubleshooting:');
    console.log('1. Verify you are logged into Vercel CLI');
    console.log('2. Check if you have permission to add domains');
    console.log('3. Ensure the domain is not already in use');
    console.log('4. Try adding domain manually in Vercel dashboard');
    console.log('5. Check Vercel dashboard for domain status');
  }
}

// Run the domain push
pushDomainToVercel();
