# 💳 STRIPE INTEGRATION GUIDE - COMPLETE SETUP

**Author:** Tyron Mitchell  
**Version:** 2.0.0  
**Created:** 2025-01-27  
**Last Modified:** 2025-01-27  
**Copyright:** © 2025 SuggestlyG4Plus. All rights reserved.  
**License:** MIT

---

## 🎯 **OVERVIEW**

This guide will walk you through the complete Stripe integration process for your Suggestly G4 Plus deployment payment system. We'll set up both frontend and backend payment processing.

---

## 🚀 **STEP 1: INSTALL STRIPE DEPENDENCIES**

### **Frontend Dependencies:**

```bash
npm install @stripe/stripe-js @stripe/react-stripe-js
```

### **Backend Dependencies (if using Node.js):**

```bash
npm install stripe express cors
```

---

## 🔑 **STEP 2: STRIPE ACCOUNT SETUP**

### **1. Create Stripe Account**

1. Go to https://stripe.com/
2. Click "Start now" and create your account
3. Complete business verification
4. Navigate to Dashboard

### **2. Get API Keys**

1. Go to **Developers > API keys**
2. Copy your **Publishable key** (starts with `pk_test_` or `pk_live_`)
3. Copy your **Secret key** (starts with `sk_test_` or `sk_live_`)
4. **Important:** Never expose your secret key in frontend code!

### **3. Create Products in Stripe Dashboard**

1. Go to **Products > Add product**
2. Create products for each deployment plan:

#### **Subscription Products:**

```
Product Name: Suggestly Free Deployment
Price: $0/month
Billing: Recurring

Product Name: Suggestly Starter Deployment
Price: $9.99/month
Billing: Recurring

Product Name: Suggestly Professional Deployment
Price: $29.99/month
Billing: Recurring

Product Name: Suggestly Business Deployment
Price: $79.99/month
Billing: Recurring

Product Name: Suggestly Enterprise Deployment
Price: $199.99/month
Billing: Recurring
```

#### **One-Time Products:**

```
Product Name: Basic One-Push Deployment
Price: $4.99
Billing: One-time

Product Name: Premium One-Push Deployment
Price: $14.99
Billing: One-time

Product Name: Enterprise One-Push Deployment
Price: $49.99
Billing: One-time
```

#### **Add-On Products:**

```
Product Name: Custom Domain Setup
Price: $9.99
Billing: One-time

Product Name: SEO Optimization
Price: $19.99
Billing: One-time

Product Name: Security Audit
Price: $29.99
Billing: One-time

Product Name: Load Testing
Price: $24.99
Billing: One-time

Product Name: Custom Integration
Price: $39.99
Billing: One-time

Product Name: Priority Support
Price: $14.99
Billing: One-time
```

---

## ⚙️ **STEP 3: ENVIRONMENT CONFIGURATION**

### **1. Update .env file:**

```bash
# Stripe Configuration
REACT_APP_STRIPE_PUBLISHABLE_KEY=pk_test_your_publishable_key_here
STRIPE_SECRET_KEY=sk_test_your_secret_key_here

# Product Price IDs (get these from Stripe Dashboard)
REACT_APP_STRIPE_FREE_PRICE_ID=price_free_plan_id
REACT_APP_STRIPE_STARTER_PRICE_ID=price_starter_plan_id
REACT_APP_STRIPE_PROFESSIONAL_PRICE_ID=price_professional_plan_id
REACT_APP_STRIPE_BUSINESS_PRICE_ID=price_business_plan_id
REACT_APP_STRIPE_ENTERPRISE_PRICE_ID=price_enterprise_plan_id

# One-time products
REACT_APP_STRIPE_BASIC_DEPLOYMENT_PRICE_ID=price_basic_deployment_id
REACT_APP_STRIPE_PREMIUM_DEPLOYMENT_PRICE_ID=price_premium_deployment_id
REACT_APP_STRIPE_ENTERPRISE_DEPLOYMENT_PRICE_ID=price_enterprise_deployment_id

# Add-on services
REACT_APP_STRIPE_CUSTOM_DOMAIN_PRICE_ID=price_custom_domain_id
REACT_APP_STRIPE_SEO_OPTIMIZATION_PRICE_ID=price_seo_optimization_id
REACT_APP_STRIPE_SECURITY_AUDIT_PRICE_ID=price_security_audit_id
REACT_APP_STRIPE_LOAD_TESTING_PRICE_ID=price_load_testing_id
REACT_APP_STRIPE_CUSTOM_INTEGRATION_PRICE_ID=price_custom_integration_id
REACT_APP_STRIPE_PRIORITY_SUPPORT_PRICE_ID=price_priority_support_id
```

