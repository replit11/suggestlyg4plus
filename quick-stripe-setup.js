/**
 * Quick Stripe Setup for SuggestlyG4Plus
 * This script guides you through the essential Stripe setup
 */

const readline = require(&#39;readline&#39;);
const fs = require(&#39;fs&#39;);

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

async function setupStripe($2) {
  await askQuestion(&#39;Press Enter when you have created your Stripe account...&#39;);

  &#39;);
  \n&#39;);

  const publishableKey = await askQuestion(&#39;Enter your Publishable key: &#39;);
  const secretKey = await askQuestion(&#39;Enter your Secret key: &#39;);

  await askQuestion(&#39;Press Enter when you have enabled these features...&#39;);

  &#39;);
  // Create .env file
  const envContent = `# Stripe Configuration for SuggestlyG4Plus
# Generated on ${new Date().toISOString()}

# Stripe API Keys
STRIPE_SECRET_KEY=${secretKey}
STRIPE_PUBLISHABLE_KEY=${publishableKey}
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret_here

# Server Configuration
PORT=3001
NODE_ENV=development

# Feature Flags
ENABLE_STRIPE_PAYMENTS=true
ENABLE_ADMIN_DASHBOARD=true

# Note: Price IDs will be generated when you run: npm run setup-stripe
`;

  fs.writeFileSync(&#39;.env&#39;, envContent);
  // Set environment variable for the setup script
  process.env.STRIPE_SECRET_KEY = secretKey;

  try {
    // Import and run the setup script
    const { createProducts, generateEnvFile } = require(&#39;./setup-stripe-products.js&#39;);
    const products = await createProducts();

    if (products.length > 0) {
      generateEnvFile(products);

      } else {
      }
  } catch (error) {
    }

  rl.close();
}

function askQuestion($2) {
  return new Promise((resolve) => {
    rl.question(question, (answer) => {
      resolve(answer);
    });
  });
}

// Run the setup
setupStripe().catch(console.error);











