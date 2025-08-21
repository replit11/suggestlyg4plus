const { execSync } = require('child_process');
const fs = require('fs');

console.log('🚀 SUGGESTLYG4PLUS - WORKING DOMAIN PUSH');
console.log('=========================================\n');

const DOMAIN = 'suggestlyg4plus.io';
const PROJECT_NAME = 'suggestlyg4plus';

// Helper function to execute commands with proper error handling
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
    return { success: true, result };
  } catch (error) {
    console.log(`⚠️ ${description} failed: ${error.message}`);
    return { success: false, error: error.message };
  }
}

// Check Vercel authentication
function checkVercelAuth() {
  console.log('🔐 Checking Vercel authentication...');
  const authResult = executeCommand('vercel whoami', 'Checking Vercel authentication');
<<<<<<< Updated upstream

=======
  
>>>>>>> Stashed changes
  if (authResult.success) {
    console.log(`✅ Authenticated as: ${authResult.result.trim()}`);
    return true;
  } else {
    console.log('❌ Not authenticated with Vercel');
    console.log('Please run: vercel login');
    return false;
  }
}

// Get project information
function getProjectInfo() {
  console.log('📊 Getting project information...');
  const projectResult = executeCommand('vercel project ls --json', 'Getting project list');
<<<<<<< Updated upstream

  if (projectResult.success) {
    try {
      const projects = JSON.parse(projectResult.result);
      const suggestlyProject = projects.projects?.find((p) => p.name === PROJECT_NAME);

=======
  
  if (projectResult.success) {
    try {
      const projects = JSON.parse(projectResult.result);
      const suggestlyProject = projects.projects?.find(p => p.name === PROJECT_NAME);
      
>>>>>>> Stashed changes
      if (suggestlyProject) {
        console.log(`✅ Found project: ${suggestlyProject.name} (${suggestlyProject.id})`);
        return suggestlyProject;
      } else {
        console.log('❌ Project not found');
        return null;
      }
    } catch (error) {
      console.log('⚠️ Could not parse project information');
      return null;
    }
  }
  return null;
}

// Try to add domain with different approaches
function addDomainWithFallback() {
  console.log('🌐 Attempting to add domain...');
<<<<<<< Updated upstream

=======
  
>>>>>>> Stashed changes
  // Approach 1: Direct CLI command
  console.log('📋 Approach 1: Direct CLI command...');
  const directResult = executeCommand(
    `vercel domains add ${DOMAIN} ${PROJECT_NAME}`,
<<<<<<< Updated upstream
    `Adding domain ${DOMAIN} directly`,
  );

  if (directResult.success) {
    return true;
  }

=======
    `Adding domain ${DOMAIN} directly`
  );
  
  if (directResult.success) {
    return true;
  }
  
>>>>>>> Stashed changes
  // Approach 2: With scope
  console.log('📋 Approach 2: With team scope...');
  const scopeResult = executeCommand(
    `vercel domains add ${DOMAIN} ${PROJECT_NAME} --scope tyrones-projects-ae85b741`,
<<<<<<< Updated upstream
    `Adding domain ${DOMAIN} with team scope`,
  );

  if (scopeResult.success) {
    return true;
  }

=======
    `Adding domain ${DOMAIN} with team scope`
  );
  
  if (scopeResult.success) {
    return true;
  }
  
>>>>>>> Stashed changes
  // Approach 3: Force approach
  console.log('📋 Approach 3: Force approach...');
  const forceResult = executeCommand(
    `vercel domains add ${DOMAIN} ${PROJECT_NAME} --force`,
<<<<<<< Updated upstream
    `Adding domain ${DOMAIN} with force flag`,
  );

=======
    `Adding domain ${DOMAIN} with force flag`
  );
  
>>>>>>> Stashed changes
  return forceResult.success;
}

// Main function
async function pushDomainToVercel() {
  console.log('📋 Configuration:');
  console.log(`- Domain: ${DOMAIN}`);
  console.log(`- Project: ${PROJECT_NAME}`);
  console.log('');

  // Step 1: Check authentication
  if (!checkVercelAuth()) {
    console.log('❌ Authentication required. Please run: vercel login');
    return;
  }
  console.log('');

  // Step 2: Get project info
  const project = getProjectInfo();
  if (!project) {
    console.log('❌ Project not found or accessible');
    return;
  }
  console.log('');

  // Step 3: Check current domains
  console.log('🔍 Checking current domains...');
  const domainsResult = executeCommand('vercel domains ls', 'Getting current domains');
  console.log('');

  // Step 4: Try to add domain
  const domainAdded = addDomainWithFallback();
  console.log('');

  // Step 5: Add www subdomain if root domain was added
  if (domainAdded) {
    console.log('🌐 Adding www subdomain...');
    const wwwResult = executeCommand(
      `vercel domains add www.${DOMAIN} ${PROJECT_NAME}`,
<<<<<<< Updated upstream
      `Adding www subdomain`,
=======
      `Adding www subdomain`
>>>>>>> Stashed changes
    );
    console.log('');
  }

  // Step 6: Final status and instructions
  console.log('🎯 Final Status:');
  console.log('================');
  console.log(`✅ Domain: ${DOMAIN}`);
  console.log(`✅ Project: ${PROJECT_NAME}`);
  console.log(`✅ Domain Added: ${domainAdded ? 'Yes' : 'No'}`);
  console.log('');
<<<<<<< Updated upstream

=======
  
>>>>>>> Stashed changes
  if (domainAdded) {
    console.log('🌐 Expected URLs:');
    console.log(`- Main: https://${DOMAIN}`);
    console.log(`- WWW: https://www.${DOMAIN}`);
    console.log(`- Vercel: https://${PROJECT_NAME}.vercel.app`);
    console.log('');
    console.log('📊 Next Steps:');
    console.log('1. Configure DNS records at your domain registrar');
    console.log('2. Wait for DNS propagation (24-48 hours)');
    console.log('3. SSL certificate will be automatically provisioned');
  } else {
    console.log('⚠️ Domain could not be added automatically');
    console.log('');
    console.log('📋 Manual Steps Required:');
<<<<<<< Updated upstream
    console.log(
      '1. Go to Vercel Dashboard: https://vercel.com/tyrones-projects-ae85b741/suggestlyg4plus',
    );
=======
    console.log('1. Go to Vercel Dashboard: https://vercel.com/tyrones-projects-ae85b741/suggestlyg4plus');
>>>>>>> Stashed changes
    console.log('2. Click "Settings" → "Domains"');
    console.log('3. Add Domain: suggestlyg4plus.io');
    console.log('4. Add Domain: www.suggestlyg4plus.io');
  }
<<<<<<< Updated upstream

=======
  
>>>>>>> Stashed changes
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
}

// Run the domain push
pushDomainToVercel();