### **2. For Production (Vercel/Netlify):**

Add these environment variables in your hosting platform dashboard.

---

## 🔧 **STEP 4: BACKEND API SETUP**

### **1. Create API Server (server.js):**

```javascript
const express = require('express');
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Create checkout session
app.post('/api/create-checkout-session', async (req, res) => {
  try {
    const { plan, addOns = [], successUrl, cancelUrl } = req.body;

    const lineItems = [];

    // Add main plan
    if (plan && plan !== 'free') {
      lineItems.push({
        price: process.env[`STRIPE_${plan.toUpperCase()}_PRICE_ID`],
        quantity: 1,
      });
    }

    // Add add-ons
    addOns.forEach((addOn) => {
      const priceId = process.env[`STRIPE_${addOn.toUpperCase()}_PRICE_ID`];
      if (priceId) {
        lineItems.push({
          price: priceId,
          quantity: 1,
        });
      }
    });

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: lineItems,
      mode: plan === 'free' ? 'payment' : 'subscription',
      success_url: successUrl || `${req.headers.origin}/success`,
      cancel_url: cancelUrl || `${req.headers.origin}/pricing`,
      metadata: {
        plan,
        addOns: addOns.join(','),
        userId: req.body.userId || 'anonymous',
      },
    });

    res.json({ sessionId: session.id });
  } catch (error) {
    console.error('Error creating checkout session:', error);
    res.status(500).json({ error: error.message });
  }
});

// Create payment intent for one-time payments
app.post('/api/create-payment-intent', async (req, res) => {
  try {
    const { amount, description, metadata } = req.body;

    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount * 100), // Convert to cents
      currency: 'usd',
      description,
      metadata,
    });

    res.json({ clientSecret: paymentIntent.client_secret });
  } catch (error) {
    console.error('Error creating payment intent:', error);
    res.status(500).json({ error: error.message });
  }
});

// Webhook handler
app.post('/api/webhooks/stripe', express.raw({ type: 'application/json' }), async (req, res) => {
  const sig = req.headers['stripe-signature'];
  const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET;

  let event;

  try {
    event = stripe.webhooks.constructEvent(req.body, sig, endpointSecret);
  } catch (err) {
    console.error('Webhook signature verification failed:', err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  // Handle the event
  switch (event.type) {
    case 'checkout.session.completed':
      const session = event.data.object;
      console.log('Payment successful:', session);
      // Update user subscription/plan in your database
      break;

    case 'customer.subscription.created':
      const subscription = event.data.object;
      console.log('Subscription created:', subscription);
      break;

    case 'customer.subscription.updated':
      const updatedSubscription = event.data.object;
      console.log('Subscription updated:', updatedSubscription);
      break;

    case 'customer.subscription.deleted':
      const deletedSubscription = event.data.object;
      console.log('Subscription deleted:', deletedSubscription);
      break;

    default:
      console.log(`Unhandled event type ${event.type}`);
  }

  res.json({ received: true });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
```

---

## 🎨 **STEP 5: FRONTEND INTEGRATION**

### **1. Enhanced Stripe Payment Component:**

```javascript
// src/components/StripePaymentProcessor.jsx
import React, { useState, useEffect } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js';

const stripePromise = loadStripe(process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY);

const CheckoutForm = ({ plan, addOns, onSuccess, onError }) => {
  const stripe = useStripe();
  const elements = useElements();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError(null);

    if (!stripe || !elements) {
      return;
    }

    try {
      // Create checkout session
      const response = await fetch('/api/create-checkout-session', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          plan,
          addOns,
          successUrl: `${window.location.origin}/success`,
          cancelUrl: `${window.location.origin}/pricing`,
        }),
      });

      const { sessionId } = await response.json();

      // Redirect to Stripe Checkout
      const result = await stripe.redirectToCheckout({
        sessionId,
      });

      if (result.error) {
        setError(result.error.message);
      }
    } catch (err) {
      setError('Payment failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="p-4 border rounded-lg">
        <CardElement
          options={{
            style: {
              base: {
                fontSize: '16px',
                color: '#424770',
                '::placeholder': {
                  color: '#aab7c4',
                },
              },
              invalid: {
                color: '#9e2146',
              },
            },
          }}
        />
      </div>

      {error && <div className="text-red-600 text-sm">{error}</div>}

      <button
        type="submit"
        disabled={!stripe || loading}
        className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
      >
        {loading ? 'Processing...' : `Pay $${plan.price}`}
      </button>
    </form>
  );
};

const StripePaymentProcessor = ({ plan, addOns, onSuccess, onError }) => {
  return (
    <Elements stripe={stripePromise}>
      <CheckoutForm plan={plan} addOns={addOns} onSuccess={onSuccess} onError={onError} />
    </Elements>
  );
};

export default StripePaymentProcessor;
```

