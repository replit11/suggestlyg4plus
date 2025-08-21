import React, { useState } from &#39;react&#39;;
import { motion, AnimatePresence } from &#39;framer-motion&#39;;
import { X, Mail, Phone, Building, User, MessageSquare, Send, Crown } from &#39;lucide-react&#39;;
import { useForm } from &#39;react-hook-form&#39;;
import toast from &#39;react-hot-toast&#39;;

const ConsultationModal = ($2) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors } } = useForm();

  if (!isOpen) return null;

  const onSubmit = async (data) => {
    setIsSubmitting(true);

    try {
      // Create email content
      const subject = `🌟 SUGGESTLY ELITE Consultation Request - ${plan?.title || &#39;Custom Solution&#39;}`;
      const body = `
🎯 NEW ELITE CONSULTATION REQUEST

PLAN DETAILS:
• Plan: ${plan?.title || &#39;Custom Solution&#39;}
• Price: ${plan?.price || &#39;Custom Pricing&#39;}

CONTACT INFORMATION:
• Name: ${data.firstName} ${data.lastName}
• Email: ${data.email}
• Phone: ${data.phone}
• Company: ${data.company}
• Position: ${data.position}
• Annual Revenue: ${data.revenue}

BUSINESS REQUIREMENTS:
${data.requirements}

MARKETING OPT-IN: ${data.marketing ? &#39;Yes&#39; : &#39;No&#39;}

---
SUGGESTLY ELITE - Advanced AI Platform
Contact: tyrone.mitchell76@hotmail.com
      `;

      // Create mailto link
      const mailtoLink = `mailto:tyrone.mitchell76@hotmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

      // Open email client
      window.open(mailtoLink);

      // Show success message
      toast.success(
        &#39;🎉 Consultation request submitted! Our AI strategists will contact you within 24 hours.&#39;
      );

      // Reset form and close modal
      reset();
      onClose();
    } catch (error) {
      toast.error(&#39;Failed to submit request. Please try again.&#39;);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className=&quot;fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4&quot;
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          transition={{ type: &#39;spring&#39;, damping: 25, stiffness: 300 }}
          className=&quot;bg-luxury-darker border border-luxury-gold/30 rounded-2xl shadow-luxury max-w-2xl w-full max-h-[90vh] overflow-y-auto&quot;
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className=&quot;relative p-8 border-b border-luxury-gold/20&quot;>
            <button
              onClick={onClose}
              className=&quot;absolute top-6 right-6 text-luxury-gray hover:text-luxury-gold transition-colors&quot;
            >
              <X className=&quot;w-6 h-6&quot; />
            </button>

            <div className=&quot;text-center&quot;>
              <div className=&quot;w-16 h-16 bg-gradient-to-r from-luxury-gold to-yellow-500 rounded-xl flex items-center justify-center mx-auto mb-4&quot;>
                <Crown className=&quot;w-8 h-8 text-black&quot; />
              </div>
              <h2 className=&quot;text-3xl font-display font-bold text-luxury-gold mb-2&quot;>
                Request Elite Consultation
              </h2>
              <p className=&quot;text-luxury-gray&quot;>
                Interested in the{&#39; &#39;}
                <span className=&quot;font-bold text-luxury-gold&quot;>
                  {plan?.title || &#39;Custom Solution&#39;}
                </span>{&#39; &#39;}
                plan? Our AI strategists will contact you within 24 hours.
              </p>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className=&quot;p-8 space-y-6&quot;>
            {/* Name Fields */}
            <div className=&quot;grid grid-cols-1 md:grid-cols-2 gap-4&quot;>
              <div>
                <label className=&quot;block text-luxury-gray text-sm font-medium mb-2&quot;>
                  <User className=&quot;w-4 h-4 inline mr-2&quot; />
                  First Name *
                </label>
                <input
                  {...register(&#39;firstName&#39;, { required: &#39;First name is required&#39; })}
                  className=&quot;w-full px-4 py-3 bg-luxury-dark border border-luxury-gold/20 rounded-lg text-luxury-light placeholder-luxury-gray focus:outline-none focus:border-luxury-gold/50 transition-colors&quot;
                  placeholder=&quot;Enter your first name&quot;
                />
                {errors.firstName && (
                  <p className=&quot;text-red-400 text-sm mt-1&quot;>{errors.firstName.message}</p>
                )}
              </div>

              <div>
                <label className=&quot;block text-luxury-gray text-sm font-medium mb-2&quot;>
                  <User className=&quot;w-4 h-4 inline mr-2&quot; />
                  Last Name *
                </label>
                <input
                  {...register(&#39;lastName&#39;, { required: &#39;Last name is required&#39; })}
                  className=&quot;w-full px-4 py-3 bg-luxury-dark border border-luxury-gold/20 rounded-lg text-luxury-light placeholder-luxury-gray focus:outline-none focus:border-luxury-gold/50 transition-colors&quot;
                  placeholder=&quot;Enter your last name&quot;
                />
                {errors.lastName && (
                  <p className=&quot;text-red-400 text-sm mt-1&quot;>{errors.lastName.message}</p>
                )}
              </div>
            </div>

            {/* Contact Fields */}
            <div className=&quot;grid grid-cols-1 md:grid-cols-2 gap-4&quot;>
              <div>
                <label className=&quot;block text-luxury-gray text-sm font-medium mb-2&quot;>
                  <Mail className=&quot;w-4 h-4 inline mr-2&quot; />
                  Email Address *
                </label>
                <input
                  {...register(&#39;email&#39;, {
                    required: &#39;Email is required&#39;,
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: &#39;Invalid email address&#39;,
                    } })}
                  type=&quot;email&quot;
                  className=&quot;w-full px-4 py-3 bg-luxury-dark border border-luxury-gold/20 rounded-lg text-luxury-light placeholder-luxury-gray focus:outline-none focus:border-luxury-gold/50 transition-colors&quot;
                  placeholder=&quot;Enter your email address&quot;
                />
                {errors.email && (
                  <p className=&quot;text-red-400 text-sm mt-1&quot;>{errors.email.message}</p>
                )}
              </div>

              <div>
                <label className=&quot;block text-luxury-gray text-sm font-medium mb-2&quot;>
                  <Phone className=&quot;w-4 h-4 inline mr-2&quot; />
                  Phone Number *
                </label>
                <input
                  {...register(&#39;phone&#39;, { required: &#39;Phone number is required&#39; })}
                  type=&quot;tel&quot;
                  className=&quot;w-full px-4 py-3 bg-luxury-dark border border-luxury-gold/20 rounded-lg text-luxury-light placeholder-luxury-gray focus:outline-none focus:border-luxury-gold/50 transition-colors&quot;
                  placeholder=&quot;Enter your phone number&quot;
                />
                {errors.phone && (
                  <p className=&quot;text-red-400 text-sm mt-1&quot;>{errors.phone.message}</p>
                )}
              </div>
            </div>

            {/* Company Fields */}
            <div className=&quot;grid grid-cols-1 md:grid-cols-2 gap-4&quot;>
              <div>
                <label className=&quot;block text-luxury-gray text-sm font-medium mb-2&quot;>
                  <Building className=&quot;w-4 h-4 inline mr-2&quot; />
                  Company Name *
                </label>
                <input
                  {...register(&#39;company&#39;, { required: &#39;Company name is required&#39; })}
                  className=&quot;w-full px-4 py-3 bg-luxury-dark border border-luxury-gold/20 rounded-lg text-luxury-light placeholder-luxury-gray focus:outline-none focus:border-luxury-gold/50 transition-colors&quot;
                  placeholder=&quot;Enter your company name&quot;
                />
                {errors.company && (
                  <p className=&quot;text-red-400 text-sm mt-1&quot;>{errors.company.message}</p>
                )}
              </div>

              <div>
                <label className=&quot;block text-luxury-gray text-sm font-medium mb-2&quot;>
                  <User className=&quot;w-4 h-4 inline mr-2&quot; />
                  Position *
                </label>
                <input
                  {...register(&#39;position&#39;, { required: &#39;Position is required&#39; })}
                  className=&quot;w-full px-4 py-3 bg-luxury-dark border border-luxury-gold/20 rounded-lg text-luxury-light placeholder-luxury-gray focus:outline-none focus:border-luxury-gold/50 transition-colors&quot;
                  placeholder=&quot;Enter your position&quot;
                />
                {errors.position && (
                  <p className=&quot;text-red-400 text-sm mt-1&quot;>{errors.position.message}</p>
                )}
              </div>
            </div>

            {/* Revenue */}
            <div>
              <label className=&quot;block text-luxury-gray text-sm font-medium mb-2&quot;>
                Annual Revenue *
              </label>
              <select
                {...register(&#39;revenue&#39;, { required: &#39;Revenue range is required&#39; })}
                className=&quot;w-full px-4 py-3 bg-luxury-dark border border-luxury-gold/20 rounded-lg text-luxury-light focus:outline-none focus:border-luxury-gold/50 transition-colors&quot;
              >
                <option value=&quot;&quot;>Select Revenue Range</option>
                <option value=&quot;Under $1M&quot;>Under $1M</option>
                <option value=&quot;$1M - $10M&quot;>$1M - $10M</option>
                <option value=&quot;$10M - $50M&quot;>$10M - $50M</option>
                <option value=&quot;$50M - $100M&quot;>$50M - $100M</option>
                <option value=&quot;$100M - $500M&quot;>$100M - $500M</option>
                <option value=&quot;$500M - $1B&quot;>$500M - $1B</option>
                <option value=&quot;Over $1B&quot;>Over $1B</option>
              </select>
              {errors.revenue && (
                <p className=&quot;text-red-400 text-sm mt-1&quot;>{errors.revenue.message}</p>
              )}
            </div>

            {/* Requirements */}
            <div>
              <label className=&quot;block text-luxury-gray text-sm font-medium mb-2&quot;>
                <MessageSquare className=&quot;w-4 h-4 inline mr-2&quot; />
                Business Requirements *
              </label>
              <textarea
                {...register(&#39;requirements&#39;, { required: &#39;Business requirements are required&#39; })}
                rows={4}
                className=&quot;w-full px-4 py-3 bg-luxury-dark border border-luxury-gold/20 rounded-lg text-luxury-light placeholder-luxury-gray focus:outline-none focus:border-luxury-gold/50 transition-colors resize-none&quot;
                placeholder=&quot;Describe your AI transformation goals and specific requirements...&quot;
              />
              {errors.requirements && (
                <p className=&quot;text-red-400 text-sm mt-1&quot;>{errors.requirements.message}</p>
              )}
            </div>

            {/* Checkboxes */}
            <div className=&quot;space-y-3&quot;>
              <label className=&quot;flex items-start space-x-3 cursor-pointer&quot;>
                <input
                  {...register(&#39;terms&#39;, { required: &#39;You must agree to the terms&#39; })}
                  type=&quot;checkbox&quot;
                  className=&quot;mt-1 w-4 h-4 text-luxury-gold bg-luxury-dark border-luxury-gold/20 rounded focus:ring-luxury-gold/50&quot;
                />
                <span className=&quot;text-luxury-gray text-sm&quot;>
                  I agree to the{&#39; &#39;}
                  <span className=&quot;text-luxury-gold hover:underline cursor-pointer&quot;>
                    Terms of Service
                  </span>{&#39; &#39;}
                  and{&#39; &#39;}
                  <span className=&quot;text-luxury-gold hover:underline cursor-pointer&quot;>
                    Privacy Policy
                  </span>{&#39; &#39;}
                  *
                </span>
              </label>
              {errors.terms && <p className=&quot;text-red-400 text-sm&quot;>{errors.terms.message}</p>}

              <label className=&quot;flex items-start space-x-3 cursor-pointer&quot;>
                <input
                  {...register(&#39;marketing&#39;)}
                  type=&quot;checkbox&quot;
                  className=&quot;mt-1 w-4 h-4 text-luxury-gold bg-luxury-dark border-luxury-gold/20 rounded focus:ring-luxury-gold/50&quot;
                />
                <span className=&quot;text-luxury-gray text-sm&quot;>
                  I would like to receive updates about new AI features and exclusive offers
                </span>
              </label>
            </div>

            {/* Submit Button */}
            <button
              type=&quot;submit&quot;
              disabled={isSubmitting}
              className=&quot;w-full bg-gradient-to-r from-luxury-gold to-yellow-500 text-black font-bold py-4 px-6 rounded-xl hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100&quot;
            >
              {isSubmitting ? (
                <span className=&quot;flex items-center justify-center&quot;>
                  <div className=&quot;animate-spin rounded-full h-5 w-5 border-b-2 border-black mr-2&quot;></div>
                  Submitting...
                </span>
              ) : (
                <span className=&quot;flex items-center justify-center&quot;>
                  <Send className=&quot;w-5 h-5 mr-2&quot; />
                  Submit Consultation Request
                </span>
              )}
            </button>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default ConsultationModal;
