/**
 * @fileoverview Stripe API Backend for SUGGESTLY ELITE Platform
 * @description Handles all Stripe operations including subscriptions, payments, and webhooks
 * @version 2.0.0
 */

const express = require(&#39;express&#39;);
const stripe = require(&#39;stripe&#39;)(process.env.STRIPE_SECRET_KEY);
const router = express.Router();

// Middleware to verify Stripe webhook signatures
const verifyWebhookSignature = (req, res, next) => {
  const sig = req.headers[&#39;stripe-signature&#39;];
  const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET;

  try {
    const event = stripe.webhooks.constructEvent(req.body, sig, endpointSecret);
    req.stripeEvent = event;
    next();
  } catch (err) {
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }
};

// Create or retrieve customer
router.post(&#39;/create-customer&#39;, async (req, res) => {
  try {
    const { email, name, metadata } = req.body;

    // Check if customer already exists
    const existingCustomers = await stripe.customers.list({
      email: email,
      limit: 1,
    });

    let customer;
    if (existingCustomers.data.length > 0) {
      customer = existingCustomers.data[0];
      // Update customer metadata if provided
      if (metadata) {
        customer = await stripe.customers.update(customer.id, {
          metadata: { ...customer.metadata, ...metadata } });
      }
    } else {
      // Create new customer
      customer = await stripe.customers.create({
        email,
        name,
        metadata,
        description: `SUGGESTLY ELITE Customer: ${name}`,
      });
    }

    res.json({
      success: true,
      customerId: customer.id,
      customer: {
        id: customer.id,
        email: customer.email,
        name: customer.name,
        created: customer.created,
      } });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

// Create subscription checkout session
router.post(&#39;/create-subscription&#39;, async (req, res) => {
  try {
    const { planId, customerId, successUrl, cancelUrl } = req.body;

    const session = await stripe.checkout.sessions.create({
      customer: customerId,
      payment_method_types: [&#39;card&#39;],
      line_items: [
        {
          price: planId,
          quantity: 1,
        },
      ],
      mode: &#39;subscription&#39;,
      success_url: successUrl,
      cancel_url: cancelUrl,
      metadata: {
        platform: &#39;suggestly-elite&#39;,
        plan_type: &#39;subscription&#39;,
      },
      subscription_data: {
        metadata: {
          platform: &#39;suggestly-elite&#39;,
          customer_id: customerId,
        } },
    });

    res.json({
      success: true,
      sessionId: session.id,
      url: session.url,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

// Create one-time payment checkout session
router.post(&#39;/create-one-time-payment&#39;, async (req, res) => {
  try {
    const { serviceId, quantity = 1, customerId, successUrl, cancelUrl } = req.body;

    const session = await stripe.checkout.sessions.create({
      customer: customerId,
      payment_method_types: [&#39;card&#39;],
      line_items: [
        {
          price: serviceId,
          quantity: quantity,
        },
      ],
      mode: &#39;payment&#39;,
      success_url: successUrl,
      cancel_url: cancelUrl,
      metadata: {
        platform: &#39;suggestly-elite&#39;,
        payment_type: &#39;one-time&#39;,
        service_id: serviceId,
      } });

    res.json({
      success: true,
      sessionId: session.id,
      url: session.url,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

// Create payment intent for custom amounts
router.post(&#39;/create-payment-intent&#39;, async (req, res) => {
  try {
    const { amount, currency = &#39;usd&#39;, customerId, metadata = {} } = req.body;

    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount * 100), // Convert to cents
      currency,
      customer: customerId,
      metadata: {
        platform: &#39;suggestly-elite&#39;,
        ...metadata,
      },
      automatic_payment_methods: {
        enabled: true,
      } });

    res.json({
      success: true,
      clientSecret: paymentIntent.client_secret,
      paymentIntentId: paymentIntent.id,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

// Get subscription details
router.get(&#39;/subscription/:subscriptionId&#39;, async (req, res) => {
  try {
    const { subscriptionId } = req.params;

    const subscription = await stripe.subscriptions.retrieve(subscriptionId, {
      expand: [&#39;customer&#39;, &#39;items.data.price&#39;],
    });

    res.json({
      success: true,
      subscription: {
        id: subscription.id,
        status: subscription.status,
        current_period_start: subscription.current_period_start,
        current_period_end: subscription.current_period_end,
        cancel_at_period_end: subscription.cancel_at_period_end,
        customer: subscription.customer,
        items: subscription.items.data,
        metadata: subscription.metadata,
      } });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

// Cancel subscription
router.post(&#39;/cancel-subscription&#39;, async (req, res) => {
  try {
    const { subscriptionId } = req.body;

    const subscription = await stripe.subscriptions.update(subscriptionId, {
      cancel_at_period_end: true,
    });

    res.json({
      success: true,
      subscription: {
        id: subscription.id,
        status: subscription.status,
        cancel_at_period_end: subscription.cancel_at_period_end,
        canceled_at: subscription.canceled_at,
      } });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

// Update subscription
router.post(&#39;/update-subscription&#39;, async (req, res) => {
  try {
    const { subscriptionId, newPlanId } = req.body;

    const subscription = await stripe.subscriptions.retrieve(subscriptionId);

    // Update the subscription item
    const updatedSubscription = await stripe.subscriptions.update(subscriptionId, {
      items: [
        {
          id: subscription.items.data[0].id,
          price: newPlanId,
        },
      ],
      proration_behavior: &#39;create_prorations&#39;,
    });

    res.json({
      success: true,
      subscription: {
        id: updatedSubscription.id,
        status: updatedSubscription.status,
        current_period_start: updatedSubscription.current_period_start,
        current_period_end: updatedSubscription.current_period_end,
        items: updatedSubscription.items.data,
      } });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

// Get payment history
router.get(&#39;/payment-history/:customerId&#39;, async (req, res) => {
  try {
    const { customerId } = req.params;
    const { limit = 10 } = req.query;

    const payments = await stripe.paymentIntents.list({
      customer: customerId,
      limit: parseInt(limit),
    });

    const charges = await stripe.charges.list({
      customer: customerId,
      limit: parseInt(limit),
    });

    res.json({
      success: true,
      payments: payments.data.map((payment) => ({
        id: payment.id,
        amount: payment.amount,
        currency: payment.currency,
        status: payment.status,
        created: payment.created,
        metadata: payment.metadata,
      })),
      charges: charges.data.map((charge) => ({
        id: charge.id,
        amount: charge.amount,
        currency: charge.currency,
        status: charge.status,
        created: charge.created,
        description: charge.description,
      })),
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

// Get platform analytics
router.get(&#39;/platform-analytics&#39;, async (req, res) => {
  try {
    const { start_date, end_date } = req.query;

    // Get revenue data
    const balanceTransactions = await stripe.balanceTransactions.list({
      limit: 100,
      ...(start_date && {
        created: { gte: new Date(start_date).getTime() / 1000 } }),
      ...(end_date && {
        created: { lte: new Date(end_date).getTime() / 1000 } }),
    });

    // Get subscription data
    const subscriptions = await stripe.subscriptions.list({
      limit: 100,
      status: &#39;active&#39;,
    });

    // Calculate analytics
    const totalRevenue = balanceTransactions.data.reduce((sum, transaction) => {
      return sum + transaction.net / 100; // Convert from cents
    }, 0);

    const activeSubscriptions = subscriptions.data.length;
    const monthlyRecurringRevenue = subscriptions.data.reduce((sum, sub) => {
      return sum + sub.items.data[0].price.unit_amount / 100;
    }, 0);

    res.json({
      success: true,
      analytics: {
        totalRevenue,
        activeSubscriptions,
        monthlyRecurringRevenue,
        totalTransactions: balanceTransactions.data.length,
        currency: &#39;usd&#39;,
      } });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

// Stripe webhook handler
router.post(
  &#39;/webhook&#39;,
  express.raw({ type: &#39;application/json&#39; }),
  verifyWebhookSignature,
  async (req, res) => {
    const event = req.stripeEvent;

    try {
      switch (event.type) {
        case &#39;checkout.session.completed&#39;: { const session = event.data.object;
          // Handle successful checkout
          if (session.mode === &#39;subscription&#39;) {
            // Handle subscription creation
            } else if (session.mode === &#39;payment&#39;) {
            // Handle one-time payment
            }
          break;

        case &#39;invoice.payment_succeeded&#39;: { const invoice = event.data.object;
          break;

        case &#39;invoice.payment_failed&#39;: { const failedInvoice = event.data.object;
          break;

        case &#39;customer.subscription.updated&#39;: { const subscription = event.data.object;
          break;

        case &#39;customer.subscription.deleted&#39;: { const deletedSubscription = event.data.object;
          break;

        default:
          }

      res.json({ received: true });
    } catch (error) {
      res.status(500).json({ error: &#39;Webhook processing failed&#39; });
    }
  }
);

module.exports = router;
