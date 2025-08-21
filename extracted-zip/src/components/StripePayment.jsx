import React, { useState } from &#39;react&#39;;
import { loadStripe } from &#39;@stripe/stripe-js&#39;;
import { motion } from &#39;framer-motion&#39;;

const stripePromise = loadStripe(process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY);

const StripePayment = ($2) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const plans = {
    basic: {
      name: &#39;Basic Elite&#39;,
      price: 99,
      features: [
        &#39;AI Wealth Analysis&#39;,
        &#39;Portfolio Optimization&#39;,
        &#39;Monthly Reports&#39;,
        &#39;Email Support&#39;,
      ],
    },
    professional: {
      name: &#39;Professional Elite&#39;,
      price: 299,
      features: [
        &#39;Everything in Basic&#39;,
        &#39;Real-time AI Advisory&#39;,
        &#39;Custom Investment Strategies&#39;,
        &#39;Priority Support&#39;,
        &#39;Quarterly Consultations&#39;,
      ],
    },
    enterprise: {
      name: &#39;Enterprise Elite&#39;,
      price: &#39;Custom&#39;,
      features: [
        &#39;Everything in Professional&#39;,
        &#39;Dedicated AI Advisor&#39;,
        &#39;Custom AI Models&#39;,
        &#39;24/7 Support&#39;,
        &#39;Weekly Consultations&#39;,
        &#39;Exclusive Investment Opportunities&#39;,
      ],
    } };

  const handleSubscribe = async (planType) => {
    setLoading(true);
    setError(null);

    try {
      const stripe = await stripePromise;

      // Create checkout session
      const response = await fetch(&#39;/api/create-checkout-session&#39;, {
        method: &#39;POST&#39;,
        headers: {
          &#39;Content-Type&#39;: &#39;application/json&#39;,
        },
        body: JSON.stringify({
          plan: planType,
          success_url: `${window.location.origin}/success`,
          cancel_url: `${window.location.origin}/pricing`,
        }),
      });

      const session = await response.json();

      if (session.error) {
        throw new Error(session.error);
      }

      // Redirect to Stripe Checkout
      const result = await stripe.redirectToCheckout({
        sessionId: session.id,
      });

      if (result.error) {
        throw new Error(result.error.message);
      }
    } catch (err) {
      setError(err.message);
      onError?.(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className=&quot;max-w-4xl mx-auto px-4 py-12&quot;>
      <div className=&quot;text-center mb-12&quot;>
        <h2 className=&quot;text-4xl font-bold text-gray-900 mb-4&quot;>Choose Your Elite Plan</h2>
        <p className=&quot;text-xl text-gray-600&quot;>Unlock the power of AI-driven wealth management</p>
      </div>

      <div className=&quot;grid md:grid-cols-3 gap-8&quot;>
        {Object.entries(plans).map(([key, planData]) => (
          <motion.div
            key={key}
            whileHover={{ y: -5 }}
            className=&quot;bg-white rounded-2xl shadow-xl border border-gray-200 p-8 relative&quot;
          >
            {key === &#39;professional&#39; && (
              <div className=&quot;absolute -top-4 left-1/2 transform -translate-x-1/2&quot;>
                <span className=&quot;bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-full text-sm font-semibold&quot;>
                  Most Popular
                </span>
              </div>
            )}

            <div className=&quot;text-center mb-8&quot;>
              <h3 className=&quot;text-2xl font-bold text-gray-900 mb-2&quot;>{planData.name}</h3>
              <div className=&quot;text-4xl font-bold text-gray-900 mb-2&quot;>
                ${planData.price}
                {typeof planData.price === &#39;number&#39; && (
                  <span className=&quot;text-lg text-gray-500&quot;>/month</span>
                )}
              </div>
            </div>

            <ul className=&quot;space-y-4 mb-8&quot;>
              {planData.features.map((feature, index) => (
                <li key={index} className=&quot;flex items-center&quot;>
                  <svg
                    className=&quot;w-5 h-5 text-green-500 mr-3&quot;
                    fill=&quot;currentColor&quot;
                    viewBox=&quot;0 0 20 20&quot;
                  >
                    <path
                      fillRule=&quot;evenodd&quot;
                      d=&quot;M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z&quot;
                      clipRule=&quot;evenodd&quot;
                    />
                  </svg>
                  <span className=&quot;text-gray-700&quot;>{feature}</span>
                </li>
              ))}
            </ul>

            <button
              onClick={() => handleSubscribe(key)}
              disabled={loading}
              className={`w-full py-3 px-6 rounded-lg font-semibold transition-all duration-200 ${
                key === &#39;professional&#39;
                  ? &#39;bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700&#39;
                  : &#39;bg-gray-100 text-gray-900 hover:bg-gray-200&#39;
              } disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              {loading ? &#39;Processing...&#39; : key === &#39;enterprise&#39; ? &#39;Contact Sales&#39; : &#39;Subscribe Now&#39;}
            </button>
          </motion.div>
        ))}
      </div>

      {error && (
        <div className=&quot;mt-8 p-4 bg-red-50 border border-red-200 rounded-lg&quot;>
          <p className=&quot;text-red-600&quot;>{error}</p>
        </div>
      )}

      <div className=&quot;mt-12 text-center&quot;>
        <p className=&quot;text-gray-600&quot;>All plans include a 30-day money-back guarantee</p>
        <p className=&quot;text-sm text-gray-500 mt-2&quot;>Need help choosing? Contact our elite advisors</p>
      </div>
    </div>
  );
};

export default StripePayment;