### **2. Update Deployment Pricing Component:**

```javascript
// src/components/DeploymentPricing.jsx
import React, { useState } from 'react';
import StripePaymentProcessor from './StripePaymentProcessor';

const DeploymentPricing = () => {
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [selectedAddOns, setSelectedAddOns] = useState([]);
  const [showPayment, setShowPayment] = useState(false);

  const handlePlanSelect = (plan) => {
    setSelectedPlan(plan);
    setShowPayment(true);
  };

  const handlePaymentSuccess = (result) => {
    console.log('Payment successful:', result);
    // Update user plan in your database
    // Redirect to dashboard
  };

  const handlePaymentError = (error) => {
    console.error('Payment failed:', error);
    // Show error message to user
  };

  return (
    <div className="max-w-7xl mx-auto py-12 px-4">
      {/* Your existing pricing display */}

      {showPayment && selectedPlan && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 max-w-md w-full mx-4">
            <h3 className="text-xl font-semibold mb-4">Complete Payment for {selectedPlan.name}</h3>
            <StripePaymentProcessor
              plan={selectedPlan}
              addOns={selectedAddOns}
              onSuccess={handlePaymentSuccess}
              onError={handlePaymentError}
            />
            <button
              onClick={() => setShowPayment(false)}
              className="mt-4 w-full text-gray-600 hover:text-gray-800"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default DeploymentPricing;
```

---

## 🔗 **STEP 6: WEBHOOK SETUP**

### **1. Set up Webhook Endpoint:**

1. Go to Stripe Dashboard > **Developers > Webhooks**
2. Click **Add endpoint**
3. Enter your webhook URL: `https://yourdomain.com/api/webhooks/stripe`
4. Select these events:
   - `checkout.session.completed`
   - `customer.subscription.created`
   - `customer.subscription.updated`
   - `customer.subscription.deleted`
   - `payment_intent.succeeded`
   - `payment_intent.payment_failed`

### **2. Get Webhook Secret:**

1. After creating the webhook, click on it
2. Copy the **Signing secret**
3. Add to your environment variables: `STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret`

---

## 🧪 **STEP 7: TESTING**

### **1. Test Cards:**

```bash
# Successful payment
Card: 4242 4242 4242 4242
Expiry: Any future date
CVC: Any 3 digits

# Declined payment
Card: 4000 0000 0000 0002
Expiry: Any future date
CVC: Any 3 digits

# Requires authentication
Card: 4000 0025 0000 3155
Expiry: Any future date
CVC: Any 3 digits
```

### **2. Test Scenarios:**

- ✅ Successful subscription creation
- ✅ Successful one-time payment
- ✅ Failed payment handling
- ✅ Subscription cancellation
- ✅ Add-on purchases
- ✅ Webhook processing

---

## 🚀 **STEP 8: PRODUCTION DEPLOYMENT**

### **1. Switch to Live Keys:**

1. In Stripe Dashboard, toggle to **Live mode**
2. Get your live publishable and secret keys
3. Update environment variables with live keys
4. Update webhook endpoint to production URL

### **2. Security Checklist:**

- ✅ Secret key only on backend
- ✅ HTTPS enabled
- ✅ Webhook signature verification
- ✅ Input validation
- ✅ Error handling
- ✅ Logging and monitoring

---

## 📊 **STEP 9: MONITORING & ANALYTICS**

### **1. Stripe Dashboard:**

- Monitor payments in real-time
- View customer data
- Track subscription metrics
- Handle disputes and refunds

### **2. Custom Analytics:**

```javascript
// Track payment events
analyticsService.trackEvent('Payment', 'Subscription', plan.name);
analyticsService.trackEvent('Payment', 'AddOn', addOn.name);
analyticsService.trackEvent('Payment', 'Revenue', amount);
```

---

## 🎉 **COMPLETION CHECKLIST**

- ✅ Stripe account created
- ✅ API keys obtained
- ✅ Products created in Stripe
- ✅ Dependencies installed
- ✅ Environment variables configured
- ✅ Backend API implemented
- ✅ Frontend components integrated
- ✅ Webhooks configured
- ✅ Testing completed
- ✅ Production deployment ready

---

## 📞 **SUPPORT**

### **Stripe Support:**

- **Documentation:** https://stripe.com/docs
- **Support:** https://support.stripe.com/
- **Community:** https://community.stripe.com/

### **Your Implementation:**

- **Email:** tech@suggestlyg4plus.io
- **Documentation:** Check project files
- **Issues:** GitHub repository

---

**Your Stripe integration is now complete and ready for production! 🚀**
