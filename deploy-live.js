#!/usr/bin/env node

const { execSync } = require(&#39;child_process&#39;);
const fs = require(&#39;fs&#39;);
const path = require(&#39;path&#39;);

// Check if we&#39;re in the right directory
if (!fs.existsSync(&#39;package.json&#39;)) {
  process.exit(1);
}

// Check if Vercel CLI is installed
try {
  execSync(&#39;vercel --version&#39;, { stdio: &#39;pipe&#39; });
  } catch (error) {
  try {
    execSync(&#39;npm install -g vercel&#39;, { stdio: &#39;inherit&#39; });
    } catch (installError) {
    process.exit(1);
  }
}

// Check if user is logged in to Vercel
try {
  execSync(&#39;vercel whoami&#39;, { stdio: &#39;pipe&#39; });
  } catch (error) {
  try {
    execSync(&#39;vercel login&#39;, { stdio: &#39;inherit&#39; });
  } catch (loginError) {
    process.exit(1);
  }
}

// Deploy to production
try {
  execSync(&#39;vercel --prod --yes&#39;, { stdio: &#39;inherit&#39; });
  &#39;);
  } catch (deployError) {
  process.exit(1);
}

