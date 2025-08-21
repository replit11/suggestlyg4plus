# ⚡ Quick Stripe Setup Guide - SuggestlyG4Plus

## 🚀 5-Minute Setup

### Step 1: Get Your Stripe API Keys

1. Go to [https://dashboard.stripe.com](https://dashboard.stripe.com)
2. Sign up/login to your account
3. Go to **Developers** → **API keys**
4. Copy your **Publishable key** and **Secret key**

### Step 2: Set Your Stripe Key

```bash
# Set your Stripe secret key (replace with your actual key)
export STRIPE_SECRET_KEY=sk_test_your_actual_secret_key_here
```

### Step 3: Run the Setup Script

```bash
# This will create all products and prices automatically
npm run setup-stripe
```

### Step 4: Copy the Generated .env Content

The script will output a complete `.env` file. Copy it to your project root.

### Step 5: Test the Connection

```bash
# Test if Stripe is working
npm run test-stripe
```

## 🎯 What the Setup Script Does

✅ **Creates 4 subscription plans:**

- Starter: $9.99/month
- Professional: $29.99/month
- Business: $99.99/month
- Enterprise: $199.99/month

✅ **Creates 6 add-on services:**

- Custom Domain Setup: $14.99
- SEO Optimization: $49.99
- Security Audit: $99.99
- Load Testing: $79.99
- Custom Integration: $149.99
- Priority Support: $29.99

✅ **Generates complete .env file** with all price IDs

## 🌐 Set Up Webhooks (Optional)

1. Go to **Developers** → **Webhooks** in Stripe Dashboard
2. Click **Add endpoint**
3. URL: `https://yourdomain.com/api/webhooks/stripe`
4. Select events: `checkout.session.completed`, `payment_intent.succeeded`
5. Copy the webhook secret to your `.env` file

## 🧪 Test Payments

Use these test card numbers:

- **Success**: `4242 4242 4242 4242`
- **Decline**: `4000 0000 0000 0002`

## 🚀 Go Live

1. Switch to **Live mode** in Stripe Dashboard
2. Get your live API keys
3. Update `.env` file with live keys
4. Deploy to production

## 📊 Monitor

- **Stripe Dashboard**: Monitor payments and subscriptions
- **Your Admin Dashboard**: `/admin` for analytics
- **Server Logs**: Check for webhook events

---

**🎉 That's it! Your SuggestlyG4Plus platform is now fully configured with Stripe payments!**

Need help? Check the detailed guide: `STRIPE_SETUP_GUIDE.md`
