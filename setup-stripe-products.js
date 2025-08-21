/**
 * Stripe Products Setup Script for SuggestlyG4Plus
 * This script creates all products and prices in your Stripe account
 *
 * Usage: node setup-stripe-products.js
 */

const stripe = require(&#39;stripe&#39;)(process.env.STRIPE_SECRET_KEY);

// Product definitions
const products = [
  // Subscription Plans
  {
    name: &#39;Starter Deployment&#39;,
    description: &#39;Perfect for small projects and startups&#39;,
    prices: [
      {
        unit_amount: 999, // $9.99
        currency: &#39;usd&#39;,
        recurring: { interval: &#39;month&#39; },
        metadata: {
          plan_type: &#39;subscription&#39;,
          deployments_per_month: &#39;5&#39;,
          support_level: &#39;basic&#39;,
        } },
    ],
  },
  {
    name: &#39;Professional Deployment&#39;,
    description: &#39;Ideal for growing businesses&#39;,
    prices: [
      {
        unit_amount: 2999, // $29.99
        currency: &#39;usd&#39;,
        recurring: { interval: &#39;month&#39; },
        metadata: {
          plan_type: &#39;subscription&#39;,
          deployments_per_month: &#39;25&#39;,
          support_level: &#39;priority&#39;,
        } },
    ],
  },
  {
    name: &#39;Business Deployment&#39;,
    description: &#39;For established companies&#39;,
    prices: [
      {
        unit_amount: 9999, // $99.99
        currency: &#39;usd&#39;,
        recurring: { interval: &#39;month&#39; },
        metadata: {
          plan_type: &#39;subscription&#39;,
          deployments_per_month: &#39;100&#39;,
          support_level: &#39;24/7&#39;,
        } },
    ],
  },
  {
    name: &#39;Enterprise Deployment&#39;,
    description: &#39;For large-scale operations&#39;,
    prices: [
      {
        unit_amount: 19999, // $199.99
        currency: &#39;usd&#39;,
        recurring: { interval: &#39;month&#39; },
        metadata: {
          plan_type: &#39;subscription&#39;,
          deployments_per_month: &#39;unlimited&#39;,
          support_level: &#39;dedicated&#39;,
        } },
    ],
  },

  // One-time Add-ons
  {
    name: &#39;Custom Domain Setup&#39;,
    description: &#39;Professional domain configuration&#39;,
    prices: [
      {
        unit_amount: 1499, // $14.99
        currency: &#39;usd&#39;,
        metadata: {
          plan_type: &#39;addon&#39;,
          service_type: &#39;domain_setup&#39;,
        } },
    ],
  },
  {
    name: &#39;SEO Optimization&#39;,
    description: &#39;Search engine optimization service&#39;,
    prices: [
      {
        unit_amount: 4999, // $49.99
        currency: &#39;usd&#39;,
        metadata: {
          plan_type: &#39;addon&#39;,
          service_type: &#39;seo_optimization&#39;,
        } },
    ],
  },
  {
    name: &#39;Security Audit&#39;,
    description: &#39;Comprehensive security assessment&#39;,
    prices: [
      {
        unit_amount: 9999, // $99.99
        currency: &#39;usd&#39;,
        metadata: {
          plan_type: &#39;addon&#39;,
          service_type: &#39;security_audit&#39;,
        } },
    ],
  },
  {
    name: &#39;Load Testing&#39;,
    description: &#39;Performance and stress testing&#39;,
    prices: [
      {
        unit_amount: 7999, // $79.99
        currency: &#39;usd&#39;,
        metadata: {
          plan_type: &#39;addon&#39;,
          service_type: &#39;load_testing&#39;,
        } },
    ],
  },
  {
    name: &#39;Custom Integration&#39;,
    description: &#39;Tailored third-party integrations&#39;,
    prices: [
      {
        unit_amount: 14999, // $149.99
        currency: &#39;usd&#39;,
        metadata: {
          plan_type: &#39;addon&#39;,
          service_type: &#39;custom_integration&#39;,
        } },
    ],
  },
  {
    name: &#39;Priority Support&#39;,
    description: &#39;24/7 dedicated support line&#39;,
    prices: [
      {
        unit_amount: 2999, // $29.99
        currency: &#39;usd&#39;,
        metadata: {
          plan_type: &#39;addon&#39;,
          service_type: &#39;priority_support&#39;,
        } },
    ],
  },
];

async function createProducts($2) {
  const createdProducts = [];

  for (const product of products) {
    try {
      // Create the product
      const stripeProduct = await stripe.products.create({
        name: product.name,
        description: product.description,
        metadata: {
          platform: &#39;suggestlyg4plus&#39;,
          version: &#39;2.0.0&#39;,
        } });

      // Create prices for this product
      for (const price of product.prices) {
        const stripePrice = await stripe.prices.create({
          product: stripeProduct.id,
          unit_amount: price.unit_amount,
          currency: price.currency,
          recurring: price.recurring,
          metadata: price.metadata,
        });

        .toFixed(2)})`
        );

        createdProducts.push({
          name: product.name,
          productId: stripeProduct.id,
          priceId: stripePrice.id,
          amount: price.unit_amount,
          currency: price.currency,
          type: price.recurring ? &#39;subscription&#39; : &#39;one-time&#39;,
        });
      }

      } catch (error) {
      }
  }

  return createdProducts;
}

function generateEnvFile($2) {
  const envContent = `# Stripe Configuration for SuggestlyG4Plus
# Generated on ${new Date().toISOString()}

# Stripe API Keys (replace with your actual keys)
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key_here
STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key_here
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret_here

# Stripe Price IDs for Plans
REACT_APP_STRIPE_STARTER_PRICE_ID=${products.find((p) => p.name === &#39;Starter Deployment&#39;)?.priceId || &#39;price_starter_plan_id&#39;}
REACT_APP_STRIPE_PROFESSIONAL_PRICE_ID=${products.find((p) => p.name === &#39;Professional Deployment&#39;)?.priceId || &#39;price_professional_plan_id&#39;}
REACT_APP_STRIPE_BUSINESS_PRICE_ID=${products.find((p) => p.name === &#39;Business Deployment&#39;)?.priceId || &#39;price_business_plan_id&#39;}
REACT_APP_STRIPE_ENTERPRISE_PRICE_ID=${products.find((p) => p.name === &#39;Enterprise Deployment&#39;)?.priceId || &#39;price_enterprise_plan_id&#39;}

# Stripe Price IDs for Add-ons
REACT_APP_STRIPE_CUSTOM_DOMAIN_PRICE_ID=${products.find((p) => p.name === &#39;Custom Domain Setup&#39;)?.priceId || &#39;price_custom_domain_id&#39;}
REACT_APP_STRIPE_SEO_OPTIMIZATION_PRICE_ID=${products.find((p) => p.name === &#39;SEO Optimization&#39;)?.priceId || &#39;price_seo_optimization_id&#39;}
REACT_APP_STRIPE_SECURITY_AUDIT_PRICE_ID=${products.find((p) => p.name === &#39;Security Audit&#39;)?.priceId || &#39;price_security_audit_id&#39;}
REACT_APP_STRIPE_LOAD_TESTING_PRICE_ID=${products.find((p) => p.name === &#39;Load Testing&#39;)?.priceId || &#39;price_load_testing_id&#39;}
REACT_APP_STRIPE_CUSTOM_INTEGRATION_PRICE_ID=${products.find((p) => p.name === &#39;Custom Integration&#39;)?.priceId || &#39;price_custom_integration_id&#39;}
REACT_APP_STRIPE_PRIORITY_SUPPORT_PRICE_ID=${products.find((p) => p.name === &#39;Priority Support&#39;)?.priceId || &#39;price_priority_support_id&#39;}

# Server Configuration
PORT=3001
NODE_ENV=development

# Feature Flags
ENABLE_STRIPE_PAYMENTS=true
ENABLE_ADMIN_DASHBOARD=true
`;

  );
  );

  return envContent;
}

function displaySummary($2) {
  const subscriptions = products.filter((p) => p.type === &#39;subscription&#39;);
  const addons = products.filter((p) => p.type === &#39;one-time&#39;);

  subscriptions.forEach((product) => {
    .toFixed(2)}/month (${product.priceId})`
    );
  });

  addons.forEach((product) => {
    .toFixed(2)} (${product.priceId})`);
  });

  }

async function main($2) {
  try {
    // Check if Stripe key is set
    if (!process.env.STRIPE_SECRET_KEY) {
      process.exit(1);
    }

    // Create products
    const createdProducts = await createProducts();

    if (createdProducts.length > 0) {
      // Generate .env file content
      generateEnvFile(createdProducts);

      // Display summary
      displaySummary(createdProducts);

      } else {
      }
  } catch (error) {
    process.exit(1);
  }
}

// Run the script
if (require.main === module) {
  main();
}

module.exports = { createProducts, generateEnvFile };











