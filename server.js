const express = require(&#39;express&#39;);
// Initialize Stripe with fallback for development
const stripeSecretKey = process.env.STRIPE_SECRET_KEY || &#39;sk_test_demo_key_for_development_only&#39;;
const stripe = require(&#39;stripe&#39;)(stripeSecretKey);
const cors = require(&#39;cors&#39;);
const path = require(&#39;path&#39;);

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, &#39;public&#39;)));

// Serve static files
app.use(express.static(&#39;.&#39;));

// Health check endpoint
app.get(&#39;/api/health&#39;, (req, res) => {
  res.json({ status: &#39;OK&#39;, timestamp: new Date().toISOString() });
});

// Demo mode flag
const isDemoMode =
  !process.env.STRIPE_SECRET_KEY ||
  process.env.STRIPE_SECRET_KEY === &#39;sk_test_demo_key_for_development_only&#39;;

// Create checkout session for subscriptions and one-time payments
app.post(&#39;/api/create-checkout-session&#39;, async (req, res) => {
  try {
    const { plan, addOns = [], successUrl, cancelUrl, userId } = req.body;

    // Handle demo mode
    if (isDemoMode) {
      return res.json({
        sessionId: &#39;demo_session_&#39; + Date.now(),
        demoMode: true,
        message: &#39;Demo mode - no actual payment will be processed&#39;,
      });
    }

    const lineItems = [];

    // Add main plan (skip if free)
    if (plan && plan !==&#39;free&#39; && plan.price > 0) {
      const priceId = getPriceId(plan.name);
      if (priceId) {
        lineItems.push({
          price: priceId,
          quantity: 1,
        });
      }
    }

    // Add add-ons
    addOns.forEach((addOn) => {
      const priceId = getAddOnPriceId(addOn.name);
      if (priceId) {
        lineItems.push({
          price: priceId,
          quantity: 1,
        });
      }
    });

    // If no line items (free plan), create a $0 payment
    if (lineItems.length === 0) {
      lineItems.push({
        price_data: {
          currency: &#39;usd&#39;,
          product_data: {
            name: plan.name || &#39;Free Deployment&#39;,
          },
          unit_amount: 0,
        },
        quantity: 1,
      });
    }

    const session = await stripe.checkout.sessions.create({
      payment_method_types: [&#39;card&#39;],
      line_items: lineItems,
      mode: plan && plan.price > 0 ? &#39;subscription&#39; : &#39;payment&#39;,
      success_url: successUrl || `${req.headers.origin}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: cancelUrl || `${req.headers.origin}/pricing`,
      metadata: {
        plan: plan.name || &#39;free&#39;,
        addOns: addOns.map((a) => a.name).join(&#39;,&#39;),
        userId: userId || &#39;anonymous&#39;,
        deploymentType: &#39;subscription&#39;,
      },
      customer_email: req.body.email,
      allow_promotion_codes: true,
      billing_address_collection: &#39;required&#39;,
    });

    res.json({ sessionId: session.id });
  } catch (error) {
    res.status(500).json({
      error: error.message,
      details: &#39;Failed to create checkout session&#39;,
    });
  }
});

// Create payment intent for one-time payments
app.post(&#39;/api/create-payment-intent&#39;, async (req, res) => {
  try {
    const { amount, description, metadata, currency = &#39;usd&#39; } = req.body;

    // Handle demo mode
    if (isDemoMode) {
      return res.json({
        clientSecret: &#39;demo_client_secret_&#39; + Date.now(),
        demoMode: true,
        message: &#39;Demo mode - no actual payment will be processed&#39;,
      });
    }

    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount * 100), // Convert to cents
      currency,
      description,
      metadata,
      automatic_payment_methods: {
        enabled: true,
      } });

    res.json({ clientSecret: paymentIntent.client_secret });
  } catch (error) {
    res.status(500).json({
      error: error.message,
      details: &#39;Failed to create payment intent&#39;,
    });
  }
});

// Webhook handler for Stripe events
app.post(&#39;/api/webhooks/stripe&#39;, express.raw({ type: &#39;application/json&#39; }), async (req, res) => {
  const sig = req.headers[&#39;stripe-signature&#39;];
  const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET;

  let event;

  try {
    event = stripe.webhooks.constructEvent(req.body, sig, endpointSecret);
  } catch (err) {
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  // Handle the event
  try {
    switch (event.type) {
      case &#39;checkout.session.completed&#39;: { const session = event.data.object;
        // Update user subscription/plan in your database
        await handleSuccessfulPayment(session);
        break;

      case &#39;customer.subscription.created&#39;: { const subscription = event.data.object;
        break;

      case &#39;customer.subscription.updated&#39;: { const updatedSubscription = event.data.object;
        break;

      case &#39;customer.subscription.deleted&#39;: { const deletedSubscription = event.data.object;
        break;

      case &#39;payment_intent.succeeded&#39;: { const paymentIntent = event.data.object;
        break;

      case &#39;payment_intent.payment_failed&#39;: { const failedPayment = event.data.object;
        break;

      default:
        }

    res.json({ received: true });
  } catch (error) {
    res.status(500).json({ error: &#39;Webhook handling failed&#39; });
  }
});

// Handle successful payment
async function handleSuccessfulPayment($2) {
  try {
    const { plan, addOns, userId } = session.metadata;

    // Here you would typically:
    // 1. Update user&#39;s subscription status in your database
    // 2. Grant access to the selected plan features
    // 3. Send confirmation email
    // 4. Log the transaction

    : [],
      amount: session.amount_total,
      customerId: session.customer,
    });

    // Example: Update user in database
    // await updateUserSubscription(userId, plan, session.customer);

    // Example: Send confirmation email
    // await sendPaymentConfirmationEmail(session.customer_email, plan, addOns);
  } catch (error) {
    }
}

// Helper function to get price ID for plans
function getPriceId($2) {
  const priceMap = {
    &#39;Starter Deployment&#39;: process.env.REACT_APP_STRIPE_STARTER_PRICE_ID,
    &#39;Professional Deployment&#39;: process.env.REACT_APP_STRIPE_PROFESSIONAL_PRICE_ID,
    &#39;Business Deployment&#39;: process.env.REACT_APP_STRIPE_BUSINESS_PRICE_ID,
    &#39;Enterprise Deployment&#39;: process.env.REACT_APP_STRIPE_ENTERPRISE_PRICE_ID,
  };

  return priceMap[planName];
}

// Helper function to get price ID for add-ons
function getAddOnPriceId($2) {
  const addOnPriceMap = {
    &#39;Custom Domain Setup&#39;: process.env.REACT_APP_STRIPE_CUSTOM_DOMAIN_PRICE_ID,
    &#39;SEO Optimization&#39;: process.env.REACT_APP_STRIPE_SEO_OPTIMIZATION_PRICE_ID,
    &#39;Security Audit&#39;: process.env.REACT_APP_STRIPE_SECURITY_AUDIT_PRICE_ID,
    &#39;Load Testing&#39;: process.env.REACT_APP_STRIPE_LOAD_TESTING_PRICE_ID,
    &#39;Custom Integration&#39;: process.env.REACT_APP_STRIPE_CUSTOM_INTEGRATION_PRICE_ID,
    &#39;Priority Support&#39;: process.env.REACT_APP_STRIPE_PRIORITY_SUPPORT_PRICE_ID,
  };

  return addOnPriceMap[addOnName];
}

// Success page endpoint
app.get(&#39;/success&#39;, (req, res) => {
  res.sendFile(path.join(__dirname, &#39;pages&#39;, &#39;success.html&#39;));
});

// Pricing page endpoint
app.get(&#39;/pricing&#39;, (req, res) => {
  res.sendFile(path.join(__dirname, &#39;pages&#39;, &#39;deployment-pricing.html&#39;));
});

// Admin page endpoint
app.get(&#39;/admin&#39;, (req, res) => {
  res.sendFile(path.join(__dirname, &#39;pages&#39;, &#39;admin.html&#39;));
});

// Catch-all route for React app
app.get(&#39;*&#39;, (req, res) => {
  res.sendFile(path.join(__dirname, &#39;index.html&#39;));
});

// Error handling middleware
app.use((error, req, res, next) => {
  res.status(500).json({
    error: &#39;Internal server error&#39;,
    message: error.message,
  });
});

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  });

// Quantum uncaught exception handler
process.on(&#39;uncaughtException&#39;, (error) => {
  process.exit(1);
});
