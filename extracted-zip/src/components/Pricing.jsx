import React, { useState } from &#39;react&#39;;
import { motion } from &#39;framer-motion&#39;;
import { useInView } from &#39;react-intersection-observer&#39;;
import { Crown, Check, ArrowRight, Shield, Diamond, Globe, Lock } from &#39;lucide-react&#39;;
import ConsultationModal from &#39;./ConsultationModal&#39;;

const Pricing = ($2) => {
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const plans = [
    {
      name: &#39;ELITE FOUNDATION&#39;,
      price: &#39;$2,500&#39;,
      period: &#39;/month&#39;,
      description: &#39;Essential AI intelligence for emerging enterprises&#39;,
      features: [
        &#39;Advanced AI Analytics Dashboard&#39;,
        &#39;24/7 Priority Support&#39;,
        &#39;Custom AI Model Training&#39;,
        &#39;Data Security & Compliance&#39;,
        &#39;Monthly Strategy Sessions&#39;,
        &#39;Performance Optimization&#39;,
        &#39;Basic Integration Support&#39;,
        &#39;Quarterly ROI Reports&#39;,
      ],
      icon: Shield,
      color: &#39;from-blue-600 to-cyan-500&#39;,
      popular: false,
    },
    {
      name: &#39;EXECUTIVE SUITE&#39;,
      price: &#39;$8,500&#39;,
      period: &#39;/month&#39;,
      description: &#39;Comprehensive AI platform for established corporations&#39;,
      features: [
        &#39;Everything in Elite Foundation&#39;,
        &#39;Quantum AI Processing&#39;,
        &#39;Dedicated AI Strategist&#39;,
        &#39;Custom Neural Networks&#39;,
        &#39;Real-time Market Intelligence&#39;,
        &#39;Advanced Predictive Analytics&#39;,
        &#39;Multi-platform Integration&#39;,
        &#39;Weekly Performance Reviews&#39;,
        &#39;Priority Feature Development&#39;,
        &#39;Executive Dashboard Access&#39;,
      ],
      icon: Crown,
      color: &#39;from-purple-600 to-pink-500&#39;,
      popular: true,
    },
    {
      name: &#39;QUANTUM ELITE&#39;,
      price: &#39;$25,000&#39;,
      period: &#39;/month&#39;,
      description: &#39;Ultimate AI supremacy for global enterprises&#39;,
      features: [
        &#39;Everything in Executive Suite&#39;,
        &#39;Quantum Computing Access&#39;,
        &#39;Custom AI Architecture&#39;,
        &#39;Global Market Domination&#39;,
        &#39;Exclusive AI Algorithms&#39;,
        &#39;24/7 Dedicated Team&#39;,
        &#39;White-label Solutions&#39;,
        &#39;Advanced Security Protocols&#39;,
        &#39;Real-time Global Intelligence&#39;,
        &#39;Unlimited Custom Development&#39;,
        &#39;Priority Support Hotline&#39;,
        &#39;Quarterly Innovation Labs&#39;,
      ],
      icon: Diamond,
      color: &#39;from-yellow-500 to-orange-500&#39;,
      popular: false,
    },
    {
      name: &#39;SUPREME SOVEREIGN&#39;,
      price: &#39;$75,000&#39;,
      period: &#39;/month&#39;,
      description: &#39;Absolute AI dominance for UHNWI and sovereign entities&#39;,
      features: [
        &#39;Everything in Quantum Elite&#39;,
        &#39;Sovereign AI Infrastructure&#39;,
        &#39;Custom Quantum Networks&#39;,
        &#39;Global Intelligence Network&#39;,
        &#39;Exclusive Market Access&#39;,
        &#39;Sovereign Security Protocols&#39;,
        &#39;Unlimited AI Development&#39;,
        &#39;Global Strategic Advisory&#39;,
        &#39;Exclusive Innovation Labs&#39;,
        &#39;Sovereign Data Centers&#39;,
        &#39;24/7 Sovereign Support&#39;,
        &#39;Annual Strategic Summit&#39;,
      ],
      icon: Globe,
      color: &#39;from-red-600 to-pink-600&#39;,
      popular: false,
    },
  ];

  const handlePlanSelect = (plan) => {
    setSelectedPlan(plan);
    setShowModal(true);
  };

  return (
    <section id=&quot;pricing&quot; className=&quot;py-20 bg-luxury-gradient relative overflow-hidden&quot;>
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
            Elite <span className=&quot;text-luxury-gold&quot;>Investment</span> Tiers
          </h2>
          <p className=&quot;text-xl text-luxury-gray max-w-3xl mx-auto&quot;>
            Choose your path to AI supremacy. Each tier represents a quantum leap in capability,
            designed for those who demand nothing less than absolute excellence.
          </p>
        </motion.div>

        <div className=&quot;grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8&quot;>
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`relative group ${plan.popular ? &#39;lg:scale-105&#39; : &#39;&#39;}`}
            >
              {plan.popular && (
                <div className=&quot;absolute -top-4 left-1/2 transform -translate-x-1/2&quot;>
                  <div className=&quot;bg-gradient-to-r from-luxury-gold to-yellow-500 text-black px-4 py-2 rounded-full text-sm font-bold&quot;>
                    MOST POPULAR
                  </div>
                </div>
              )}

              <div className=&quot;relative h-full bg-glass backdrop-blur-md border border-luxury-gold/20 rounded-2xl p-8 hover:border-luxury-gold/40 transition-all duration-300 group-hover:shadow-luxury&quot;>
                {/* Plan Header */}
                <div className=&quot;text-center mb-8&quot;>
                  <div
                    className={`w-16 h-16 bg-gradient-to-r ${plan.color} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <plan.icon className=&quot;w-8 h-8 text-white&quot; />
                  </div>
                  <h3 className=&quot;text-2xl font-display font-bold text-luxury-light mb-2&quot;>
                    {plan.name}
                  </h3>
                  <p className=&quot;text-luxury-gray text-sm mb-4&quot;>{plan.description}</p>
                  <div className=&quot;mb-6&quot;>
                    <span className=&quot;text-4xl font-display font-bold text-luxury-gold&quot;>
                      {plan.price}
                    </span>
                    <span className=&quot;text-luxury-gray&quot;>{plan.period}</span>
                  </div>
                </div>

                {/* Features */}
                <ul className=&quot;space-y-4 mb-8&quot;>
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className=&quot;flex items-start space-x-3&quot;>
                      <Check className=&quot;w-5 h-5 text-luxury-gold mt-0.5 flex-shrink-0&quot; />
                      <span className=&quot;text-luxury-gray text-sm&quot;>{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <button
                  onClick={() => handlePlanSelect(plan)}
                  className={`w-full py-4 px-6 rounded-xl font-bold text-lg transition-all duration-300 ${
                    plan.popular
                      ? &#39;bg-gradient-to-r from-luxury-gold to-yellow-500 text-black hover:scale-105&#39;
                      : &#39;border border-luxury-gold/30 text-luxury-gold hover:bg-luxury-gold/10&#39;
                  }`}
                >
                  <span className=&quot;flex items-center justify-center&quot;>
                    Select {plan.name}
                    <ArrowRight className=&quot;w-5 h-5 ml-2&quot; />
                  </span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className=&quot;text-center mt-16&quot;
        >
          <div className=&quot;bg-glass backdrop-blur-md border border-luxury-gold/20 rounded-2xl p-8&quot;>
            <h3 className=&quot;text-2xl font-display font-bold text-luxury-light mb-4&quot;>
              Enterprise Custom Solutions
            </h3>
            <p className=&quot;text-luxury-gray mb-6 max-w-2xl mx-auto&quot;>
              For organizations requiring bespoke AI infrastructure and sovereign-level
              capabilities, we offer custom solutions tailored to your specific requirements.
            </p>
            <button
              onClick={() =>
                handlePlanSelect({ name: &#39;CUSTOM ENTERPRISE&#39;, price: &#39;Custom&#39;, period: &#39;&#39; })
              }
              className=&quot;bg-gradient-to-r from-luxury-gold to-yellow-500 text-black px-8 py-4 rounded-xl font-bold text-lg hover:scale-105 transition-transform duration-300 flex items-center mx-auto&quot;
            >
              <Lock className=&quot;w-5 h-5 mr-2&quot; />
              Request Custom Quote
            </button>
          </div>
        </motion.div>
      </div>

      {/* Consultation Modal */}
      {showModal && (
        <ConsultationModal
          isOpen={showModal}
          onClose={() => setShowModal(false)}
          selectedPlan={selectedPlan}
        />
      )}
    </section>
  );
};

export default Pricing;
