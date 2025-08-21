import { loadStripe } from &#39;@stripe/stripe-js&#39;;

// Initialize Stripe
const stripePromise = loadStripe(process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY);

export const paymentService = {
  // Initialize payment system
  async initializePayment() {
    try {
      const stripe = await stripePromise;
      if (!stripe) {
        throw new Error(&#39;Stripe failed to load&#39;);
      }
      return { success: true, stripe };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  // Create payment intent for a plan
  async createPaymentIntent(plan, clientData) {
    try {
      // In production, this would call your backend API
      // For now, we&#39;ll simulate the payment intent creation
      const paymentIntent = {
        id: &#39;pi_&#39; + Math.random().toString(36).substr(2, 9),
        client_secret:
          &#39;pi_&#39; +
          Math.random().toString(36).substr(2, 9) +
          &#39;_secret_&#39; +
          Math.random().toString(36).substr(2, 9),
        amount: this.calculateAmount(plan.price),
        currency: &#39;usd&#39;,
        status: &#39;requires_payment_method&#39;,
      };

      return {
        success: true,
        paymentIntent,
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
      };
    }
  },

  // Process payment with Stripe
  async processPayment(paymentMethod, paymentIntent, clientData) {
    try {
      const stripe = await stripePromise;
      if (!stripe) {
        throw new Error(&#39;Stripe not initialized&#39;);
      }

      // Confirm the payment
      const { error, paymentIntent: confirmedIntent } = await stripe.confirmCardPayment(
        paymentIntent.client_secret,
        {
          payment_method: paymentMethod.id,
        }
      );

      if (error) {
        return {
          success: false,
          error: error.message,
        };
      }

      // Simulate successful payment processing
      const transaction = {
        id: confirmedIntent.id,
        amount: confirmedIntent.amount / 100, // Convert from cents
        currency: confirmedIntent.currency,
        status: confirmedIntent.status,
        paymentMethod: paymentMethod.type,
        clientData,
        timestamp: new Date().toISOString(),
      };

      return {
        success: true,
        transaction,
        paymentIntent: confirmedIntent,
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
      };
    }
  },

  // Create subscription
  async createSubscription(plan, clientData, paymentMethod) {
    try {
      // In production, this would call your backend API
      const subscription = {
        id: &#39;sub_&#39; + Math.random().toString(36).substr(2, 9),
        status: &#39;active&#39;,
        plan: plan.title,
        amount: plan.price,
        currency: &#39;usd&#39;,
        interval: &#39;month&#39;,
        clientData,
        paymentMethod,
        createdAt: new Date().toISOString(),
        currentPeriodStart: new Date().toISOString(),
        currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(), // 30 days from now
      };

      return {
        success: true,
        subscription,
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
      };
    }
  },

  // Calculate amount in cents
  calculateAmount(price) {
    // Remove currency symbols and convert to cents
    const numericPrice = parseFloat(price.replace(/[^0-9.]/g, &#39;&#39;));
    return Math.round(numericPrice * 100);
  },

  // Validate payment method
  validatePaymentMethod(paymentMethod) {
    const errors = [];

    if (!paymentMethod.cardNumber || paymentMethod.cardNumber.length < 13) {
      errors.push(&#39;Invalid card number&#39;);
    }

    if (!paymentMethod.expiryDate || !/^\d{2}\/\d{2}$/.test(paymentMethod.expiryDate)) {
      errors.push(&#39;Invalid expiry date (MM/YY format)&#39;);
    }

    if (!paymentMethod.cvv || paymentMethod.cvv.length < 3) {
      errors.push(&#39;Invalid CVV&#39;);
    }

    if (!paymentMethod.cardholderName) {
      errors.push(&#39;Cardholder name is required&#39;);
    }

    return {
      isValid: errors.length === 0,
      errors,
    };
  },

  // Format card number for display
  formatCardNumber(cardNumber) {
    const v = cardNumber.replace(/\s+/g, &#39;&#39;).replace(/[^0-9]/gi, &#39;&#39;);
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || &#39;&#39;;
    const parts = [];

    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }

    if (parts.length) {
      return parts.join(&#39; &#39;);
    } else {
      return v;
    }
  },

  // Format expiry date
  formatExpiryDate(value) {
    const v = value.replace(/\s+/g, &#39;&#39;).replace(/[^0-9]/gi, &#39;&#39;);
    if (v.length >= 2) {
      return v.substring(0, 2) + &#39;/&#39; + v.substring(2, 4);
    }
    return v;
  },

  // Get card type from number
  getCardType(cardNumber) {
    const number = cardNumber.replace(/\s/g, &#39;&#39;);

    if (/^4/.test(number)) return &#39;visa&#39;;
    if (/^5[1-5]/.test(number)) return &#39;mastercard&#39;;
    if (/^3[47]/.test(number)) return &#39;amex&#39;;
    if (/^6/.test(number)) return &#39;discover&#39;;

    return &#39;unknown&#39;;
  },

  // Generate test payment methods for development
  generateTestPaymentMethod() {
    return {
      cardNumber: &#39;4242 4242 4242 4242&#39;,
      expiryDate: &#39;12/25&#39;,
      cvv: &#39;123&#39;,
      cardholderName: &#39;Test User&#39;,
      type: &#39;visa&#39;,
    };
  },

  // Simulate payment processing for development
  async simulatePayment(plan, clientData) {
    try {
      // Simulate processing delay
      await new Promise((resolve) => setTimeout(resolve, 2000));

      const transaction = {
        id: &#39;TXN_&#39; + Math.random().toString(36).substr(2, 9).toUpperCase(),
        amount: parseFloat(plan.price.replace(/[^0-9.]/g, &#39;&#39;)),
        currency: &#39;USD&#39;,
        status: &#39;completed&#39;,
        paymentMethod: &#39;card&#39;,
        plan: plan.title,
        clientData,
        timestamp: new Date().toISOString(),
      };

      return {
        success: true,
        transaction,
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
      };
    }
  } };
