import fetch from 'node-fetch';

const VERCEL_API = 'https://api.vercel.com';
const DOMAIN = 'suggestlyg4plus.io';
const PROJECT_ID = process.env.VERCEL_PROJECT_ID || 'prj_VHjlMPGPofRCyQMWHvdD8MVrPyLY';
const TEAM_ID = process.env.VERCEL_TEAM_ID || 'tyrones-projects-ae85b741';
const TOKEN = process.env.VERCEL_API_TOKEN;

// Helper function for Vercel API calls
async function vercelApi(endpoint, options = {}) {
  try {
    const response = await fetch(`${VERCEL_API}${endpoint}`, {
      ...options,
      headers: {
        Authorization: `Bearer ${TOKEN}`,
        'Content-Type': 'application/json',
        'User-Agent': 'SuggestlyG4Plus-Domain-Push/1.0',
        ...options.headers,
      },
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Vercel API error: ${response.status} ${errorText}`);
    }

    return await response.json();
  } catch (error) {
    throw new Error(`API call failed: ${error.message}`);
  }
}

// Check if domain already exists
async function checkDomainExists() {
  try {
    console.log('🔍 Checking if domain already exists...');
    const domains = await vercelApi(`/v9/projects/${PROJECT_ID}/domains`);

    const existingDomain = domains.domains?.find((d) => d.name === DOMAIN);
    if (existingDomain) {
      console.log('✅ Domain already exists in Vercel project');
      return existingDomain;
    }

    console.log('❌ Domain not found, will add it');
    return null;
  } catch (error) {
    console.log('⚠️ Could not check domain status, proceeding with addition');
    return null;
  }
}

// Add domain to Vercel project
async function addDomainToVercel() {
  console.log('🌐 Adding domain to Vercel project...');

  try {
    const domainConfig = {
      name: DOMAIN,
      ...(TEAM_ID && { teamId: TEAM_ID }),
    };

    const result = await vercelApi(`/v9/projects/${PROJECT_ID}/domains`, {
      method: 'POST',
      body: JSON.stringify(domainConfig),
    });

    console.log('✅ Domain added successfully to Vercel project');
    return result;
  } catch (error) {
    if (error.message.includes('already exists')) {
      console.log('✅ Domain already exists in Vercel project');
      return { name: DOMAIN, status: 'exists' };
    }
    throw error;
  }
}

// Configure domain aliases
async function configureDomainAliases() {
  console.log('🔗 Configuring domain aliases...');

  const aliases = [
    { alias: DOMAIN, projectId: PROJECT_ID },
    { alias: `www.${DOMAIN}`, projectId: PROJECT_ID },
  ];

  for (const aliasConfig of aliases) {
    try {
      await vercelApi(`/v9/projects/${PROJECT_ID}/aliases`, {
        method: 'POST',
        body: JSON.stringify({
          ...aliasConfig,
          ...(TEAM_ID && { teamId: TEAM_ID }),
        }),
      });
      console.log(`✅ Alias configured: ${aliasConfig.alias}`);
    } catch (error) {
      if (error.message.includes('already exists')) {
        console.log(`✅ Alias already exists: ${aliasConfig.alias}`);
      } else {
        console.log(`⚠️ Could not configure alias ${aliasConfig.alias}: ${error.message}`);
      }
    }
  }
}

// Verify domain configuration
async function verifyDomainConfiguration() {
  console.log('🔍 Verifying domain configuration...');

  try {
    const config = await vercelApi(`/v9/domains/${DOMAIN}/config`);

    console.log('📊 Domain Configuration Status:');
    console.log(`- Domain: ${config.name}`);
    console.log(`- Configured By: ${config.configuredBy || 'Not configured'}`);
    console.log(`- Verified: ${config.verified ? 'Yes' : 'No'}`);
    console.log(`- Nameservers: ${config.nameservers?.join(', ') || 'Not set'}`);

    if (config.verified) {
      console.log('✅ Domain is verified and ready!');
    } else {
      console.log('⚠️ Domain is not yet verified - DNS records may need time to propagate');
    }

    return config;
  } catch (error) {
    console.log('⚠️ Could not verify domain configuration:', error.message);
    return null;
  }
}

// Get project information
async function getProjectInfo() {
  try {
    console.log('📊 Getting project information...');
    const project = await vercelApi(`/v9/projects/${PROJECT_ID}`);

    console.log('📋 Project Details:');
    console.log(`- Name: ${project.name}`);
    console.log(`- ID: ${project.id}`);
    console.log(`- Team: ${project.teamId || 'Personal'}`);
    console.log(`- Framework: ${project.framework || 'Not specified'}`);

    return project;
  } catch (error) {
    console.log('⚠️ Could not get project information:', error.message);
    return null;
  }
}

// Main function
async function pushDomainToVercel() {
  console.log('🚀 SUGGESTLYG4PLUS - AUTOMATED VERCEL DOMAIN PUSH');
  console.log('==================================================\n');

  if (!TOKEN) {
    console.error('❌ Missing VERCEL_API_TOKEN environment variable');
    console.log('Please set VERCEL_API_TOKEN with your Vercel API token');
    process.exit(1);
  }

  console.log('📋 Configuration:');
  console.log(`- Domain: ${DOMAIN}`);
  console.log(`- Project ID: ${PROJECT_ID}`);
  console.log(`- Team ID: ${TEAM_ID}`);
  console.log('');

  try {
    // Step 1: Get project information
    await getProjectInfo();
    console.log('');

    // Step 2: Check if domain exists
    const existingDomain = await checkDomainExists();
    console.log('');

    // Step 3: Add domain if it doesn't exist
    if (!existingDomain) {
      await addDomainToVercel();
      console.log('');
    }

    // Step 4: Configure aliases
    await configureDomainAliases();
    console.log('');

    // Step 5: Verify configuration
    await verifyDomainConfiguration();
    console.log('');

    // Step 6: Final status
    console.log('🎯 Final Status:');
    console.log('================');
    console.log(`✅ Domain: ${DOMAIN}`);
    console.log(`✅ Project: ${PROJECT_ID}`);
    console.log(`✅ Team: ${TEAM_ID}`);
    console.log('');
    console.log('🌐 Expected URLs:');
    console.log(`- Main: https://${DOMAIN}`);
    console.log(`- WWW: https://www.${DOMAIN}`);
    console.log('');
    console.log('📊 Next Steps:');
    console.log('1. Configure DNS records at your domain registrar');
    console.log('2. Wait for DNS propagation (24-48 hours)');
    console.log('3. SSL certificate will be automatically provisioned');
    console.log('4. Monitor domain status in Vercel dashboard');
  } catch (error) {
    console.error('❌ Domain push failed:', error.message);
    console.log('');
    console.log('📋 Troubleshooting:');
    console.log('1. Verify VERCEL_API_TOKEN is correct');
    console.log('2. Check if you have permission to add domains');
    console.log('3. Ensure the domain is not already in use');
    console.log('4. Check Vercel dashboard for domain status');
    process.exit(1);
  }
}

// Run the domain push
pushDomainToVercel();
