import React, { useState } from &#39;react&#39;;
import { motion } from &#39;framer-motion&#39;;
import { CreditCard, Lock, Shield, AlertCircle, Loader2, EyeOff } from &#39;lucide-react&#39;;

const PaymentProcessor = ($2) => {
  const [cardNumber, setCardNumber] = useState(&#39;&#39;);
  const [expiryDate, setExpiryDate] = useState(&#39;&#39;);
  const [cvv, setCvv] = useState(&#39;&#39;);
  const [cardholderName, setCardholderName] = useState(&#39;&#39;);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showCvv, setShowCvv] = useState(false);
  const [errors, setErrors] = useState({});
  const [paymentMethod, setPaymentMethod] = useState(&#39;card&#39;);

  const paymentMethods = [
    { id: &#39;card&#39;, name: &#39;Credit Card&#39;, icon: CreditCard },
    { id: &#39;paypal&#39;, name: &#39;PayPal&#39;, icon: CreditCard },
    { id: &#39;crypto&#39;, name: &#39;Cryptocurrency&#39;, icon: CreditCard },
  ];

  const validateForm = () => {
    const newErrors = {};

    if (!cardNumber.replace(/\s/g, &#39;&#39;).match(/^\d{16}$/)) {
      newErrors.cardNumber = &#39;Please enter a valid 16-digit card number&#39;;
    }

    if (!expiryDate.match(/^(0[1-9]|1[0-2])\/([0-9]{2})$/)) {
      newErrors.expiryDate = &#39;Please enter a valid expiry date (MM/YY)&#39;;
    }

    if (!cvv.match(/^\d{3,4}$/)) {
      newErrors.cvv = &#39;Please enter a valid CVV&#39;;
    }

    if (!cardholderName.trim()) {
      newErrors.cardholderName = &#39;Please enter the cardholder name&#39;;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const formatCardNumber = (value) => {
    const v = value.replace(/\s+/g, &#39;&#39;).replace(/[^0-9]/gi, &#39;&#39;);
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
  };

  const formatExpiryDate = (value) => {
    const v = value.replace(/\s+/g, &#39;&#39;).replace(/[^0-9]/gi, &#39;&#39;);
    if (v.length >= 2) {
      return v.substring(0, 2) + &#39;/&#39; + v.substring(2, 4);
    }
    return v;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsProcessing(true);
    setErrors({});

    try {
      // Simulate payment processing
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Simulate success (90% success rate)
      if (Math.random() > 0.1) {
        onSuccess &&
          onSuccess({
            transactionId: &#39;txn_&#39; + Math.random().toString(36).substr(2, 9),
            amount,
            currency,
            timestamp: new Date().toISOString(),
          });
      } else {
        throw new Error(&#39;Payment failed. Please try again.&#39;);
      }
    } catch (error) {
      setErrors({ general: error.message });
      onError && onError(error);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleCancel = () => {
    onCancel && onCancel();
  };

  return (
    <div className=&quot;max-w-md mx-auto bg-white rounded-xl shadow-lg overflow-hidden&quot;>
      {/* Header */}
      <div className=&quot;bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-4&quot;>
        <div className=&quot;flex items-center justify-between&quot;>
          <h2 className=&quot;text-xl font-bold text-white&quot;>Secure Payment</h2>
          <div className=&quot;flex items-center space-x-2&quot;>
            <Lock className=&quot;w-5 h-5 text-white/80&quot; />
            <Shield className=&quot;w-5 h-5 text-white/80&quot; />
          </div>
        </div>
        <p className=&quot;text-white/80 text-sm mt-1&quot;>
          Your payment information is encrypted and secure
        </p>
      </div>

      {/* Payment Method Selection */}
      <div className=&quot;p-6 border-b border-gray-100&quot;>
        <h3 className=&quot;text-lg font-semibold text-gray-800 mb-4&quot;>Payment Method</h3>
        <div className=&quot;space-y-2&quot;>
          {paymentMethods.map((method) => {
            const Icon = method.icon;
            return (
              <motion.button
                key={method.id}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setPaymentMethod(method.id)}
                className={`w-full flex items-center space-x-3 p-3 rounded-lg border-2 transition-all duration-200 ${
                  paymentMethod === method.id
                    ? &#39;border-blue-500 bg-blue-50&#39;
                    : &#39;border-gray-200 hover:border-gray-300&#39;
                }`}
              >
                <Icon
                  className={`w-5 h-5 ${
                    paymentMethod === method.id ? &#39;text-blue-500&#39; : &#39;text-gray-400&#39;
                  }`}
                />
                <span
                  className={`font-medium ${
                    paymentMethod === method.id ? &#39;text-blue-600&#39; : &#39;text-gray-700&#39;
                  }`}
                >
                  {method.name}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Payment Form */}
      <form onSubmit={handleSubmit} className=&quot;p-6&quot;>
        {paymentMethod === &#39;card&#39; && showCardDetails && (
          <div className=&quot;space-y-4&quot;>
            {/* Card Number */}
            <div>
              <label className=&quot;block text-sm font-medium text-gray-700 mb-2&quot;>Card Number</label>
              <div className=&quot;relative&quot;>
                <input
                  type=&quot;text&quot;
                  value={cardNumber}
                  onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                  placeholder=&quot;1234 5678 9012 3456&quot;
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    errors.cardNumber ? &#39;border-red-500&#39; : &#39;border-gray-300&#39;
                  }`}
                  maxLength=&quot;19&quot;
                />
                <CreditCard className=&quot;absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400&quot; />
              </div>
              {errors.cardNumber && (
                <p className=&quot;text-red-500 text-sm mt-1 flex items-center&quot;>
                  <AlertCircle className=&quot;w-4 h-4 mr-1&quot; />
                  {errors.cardNumber}
                </p>
              )}
            </div>

            {/* Cardholder Name */}
            <div>
              <label className=&quot;block text-sm font-medium text-gray-700 mb-2&quot;>
                Cardholder Name
              </label>
              <input
                type=&quot;text&quot;
                value={cardholderName}
                onChange={(e) => setCardholderName(e.target.value)}
                placeholder=&quot;John Doe&quot;
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                  errors.cardholderName ? &#39;border-red-500&#39; : &#39;border-gray-300&#39;
                }`}
              />
              {errors.cardholderName && (
                <p className=&quot;text-red-500 text-sm mt-1 flex items-center&quot;>
                  <AlertCircle className=&quot;w-4 h-4 mr-1&quot; />
                  {errors.cardholderName}
                </p>
              )}
            </div>

            {/* Expiry and CVV */}
            <div className=&quot;grid grid-cols-2 gap-4&quot;>
              <div>
                <label className=&quot;block text-sm font-medium text-gray-700 mb-2&quot;>Expiry Date</label>
                <input
                  type=&quot;text&quot;
                  value={expiryDate}
                  onChange={(e) => setExpiryDate(formatExpiryDate(e.target.value))}
                  placeholder=&quot;MM/YY&quot;
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    errors.expiryDate ? &#39;border-red-500&#39; : &#39;border-gray-300&#39;
                  }`}
                  maxLength=&quot;5&quot;
                />
                {errors.expiryDate && (
                  <p className=&quot;text-red-500 text-sm mt-1 flex items-center&quot;>
                    <AlertCircle className=&quot;w-4 h-4 mr-1&quot; />
                    {errors.expiryDate}
                  </p>
                )}
              </div>

              <div>
                <label className=&quot;block text-sm font-medium text-gray-700 mb-2&quot;>CVV</label>
                <div className=&quot;relative&quot;>
                  <input
                    type={showCvv ? &#39;text&#39; : &#39;password&#39;}
                    value={cvv}
                    onChange={(e) => setCvv(e.target.value.replace(/\D/g, &#39;&#39;))}
                    placeholder=&quot;123&quot;
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                      errors.cvv ? &#39;border-red-500&#39; : &#39;border-gray-300&#39;
                    }`}
                    maxLength=&quot;4&quot;
                  />
                  <button
                    type=&quot;button&quot;
                    onClick={() => setShowCvv(!showCvv)}
                    className=&quot;absolute right-3 top-1/2 transform -translate-y-1/2&quot;
                  >
                    {showCvv ? (
                      <EyeOff className=&quot;w-5 h-5 text-gray-400&quot; />
                    ) : (
                      <Eye className=&quot;w-5 h-5 text-gray-400&quot; />
                    )}
                  </button>
                </div>
                {errors.cvv && (
                  <p className=&quot;text-red-500 text-sm mt-1 flex items-center&quot;>
                    <AlertCircle className=&quot;w-4 h-4 mr-1&quot; />
                    {errors.cvv}
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Amount Display */}
        <div className=&quot;mt-6 p-4 bg-gray-50 rounded-lg&quot;>
          <div className=&quot;flex justify-between items-center&quot;>
            <span className=&quot;text-gray-600&quot;>Total Amount:</span>
            <span className=&quot;text-2xl font-bold text-gray-800&quot;>
              {currency} {amount.toFixed(2)}
            </span>
          </div>
        </div>

        {/* General Error */}
        {errors.general && (
          <div className=&quot;mt-4 p-3 bg-red-50 border border-red-200 rounded-lg&quot;>
            <p className=&quot;text-red-600 text-sm flex items-center&quot;>
              <AlertCircle className=&quot;w-4 h-4 mr-2&quot; />
              {errors.general}
            </p>
          </div>
        )}

        {/* Security Info */}
        {showSecurityInfo && (
          <div className=&quot;mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg&quot;>
            <div className=&quot;flex items-start space-x-2&quot;>
              <Shield className=&quot;w-5 h-5 text-blue-500 mt-0.5&quot; />
              <div>
                <p className=&quot;text-blue-800 text-sm font-medium&quot;>Secure Payment</p>
                <p className=&quot;text-blue-600 text-xs&quot;>
                  Your payment is protected by SSL encryption and PCI DSS compliance
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className=&quot;mt-6 space-y-3&quot;>
          <motion.button
            type=&quot;submit&quot;
            disabled={isProcessing}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className=&quot;w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-4 rounded-lg font-medium hover:shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center&quot;
          >
            {isProcessing ? (
              <>
                <Loader2 className=&quot;w-5 h-5 mr-2 animate-spin&quot; />
                Processing...
              </>
            ) : (
              <>
                <Lock className=&quot;w-5 h-5 mr-2&quot; />
                Pay {currency} {amount.toFixed(2)}
              </>
            )}
          </motion.button>

          <motion.button
            type=&quot;button&quot;
            onClick={handleCancel}
            disabled={isProcessing}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className=&quot;w-full border border-gray-300 text-gray-700 py-3 px-4 rounded-lg font-medium hover:bg-gray-50 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed&quot;
          >
            Cancel
          </motion.button>
        </div>
      </form>
    </div>
  );
};

export default PaymentProcessor;
