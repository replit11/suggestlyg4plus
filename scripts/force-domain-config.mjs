import fetch from 'node-fetch';

const VERCEL_API = 'https://api.vercel.com';
const DOMAIN = 'suggestlyg4plus.io';
const PROJECT = process.env.VERCEL_PROJECT_ID; // set in env
const TEAM_ID = process.env.VERCEL_TEAM_ID; // optional if team-owned
const TOKEN = process.env.VERCEL_API_TOKEN;

if (!TOKEN || !PROJECT) {
  console.error('❌ Missing required env vars: VERCEL_API_TOKEN, VERCEL_PROJECT_ID');
  process.exit(1);
}

// Helper for API calls
async function vercel(endpoint, options = {}) {
  const res = await fetch(`${VERCEL_API}${endpoint}`, {
    ...options,
    headers: {
      Authorization: `Bearer ${TOKEN}`,
      'Content-Type': 'application/json',
      ...options.headers,
    },
  });
  if (!res.ok) {
    const err = await res.text();
    throw new Error(`Vercel API error: ${res.status} ${err}`);
  }
  return res.json();
}

(async () => {
  try {
    console.log(`🌐 Adding domain: ${DOMAIN} to Vercel...`);

    // Step 1: Add domain
    const addDomain = await vercel(`/v9/projects/${PROJECT}/domains`, {
      method: 'POST',
      body: JSON.stringify({ name: DOMAIN, teamId: TEAM_ID }),
    });
    console.log('✅ Domain linked:', addDomain);

    // Step 2: Force root + www aliases
    console.log('🔗 Adding aliases (root + www)...');
    await vercel(`/v9/projects/${PROJECT}/aliases`, {
      method: 'POST',
      body: JSON.stringify({
        alias: DOMAIN,
        projectId: PROJECT,
        teamId: TEAM_ID,
      }),
    });
    await vercel(`/v9/projects/${PROJECT}/aliases`, {
      method: 'POST',
      body: JSON.stringify({
        alias: `www.${DOMAIN}`,
        projectId: PROJECT,
        teamId: TEAM_ID,
      }),
    });
    console.log('✅ Aliases configured');

    // Step 3: Force propagation check
    console.log('⏳ Verifying domain propagation...');
    let verified = false;
    for (let i = 0; i < 20; i++) {
      const check = await vercel(`/v9/domains/${DOMAIN}/config`);
      if (check.configuredBy === 'external') {
        console.log('⚠️  DNS must still be updated at registrar (A + CNAME records).');
      }
      if (check.verified) {
        verified = true;
        console.log('✅ Domain verified and live!');
        break;
      }
      console.log(`...retrying in 30s (attempt ${i + 1}/20)`);
      await new Promise((r) => setTimeout(r, 30000));
    }
    if (!verified) {
      throw new Error('❌ Domain could not be verified automatically. Check DNS at registrar.');
    }
  } catch (err) {
    console.error('❌ Domain config failed:', err.message);
    process.exit(1);
  }
})();
