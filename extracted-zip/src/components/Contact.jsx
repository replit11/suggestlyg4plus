import React, { useState } from &#39;react&#39;;
import { motion } from &#39;framer-motion&#39;;
import { useInView } from &#39;react-intersection-observer&#39;;
import { Mail, Phone, Shield, Send, CheckCircle, Crown, TrendingUp } from &#39;lucide-react&#39;;
import { useForm } from &#39;react-hook-form&#39;;
import toast from &#39;react-hot-toast&#39;;
import { sendContactEmail } from &#39;../services/emailService&#39;;

const Contact = ($2) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionResult, setSubmissionResult] = useState(null);
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isValid } } = useForm({
    mode: &#39;onChange&#39;,
  });

  const watchedValues = watch();

  const contactMethods = [
    {
      icon: Mail,
      title: &#39;Email Consultation&#39;,
      description: &#39;Direct access to our AI strategists&#39;,
      contact: &#39;tyrone.mitchell76@hotmail.com&#39;,
      response: &#39;Within 2 hours&#39;,
      color: &#39;from-blue-600 to-cyan-500&#39;,
      features: [&#39;24/7 Support&#39;, &#39;Priority Response&#39;, &#39;Custom Solutions&#39;],
    },
    {
      icon: Phone,
      title: &#39;Priority Hotline&#39;,
      description: &#39;24/7 executive support line&#39;,
      contact: &#39;+1 (555) ELITE-AI&#39;,
      response: &#39;Immediate&#39;,
      color: &#39;from-green-600 to-emerald-500&#39;,
      features: [&#39;Direct Access&#39;, &#39;Emergency Support&#39;, &#39;VIP Treatment&#39;],
    },
    {
      icon: Shield,
      title: &#39;Secure Portal&#39;,
      description: &#39;Confidential client portal access&#39;,
      contact: &#39;portal.suggestlyelite.io&#39;,
      response: &#39;Real-time&#39;,
      color: &#39;from-purple-600 to-pink-500&#39;,
      features: [&#39;Bank-Grade Security&#39;, &#39;Real-time Updates&#39;, &#39;Document Sharing&#39;],
    },
  ];

  // Calculate real-time lead score
  const calculateLiveLeadScore = () => {
    let score = 0;

    // Revenue scoring
    const revenueMap = {
      &#39;under-100k&#39;: 10,
      &#39;100k-500k&#39;: 25,
      &#39;500k-1m&#39;: 50,
      &#39;1m-10m&#39;: 75,
      &#39;10m-50m&#39;: 90,
      &#39;50m+&#39;: 100,
    };
    score += revenueMap[watchedValues.revenue] || 0;

    // Priority scoring
    const priorityMap = {
      low: 10,
      medium: 30,
      high: 60,
      urgent: 100,
    };
    score += priorityMap[watchedValues.priority] || 0;

    // Timeline scoring
    const timelineMap = {
      immediate: 100,
      &#39;within-1-month&#39;: 80,
      &#39;within-3-months&#39;: 60,
      &#39;within-6-months&#39;: 40,
      exploring: 20,
    };
    score += timelineMap[watchedValues.timeline] || 0;

    // Inquiry type scoring
    const inquiryMap = {
      &#39;enterprise-ai&#39;: 100,
      &#39;multi-site-hosting&#39;: 90,
      &#39;quantum-computing&#39;: 95,
      &#39;ai-automation&#39;: 85,
      consultation: 70,
      general: 50,
    };
    score += inquiryMap[watchedValues.inquiryType] || 0;

    return Math.min(score, 100);
  };

  const liveLeadScore = calculateLiveLeadScore();

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    setSubmissionResult(null);

    try {
      // Add analytics data
      const enhancedData = {
        ...data,
        source: &#39;website&#39;,
        campaign: &#39;organic&#39;,
        userAgent: navigator.userAgent,
        referrer: document.referrer,
        timestamp: new Date().toISOString(),
      };

      const result = await sendContactEmail(enhancedData);

      setSubmissionResult(result);

      if (result.success) {
        toast.success(&#39;🎯 Elite consultation request submitted successfully!&#39;, {
          duration: 5000,
          icon: &#39;🌟&#39;,
        });

        // Reset form
        reset();

        // Track conversion
        if (window.gtag) {
          window.gtag(&#39;event&#39;, &#39;consultation_request&#39;, {
            event_category: &#39;lead_generation&#39;,
            event_label: data.inquiryType,
            value: liveLeadScore,
          });
        }
      } else {
        toast.error(&#39;Submission failed. Please try again or contact us directly.&#39;);
      }
    } catch (error) {
      toast.error(&#39;An unexpected error occurred. Please try again.&#39;);
    } finally {
      setIsSubmitting(false);
    }
  };

  const getLeadScoreColor = (score) => {
    if (score >= 80) return &#39;text-green-400&#39;;
    if (score >={60} ) return &#39;text-yellow-400&#39;;
    if (score >= 40) return &#39;text-orange-400&#39;;
    return &#39;text-red-400&#39;;
  };

  const getLeadScoreLabel = (score) => {
    if (score >= 80) return &#39;Premium Lead&#39;;
    if (score >={60} ) return &#39;High-Value Lead&#39;;
    if (score >= 40) return &#39;Qualified Lead&#39;;
    return &#39;Basic Lead&#39;;
  };

  return (
    <section id=&quot;contact&quot; className=&quot;py-20 bg-luxury-gradient relative overflow-hidden&quot;>
      {/* Background Effects */}
      <div className=&quot;absolute inset-0 bg-[radial-gradient(1200px_600px_at_50%_50%,rgba(255,215,0,0.05),transparent)]&quot; />

      <div className=&quot;max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10&quot;>
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className=&quot;text-center mb-16&quot;
        >
          <h2 className=&quot;text-5xl md:text-6xl font-display font-bold text-luxury-light mb-6&quot;>
            Elite <span className=&quot;text-luxury-gold&quot;>Consultation</span>
          </h2>
          <p className=&quot;text-xl text-luxury-gray max-w-3xl mx-auto&quot;>
            Connect with our AI strategists for confidential consultations. Every interaction is
            protected by bank-grade security protocols.
          </p>
        </motion.div>

        {/* Contact Methods */}
        <div className=&quot;grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16&quot;>
          {contactMethods.map((method, index) => (
            <motion.div
              key={method.title}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className=&quot;bg-glass backdrop-blur-md border border-luxury-gold/20 rounded-2xl p-8 hover:border-luxury-gold/40 transition-all duration-300 group&quot;
            >
              <div
                className={`w-16 h-16 bg-gradient-to-r ${method.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
              >
                <method.icon className=&quot;w-8 h-8 text-white&quot; />
              </div>
              <h3 className=&quot;text-2xl font-display font-bold text-luxury-light mb-2&quot;>
                {method.title}
              </h3>
              <p className=&quot;text-luxury-gray mb-4&quot;>{method.description}</p>
              <div className=&quot;space-y-2 mb-4&quot;>
                <p className=&quot;text-luxury-gold font-semibold&quot;>{method.contact}</p>
                <p className=&quot;text-luxury-gray text-sm&quot;>Response: {method.response}</p>
              </div>
              <div className=&quot;space-y-1&quot;>
                {method.features.map((feature, idx) => (
                  <div key={idx} className=&quot;flex items-center space-x-2 text-sm text-luxury-gray&quot;>
                    <CheckCircle className=&quot;w-4 h-4 text-green-400&quot; />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Lead Score Indicator */}
        {Object.keys(watchedValues).length > 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className=&quot;max-w-md mx-auto mb-8&quot;
          >
            <div className=&quot;bg-glass backdrop-blur-md border border-luxury-gold/20 rounded-2xl p-6 text-center&quot;>
              <div className=&quot;flex items-center justify-center space-x-2 mb-3&quot;>
                <TrendingUp className=&quot;w-5 h-5 text-luxury-gold&quot; />
                <span className=&quot;text-luxury-gray font-medium&quot;>Lead Score</span>
              </div>
              <div
                className={`text-3xl font-display font-bold ${getLeadScoreColor(liveLeadScore)} mb-2`}
              >
                {liveLeadScore}/100
              </div>
              <div className=&quot;text-sm text-luxury-gray&quot;>{getLeadScoreLabel(liveLeadScore)}</div>
              <div className=&quot;w-full bg-luxury-dark/50 rounded-full h-2 mt-3&quot;>
                <div
                  className={`h-full bg-gradient-to-r from-luxury-gold to-yellow-500 rounded-full transition-all duration-500`}
                  style={{ width: `${liveLeadScore}%` }}
                />
              </div>
            </div>
          </motion.div>
        )}

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className=&quot;max-w-4xl mx-auto&quot;
        >
          <div className=&quot;bg-glass backdrop-blur-md border border-luxury-gold/20 rounded-2xl p-8&quot;>
            <div className=&quot;text-center mb-8&quot;>
              <div className=&quot;w-16 h-16 bg-gradient-to-r from-luxury-gold to-yellow-500 rounded-2xl flex items-center justify-center mx-auto mb-4&quot;>
                <Crown className=&quot;w-8 h-8 text-black&quot; />
              </div>
              <h3 className=&quot;text-3xl font-display font-bold text-luxury-light mb-2&quot;>
                Request Elite Consultation
              </h3>
              <p className=&quot;text-luxury-gray&quot;>
                Complete the form below for a confidential consultation with our AI strategists
              </p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className=&quot;space-y-6&quot;>
              {/* Personal Information */}
              <div className=&quot;grid grid-cols-1 md:grid-cols-2 gap-6&quot;>
                <div>
                  <label className=&quot;block text-luxury-light font-semibold mb-2&quot;>First Name *</label>
                  <input
                    {...register(&#39;firstName&#39;, {
                      required: &#39;First name is required&#39;,
                    })}
                    className=&quot;w-full px-4 py-3 bg-luxury-darker border border-luxury-gold/30 rounded-xl text-luxury-light placeholder-luxury-gray focus:border-luxury-gold focus:outline-none transition-colors&quot;
                    placeholder=&quot;Enter your first name&quot;
                  />
                  {errors.firstName && (
                    <p className=&quot;text-red-400 text-sm mt-1&quot;>{errors.firstName.message}</p>
                  )}
                </div>

                <div>
                  <label className=&quot;block text-luxury-light font-semibold mb-2&quot;>Last Name *</label>
                  <input
                    {...register(&#39;lastName&#39;, {
                      required: &#39;Last name is required&#39;,
                    })}
                    className=&quot;w-full px-4 py-3 bg-luxury-darker border border-luxury-gold/30 rounded-xl text-luxury-light placeholder-luxury-gray focus:border-luxury-gold focus:outline-none transition-colors&quot;
                    placeholder=&quot;Enter your last name&quot;
                  />
                  {errors.lastName && (
                    <p className=&quot;text-red-400 text-sm mt-1&quot;>{errors.lastName.message}</p>
                  )}
                </div>
              </div>

              {/* Contact Information */}
              <div className=&quot;grid grid-cols-1 md:grid-cols-2 gap-6&quot;>
                <div>
                  <label className=&quot;block text-luxury-light font-semibold mb-2&quot;>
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
                    className=&quot;w-full px-4 py-3 bg-luxury-darker border border-luxury-gold/30 rounded-xl text-luxury-light placeholder-luxury-gray focus:border-luxury-gold focus:outline-none transition-colors&quot;
                    placeholder=&quot;your.email@company.com&quot;
                  />
                  {errors.email && (
                    <p className=&quot;text-red-400 text-sm mt-1&quot;>{errors.email.message}</p>
                  )}
                </div>

                <div>
                  <label className=&quot;block text-luxury-light font-semibold mb-2&quot;>
                    Phone Number *
                  </label>
                  <input
                    {...register(&#39;phone&#39;, {
                      required: &#39;Phone number is required&#39;,
                    })}
                    type=&quot;tel&quot;
                    className=&quot;w-full px-4 py-3 bg-luxury-darker border border-luxury-gold/30 rounded-xl text-luxury-light placeholder-luxury-gray focus:border-luxury-gold focus:outline-none transition-colors&quot;
                    placeholder=&quot;+1 (555) 123-4567&quot;
                  />
                  {errors.phone && (
                    <p className=&quot;text-red-400 text-sm mt-1&quot;>{errors.phone.message}</p>
                  )}
                </div>
              </div>

              {/* Company Information */}
              <div className=&quot;grid grid-cols-1 md:grid-cols-2 gap-6&quot;>
                <div>
                  <label className=&quot;block text-luxury-light font-semibold mb-2&quot;>
                    Company Name *
                  </label>
                  <input
                    {...register(&#39;company&#39;, {
                      required: &#39;Company name is required&#39;,
                    })}
                    className=&quot;w-full px-4 py-3 bg-luxury-darker border border-luxury-gold/30 rounded-xl text-luxury-light placeholder-luxury-gray focus:border-luxury-gold focus:outline-none transition-colors&quot;
                    placeholder=&quot;Your Company Inc.&quot;
                  />
                  {errors.company && (
                    <p className=&quot;text-red-400 text-sm mt-1&quot;>{errors.company.message}</p>
                  )}
                </div>

                <div>
                  <label className=&quot;block text-luxury-light font-semibold mb-2&quot;>
                    Position/Title *
                  </label>
                  <input
                    {...register(&#39;position&#39;, {
                      required: &#39;Position is required&#39;,
                    })}
                    className=&quot;w-full px-4 py-3 bg-luxury-darker border border-luxury-gold/30 rounded-xl text-luxury-light placeholder-luxury-gray focus:border-luxury-gold focus:outline-none transition-colors&quot;
                    placeholder=&quot;CEO, CTO, Director, etc.&quot;
                  />
                  {errors.position && (
                    <p className=&quot;text-red-400 text-sm mt-1&quot;>{errors.position.message}</p>
                  )}
                </div>
              </div>

              {/* Business Information */}
              <div className=&quot;grid grid-cols-1 md:grid-cols-3 gap-6&quot;>
                <div>
                  <label className=&quot;block text-luxury-light font-semibold mb-2&quot;>
                    Annual Revenue *
                  </label>
                  <select
                    {...register(&#39;revenue&#39;, {
                      required: &#39;Revenue range is required&#39;,
                    })}
                    className=&quot;w-full px-4 py-3 bg-luxury-darker border border-luxury-gold/30 rounded-xl text-luxury-light focus:border-luxury-gold focus:outline-none transition-colors&quot;
                  >
                    <option value=&quot;&quot;>Select revenue range</option>
                    <option value=&quot;under-100k&quot;>Under $100K</option>
                    <option value=&quot;100k-500k&quot;>$100K - $500K</option>
                    <option value=&quot;500k-1m&quot;>$500K - $1M</option>
                    <option value=&quot;1m-10m&quot;>$1M - $10M</option>
                    <option value=&quot;10m-50m&quot;>$10M - $50M</option>
                    <option value=&quot;50m+&quot;>$50M+</option>
                  </select>
                  {errors.revenue && (
                    <p className=&quot;text-red-400 text-sm mt-1&quot;>{errors.revenue.message}</p>
                  )}
                </div>

                <div>
                  <label className=&quot;block text-luxury-light font-semibold mb-2&quot;>
                    Inquiry Type *
                  </label>
                  <select
                    {...register(&#39;inquiryType&#39;, {
                      required: &#39;Inquiry type is required&#39;,
                    })}
                    className=&quot;w-full px-4 py-3 bg-luxury-darker border border-luxury-gold/30 rounded-xl text-luxury-light focus:border-luxury-gold focus:outline-none transition-colors&quot;
                  >
                    <option value=&quot;&quot;>Select inquiry type</option>
                    <option value=&quot;enterprise-ai&quot;>Enterprise AI Solutions</option>
                    <option value=&quot;multi-site-hosting&quot;>Multi-Site Hosting</option>
                    <option value=&quot;quantum-computing&quot;>Quantum Computing</option>
                    <option value=&quot;ai-automation&quot;>AI Automation</option>
                    <option value=&quot;consultation&quot;>General Consultation</option>
                    <option value=&quot;general&quot;>Other</option>
                  </select>
                  {errors.inquiryType && (
                    <p className=&quot;text-red-400 text-sm mt-1&quot;>{errors.inquiryType.message}</p>
                  )}
                </div>

                <div>
                  <label className=&quot;block text-luxury-light font-semibold mb-2&quot;>
                    Priority Level *
                  </label>
                  <select
                    {...register(&#39;priority&#39;, {
                      required: &#39;Priority level is required&#39;,
                    })}
                    className=&quot;w-full px-4 py-3 bg-luxury-darker border border-luxury-gold/30 rounded-xl text-luxury-light focus:border-luxury-gold focus:outline-none transition-colors&quot;
                  >
                    <option value=&quot;&quot;>Select priority</option>
                    <option value=&quot;urgent&quot;>Urgent (Same day)</option>
                    <option value=&quot;high&quot;>High (Within 24 hours)</option>
                    <option value=&quot;medium&quot;>Medium (Within 48 hours)</option>
                    <option value=&quot;low&quot;>Low (Within 1 week)</option>
                  </select>
                  {errors.priority && (
                    <p className=&quot;text-red-400 text-sm mt-1&quot;>{errors.priority.message}</p>
                  )}
                </div>
              </div>

              <div>
                <label className=&quot;block text-luxury-light font-semibold mb-2&quot;>Timeline *</label>
                <select
                  {...register(&#39;timeline&#39;, {
                    required: &#39;Timeline is required&#39;,
                  })}
                  className=&quot;w-full px-4 py-3 bg-luxury-darker border border-luxury-gold/30 rounded-xl text-luxury-light focus:border-luxury-gold focus:outline-none transition-colors&quot;
                >
                  <option value=&quot;&quot;>Select timeline</option>
                  <option value=&quot;immediate&quot;>Immediate (This week)</option>
                  <option value=&quot;within-1-month&quot;>Within 1 month</option>
                  <option value=&quot;within-3-months&quot;>Within 3 months</option>
                  <option value=&quot;within-6-months&quot;>Within 6 months</option>
                  <option value=&quot;exploring&quot;>Just exploring options</option>
                </select>
                {errors.timeline && (
                  <p className=&quot;text-red-400 text-sm mt-1&quot;>{errors.timeline.message}</p>
                )}
              </div>

              {/* Requirements */}
              <div>
                <label className=&quot;block text-luxury-light font-semibold mb-2&quot;>
                  Business Requirements *
                </label>
                <textarea
                  {...register(&#39;requirements&#39;, {
                    required: &#39;Business requirements are required&#39;,
                    minLength: {
                      value: 20,
                      message: &#39;Please provide at least 20 characters&#39;,
                    } })}
                  rows={4}
                  className=&quot;w-full px-4 py-3 bg-luxury-darker border border-luxury-gold/30 rounded-xl text-luxury-light placeholder-luxury-gray focus:border-luxury-gold focus:outline-none transition-colors resize-none&quot;
                  placeholder=&quot;Describe your business requirements, challenges, and goals...&quot;
                />
                {errors.requirements && (
                  <p className=&quot;text-red-400 text-sm mt-1&quot;>{errors.requirements.message}</p>
                )}
              </div>

              {/* Additional Information */}
              <div>
                <label className=&quot;block text-luxury-light font-semibold mb-2&quot;>
                  Additional Information
                </label>
                <textarea
                  {...register(&#39;additionalInfo&#39;)}
                  rows={3}
                  className=&quot;w-full px-4 py-3 bg-luxury-darker border border-luxury-gold/30 rounded-xl text-luxury-light placeholder-luxury-gray focus:border-luxury-gold focus:outline-none transition-colors resize-none&quot;
                  placeholder=&quot;Any additional information, specific questions, or special requirements...&quot;
                />
              </div>

              {/* Marketing Opt-in */}
              <div className=&quot;flex items-center space-x-3&quot;>
                <input
                  {...register(&#39;marketing&#39;)}
                  type=&quot;checkbox&quot;
                  id=&quot;marketing&quot;
                  className=&quot;w-5 h-5 text-luxury-gold bg-luxury-darker border-luxury-gold/30 rounded focus:ring-luxury-gold focus:ring-2&quot;
                />
                <label htmlFor=&quot;marketing&quot; className=&quot;text-luxury-gray text-sm&quot;>
                  I would like to receive updates about SUGGESTLY ELITE services and industry
                  insights
                </label>
              </div>

              {/* Submit Button */}
              <div className=&quot;text-center&quot;>
                <button
                  type=&quot;submit&quot;
                  disabled={isSubmitting || !isValid}
                  className={`px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 flex items-center justify-center space-x-2 mx-auto ${
                    isSubmitting || !isValid
                      ? &#39;bg-gray-600 text-gray-400 cursor-not-allowed&#39;
                      : &#39;bg-gradient-to-r from-luxury-gold to-yellow-500 text-black hover:scale-105 hover:shadow-xl&#39;
                  }`}
                >
                  {isSubmitting ? (
                    <>
                      <div className=&quot;w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin&quot; />
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <>
                      <Send className=&quot;w-5 h-5&quot; />
                      <span>Submit Elite Consultation Request</span>
                    </>
                  )}
                </button>
              </div>
            </form>

            {/* Submission Result */}
            {submissionResult && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className=&quot;mt-8 p-6 bg-green-500/10 border border-green-500/30 rounded-xl&quot;
              >
                <div className=&quot;flex items-center space-x-3 mb-4&quot;>
                  <CheckCircle className=&quot;w-6 h-6 text-green-400&quot; />
                  <h4 className=&quot;text-lg font-semibold text-luxury-light&quot;>
                    Request Submitted Successfully!
                  </h4>
                </div>
                <div className=&quot;space-y-2 text-sm text-luxury-gray&quot;>
                  <p>
                    <strong>Lead ID:</strong> {submissionResult.leadId}
                  </p>
                  <p>
                    <strong>Lead Score:</strong> {submissionResult.leadScore}
                    /100
                  </p>
                  <div className=&quot;mt-4&quot;>
                    <p className=&quot;font-semibold text-luxury-light mb-2&quot;>Next Steps:</p>
                    <ul className=&quot;space-y-1&quot;>
                      {submissionResult.nextSteps?.map((step, index) => (
                        <li key={index} className=&quot;flex items-center space-x-2&quot;>
                          <div className=&quot;w-2 h-2 bg-luxury-gold rounded-full&quot; />
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
