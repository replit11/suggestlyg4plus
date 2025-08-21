import React, { useState } from &#39;react&#39;;
import { motion, AnimatePresence } from &#39;framer-motion&#39;;
import { X, Mail, User, Building, Phone, Globe, Shield, CheckCircle } from &#39;lucide-react&#39;;
import { sendTrialSignupEmail, sendTrialCredentialsEmail } from &#39;../services/emailService&#39;;

const TrialSignupModal = ($2) => {
  const [formData, setFormData] = useState({
    firstName: &#39;&#39;,
    lastName: &#39;&#39;,
    email: &#39;&#39;,
    company: &#39;&#39;,
    phone: &#39;&#39;,
    website: &#39;&#39;,
    industry: &#39;&#39;,
    companySize: &#39;&#39;,
    useCase: &#39;&#39;,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [step, setStep] = useState(1);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Send trial signup email
      const signupResult = await sendTrialSignupEmail(formData);

      if (signupResult.success) {
        // Send trial credentials email
        const credentialsResult = await sendTrialCredentialsEmail(
          formData.email,
          signupResult.credentials
        );

        if (credentialsResult.success) {
          // Call the onSubmit prop with form data
          if (onSubmit) {
            onSubmit(formData);
          }

          // Show success and close modal
          setStep(3);
          setTimeout(() => {
            onClose();
            setStep(1);
            setFormData({
              firstName: &#39;&#39;,
              lastName: &#39;&#39;,
              email: &#39;&#39;,
              company: &#39;&#39;,
              phone: &#39;&#39;,
              website: &#39;&#39;,
              industry: &#39;&#39;,
              companySize: &#39;&#39;,
              useCase: &#39;&#39;,
            });
          }, 3000);
        } else {
          throw new Error(&#39;Failed to send trial credentials&#39;);
        }
      } else {
        throw new Error(&#39;Failed to process trial signup&#39;);
      }
    } catch (error) {
      // You could show an error message to the user here
    } finally {
      setIsSubmitting(false);
    }
  };

  const nextStep = () => {
    if (step === 1 && formData.firstName && formData.lastName && formData.email) {
      setStep(2);
    }
  };

  const prevStep = () => {
    setStep(step - 1);
  };

  const isStep1Valid = formData.firstName && formData.lastName && formData.email;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className=&quot;fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4&quot;
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className=&quot;bg-luxury-darker border border-luxury-gold/20 rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto&quot;
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className=&quot;flex items-center justify-between mb-8&quot;>
              <div className=&quot;flex items-center space-x-3&quot;>
                <div className=&quot;w-12 h-12 bg-gradient-to-r from-luxury-gold to-yellow-500 rounded-xl flex items-center justify-center&quot;>
                  <Shield className=&quot;w-6 h-6 text-black&quot; />
                </div>
                <div>
                  <h2 className=&quot;text-2xl font-display font-bold text-luxury-light&quot;>
                    Start Your Free Trial
                  </h2>
                  <p className=&quot;text-luxury-gray text-sm&quot;>
                    No credit card required • 7-day full access
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                className=&quot;text-luxury-gray hover:text-luxury-gold transition-colors duration-300&quot;
              >
                <X className=&quot;w-6 h-6&quot; />
              </button>
            </div>

            {/* Progress Steps */}
            <div className=&quot;flex items-center justify-center mb-8&quot;>
              <div className=&quot;flex items-center space-x-4&quot;>
                <div
                  className={`flex items-center space-x-2 ${step >= 1 ? &#39;text-luxury-gold&#39; : &#39;text-luxury-gray&#39;}`}
                >
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                      step >= 1 ? &#39;bg-luxury-gold text-black&#39; : &#39;bg-luxury-gray/20 text-luxury-gray&#39;
                    }`}
                  >
                    1
                  </div>
                  <span className=&quot;text-sm font-medium&quot;>Basic Info</span>
                </div>
                <div
                  className={`w-8 h-1 ${step >= 2 ? &#39;bg-luxury-gold&#39; : &#39;bg-luxury-gray/20&#39;}`}
                ></div>
                <div
                  className={`flex items-center space-x-2 ${step >= 2 ? &#39;text-luxury-gold&#39; : &#39;text-luxury-gray&#39;}`}
                >
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                      step >= 2 ? &#39;bg-luxury-gold text-black&#39; : &#39;bg-luxury-gray/20 text-luxury-gray&#39;
                    }`}
                  >
                    2
                  </div>
                  <span className=&quot;text-sm font-medium&quot;>Company Details</span>
                </div>
              </div>
            </div>

            {/* Step 1: Basic Information */}
            {step === 1 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className=&quot;space-y-6&quot;
              >
                <div>
                  <h3 className=&quot;text-xl font-display font-bold text-luxury-light mb-2&quot;>
                    Tell us about yourself
                  </h3>
                  <p className=&quot;text-luxury-gray&quot;>
                    We&#39;ll use this information to personalize your trial experience.
                  </p>
                </div>

                <div className=&quot;grid grid-cols-1 md:grid-cols-2 gap-4&quot;>
                  <div>
                    <label className=&quot;block text-luxury-light font-medium mb-2&quot;>First Name *</label>
                    <input
                      type=&quot;text&quot;
                      name=&quot;firstName&quot;
                      value={formData.firstName}
                      onChange={handleInputChange}
                      className=&quot;w-full px-4 py-3 bg-luxury-darker border border-luxury-gold/20 rounded-xl text-luxury-light placeholder-luxury-gray focus:border-luxury-gold/40 focus:outline-none transition-colors duration-300&quot;
                      placeholder=&quot;Enter your first name&quot;
                      required
                    />
                  </div>
                  <div>
                    <label className=&quot;block text-luxury-light font-medium mb-2&quot;>Last Name *</label>
                    <input
                      type=&quot;text&quot;
                      name=&quot;lastName&quot;
                      value={formData.lastName}
                      onChange={handleInputChange}
                      className=&quot;w-full px-4 py-3 bg-luxury-darker border border-luxury-gold/20 rounded-xl text-luxury-light placeholder-luxury-gray focus:border-luxury-gold/40 focus:outline-none transition-colors duration-300&quot;
                      placeholder=&quot;Enter your last name&quot;
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className=&quot;block text-luxury-light font-medium mb-2&quot;>
                    Email Address *
                  </label>
                  <div className=&quot;relative&quot;>
                    <Mail className=&quot;absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-luxury-gray&quot; />
                    <input
                      type=&quot;email&quot;
                      name=&quot;email&quot;
                      value={formData.email}
                      onChange={handleInputChange}
                      className=&quot;w-full pl-12 pr-4 py-3 bg-luxury-darker border border-luxury-gold/20 rounded-xl text-luxury-light placeholder-luxury-gray focus:border-luxury-gold/40 focus:outline-none transition-colors duration-300&quot;
                      placeholder=&quot;your.email@company.com&quot;
                      required
                    />
                  </div>
                  <p className=&quot;text-luxury-gray text-sm mt-2&quot;>
                    We&#39;ll send your trial access credentials to this email.
                  </p>
                </div>

                <div className=&quot;flex justify-end&quot;>
                  <button
                    onClick={nextStep}
                    disabled={!isStep1Valid}
                    className={`px-8 py-3 rounded-xl font-bold transition-all duration-300 ${
                      isStep1Valid
                        ? &#39;bg-gradient-to-r from-luxury-gold to-yellow-500 text-black hover:scale-105&#39;
                        : &#39;bg-luxury-gray/20 text-luxury-gray cursor-not-allowed&#39;
                    }`}
                  >
                    Continue
                  </button>
                </div>
              </motion.div>
            )}

            {/* Step 2: Company Details */}
            {step === 2 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className=&quot;space-y-6&quot;
              >
                <div>
                  <h3 className=&quot;text-xl font-display font-bold text-luxury-light mb-2&quot;>
                    Company Information
                  </h3>
                  <p className=&quot;text-luxury-gray&quot;>
                    Help us customize your trial experience for your business needs.
                  </p>
                </div>

                <div className=&quot;grid grid-cols-1 md:grid-cols-2 gap-4&quot;>
                  <div>
                    <label className=&quot;block text-luxury-light font-medium mb-2&quot;>Company Name</label>
                    <div className=&quot;relative&quot;>
                      <Building className=&quot;absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-luxury-gray&quot; />
                      <input
                        type=&quot;text&quot;
                        name=&quot;company&quot;
                        value={formData.company}
                        onChange={handleInputChange}
                        className=&quot;w-full pl-12 pr-4 py-3 bg-luxury-darker border border-luxury-gold/20 rounded-xl text-luxury-light placeholder-luxury-gray focus:border-luxury-gold/40 focus:outline-none transition-colors duration-300&quot;
                        placeholder=&quot;Your company name&quot;
                      />
                    </div>
                  </div>
                  <div>
                    <label className=&quot;block text-luxury-light font-medium mb-2&quot;>Phone Number</label>
                    <div className=&quot;relative&quot;>
                      <Phone className=&quot;absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-luxury-gray&quot; />
                      <input
                        type=&quot;tel&quot;
                        name=&quot;phone&quot;
                        value={formData.phone}
                        onChange={handleInputChange}
                        className=&quot;w-full pl-12 pr-4 py-3 bg-luxury-darker border border-luxury-gold/20 rounded-xl text-luxury-light placeholder-luxury-gray focus:border-luxury-gold/40 focus:outline-none transition-colors duration-300&quot;
                        placeholder=&quot;+1 (555) 123-4567&quot;
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className=&quot;block text-luxury-light font-medium mb-2&quot;>Website</label>
                  <div className=&quot;relative&quot;>
                    <Globe className=&quot;absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-luxury-gray&quot; />
                    <input
                      type=&quot;url&quot;
                      name=&quot;website&quot;
                      value={formData.website}
                      onChange={handleInputChange}
                      className=&quot;w-full pl-12 pr-4 py-3 bg-luxury-darker border border-luxury-gold/20 rounded-xl text-luxury-light placeholder-luxury-gray focus:border-luxury-gold/40 focus:outline-none transition-colors duration-300&quot;
                      placeholder=&quot;https://yourcompany.com&quot;
                    />
                  </div>
                </div>

                <div className=&quot;grid grid-cols-1 md:grid-cols-2 gap-4&quot;>
                  <div>
                    <label className=&quot;block text-luxury-light font-medium mb-2&quot;>Industry</label>
                    <select
                      name=&quot;industry&quot;
                      value={formData.industry}
                      onChange={handleInputChange}
                      className=&quot;w-full px-4 py-3 bg-luxury-darker border border-luxury-gold/20 rounded-xl text-luxury-light focus:border-luxury-gold/40 focus:outline-none transition-colors duration-300&quot;
                    >
                      <option value=&quot;&quot;>Select industry</option>
                      <option value=&quot;technology&quot;>Technology</option>
                      <option value=&quot;finance&quot;>Finance</option>
                      <option value=&quot;healthcare&quot;>Healthcare</option>
                      <option value=&quot;retail&quot;>Retail</option>
                      <option value=&quot;manufacturing&quot;>Manufacturing</option>
                      <option value=&quot;consulting&quot;>Consulting</option>
                      <option value=&quot;education&quot;>Education</option>
                      <option value=&quot;other&quot;>Other</option>
                    </select>
                  </div>
                  <div>
                    <label className=&quot;block text-luxury-light font-medium mb-2&quot;>Company Size</label>
                    <select
                      name=&quot;companySize&quot;
                      value={formData.companySize}
                      onChange={handleInputChange}
                      className=&quot;w-full px-4 py-3 bg-luxury-darker border border-luxury-gold/20 rounded-xl text-luxury-light focus:border-luxury-gold/40 focus:outline-none transition-colors duration-300&quot;
                    >
                      <option value=&quot;&quot;>Select size</option>
                      <option value=&quot;1-10&quot;>1-10 employees</option>
                      <option value=&quot;11-50&quot;>11-50 employees</option>
                      <option value=&quot;51-200&quot;>51-200 employees</option>
                      <option value=&quot;201-1000&quot;>201-1000 employees</option>
                      <option value=&quot;1000+&quot;>1000+ employees</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className=&quot;block text-luxury-light font-medium mb-2&quot;>
                    Primary Use Case
                  </label>
                  <select
                    name=&quot;useCase&quot;
                    value={formData.useCase}
                    onChange={handleInputChange}
                    className=&quot;w-full px-4 py-3 bg-luxury-darker border border-luxury-gold/20 rounded-xl text-luxury-light focus:border-luxury-gold/40 focus:outline-none transition-colors duration-300&quot;
                  >
                    <option value=&quot;&quot;>Select primary use case</option>
                    <option value=&quot;content-generation&quot;>AI Content Generation</option>
                    <option value=&quot;data-analytics&quot;>Data Analytics</option>
                    <option value=&quot;automation&quot;>Process Automation</option>
                    <option value=&quot;customer-support&quot;>Customer Support</option>
                    <option value=&quot;research&quot;>Research & Development</option>
                    <option value=&quot;marketing&quot;>Marketing & Sales</option>
                    <option value=&quot;other&quot;>Other</option>
                  </select>
                </div>

                <div className=&quot;flex justify-between&quot;>
                  <button
                    onClick={prevStep}
                    className=&quot;px-8 py-3 border border-luxury-gold/30 text-luxury-gold rounded-xl font-bold hover:bg-luxury-gold/10 transition-colors duration-300&quot;
                  >
                    Back
                  </button>
                  <button
                    onClick={handleSubmit}
                    disabled={isSubmitting}
                    className={`px-8 py-3 rounded-xl font-bold transition-all duration-300 flex items-center space-x-2 ${
                      isSubmitting
                        ? &#39;bg-luxury-gray/20 text-luxury-gray cursor-not-allowed&#39;
                        : &#39;bg-gradient-to-r from-luxury-gold to-yellow-500 text-black hover:scale-105&#39;
                    }`}
                  >
                    {isSubmitting ? (
                      <>
                        <div className=&quot;w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin&quot;></div>
                        <span>Processing...</span>
                      </>
                    ) : (
                      <>
                        <Shield className=&quot;w-4 h-4&quot; />
                        <span>Start Free Trial</span>
                      </>
                    )}
                  </button>
                </div>
              </motion.div>
            )}

            {/* Step 3: Success */}
            {step === 3 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className=&quot;text-center py-8&quot;
              >
                <div className=&quot;w-20 h-20 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6&quot;>
                  <CheckCircle className=&quot;w-10 h-10 text-white&quot; />
                </div>
                <h3 className=&quot;text-2xl font-display font-bold text-luxury-light mb-4&quot;>
                  Trial Activated Successfully!
                </h3>
                <p className=&quot;text-luxury-gray mb-6&quot;>
                  We&#39;ve sent your trial access credentials to <strong>{formData.email}</strong>.
                  Check your inbox and spam folder for login details.
                </p>
                <div className=&quot;bg-luxury-gold/10 border border-luxury-gold/20 rounded-xl p-4 mb-6&quot;>
                  <h4 className=&quot;text-luxury-gold font-semibold mb-2&quot;>What&#39;s Next?</h4>
                  <ul className=&quot;text-luxury-gray text-sm space-y-1 text-left&quot;>
                    <li>• Check your email for login credentials</li>
                    <li>• Access your 7-day free trial immediately</li>
                    <li>• Explore all premium features</li>
                    <li>• Schedule a demo with our team</li>
                  </ul>
                </div>
                <p className=&quot;text-luxury-gray text-sm&quot;>
                  This modal will close automatically in a few seconds...
                </p>
              </motion.div>
            )}

            {/* Footer */}
            <div className=&quot;mt-8 pt-6 border-t border-luxury-gold/10&quot;>
              <div className=&quot;flex items-center justify-center space-x-6 text-sm text-luxury-gray&quot;>
                <div className=&quot;flex items-center space-x-2&quot;>
                  <Shield className=&quot;w-4 h-4&quot; />
                  <span>Enterprise Security</span>
                </div>
                <div className=&quot;flex items-center space-x-2&quot;>
                  <CheckCircle className=&quot;w-4 h-4&quot; />
                  <span>No Credit Card Required</span>
                </div>
                <div className=&quot;flex items-center space-x-2&quot;>
                  <Mail className=&quot;w-4 h-4&quot; />
                  <span>Instant Access</span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default TrialSignupModal;
