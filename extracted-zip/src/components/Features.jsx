import React from &#39;react&#39;;
import { motion } from &#39;framer-motion&#39;;
import { useInView } from &#39;react-intersection-observer&#39;;
import {
  Crown,
  Zap,
  Shield,
  Brain,
  BarChart3,
  Globe,
  Target,
  Award,
  Clock,
  Star } from &#39;lucide-react&#39;;

const Features = ($2) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const features = [
    {
      icon: Brain,
      title: &#39;Quantum AI Processing&#39;,
      description:
        &#39;Next-generation quantum computing power for complex problem solving and optimization.&#39;,
      benefits: [&#39;1000x faster processing&#39;, &#39;Quantum advantage&#39;, &#39;Complex optimization&#39;],
    },
    {
      icon: Shield,
      title: &#39;Bank-Grade Security&#39;,
      description:
        &#39;Enterprise-level security protocols ensuring your data and AI models remain protected.&#39;,
      benefits: [&#39;End-to-end encryption&#39;, &#39;SOC 2 compliance&#39;, &#39;Zero-trust architecture&#39;],
    },
    {
      icon: Globe,
      title: &#39;Global AI Network&#39;,
      description: &#39;Distributed AI infrastructure providing worldwide coverage and redundancy.&#39;,
      benefits: [&#39;99.99% uptime&#39;, &#39;Global edge nodes&#39;, &#39;Automatic failover&#39;],
    },
    {
      icon: BarChart3,
      title: &#39;Predictive Analytics&#39;,
      description:
        &#39;Advanced machine learning models for accurate forecasting and strategic insights.&#39;,
      benefits: [&#39;95% accuracy&#39;, &#39;Real-time insights&#39;, &#39;Custom algorithms&#39;],
    },
    {
      icon: Crown,
      title: &#39;Elite Support Team&#39;,
      description: &#39;Dedicated AI strategists and engineers available 24/7 for your success.&#39;,
      benefits: [&#39;24/7 availability&#39;, &#39;Expert strategists&#39;, &#39;Priority response&#39;],
    },
    {
      icon: Zap,
      title: &#39;Rapid Deployment&#39;,
      description:
        &#39;Quick implementation of AI solutions with minimal disruption to your operations.&#39;,
      benefits: [&#39;30-day deployment&#39;, &#39;Zero downtime&#39;, &#39;Seamless integration&#39;],
    },
    {
      icon: Target,
      title: &#39;Precision Targeting&#39;,
      description: &#39;Laser-focused AI models designed for your specific industry and use case.&#39;,
      benefits: [&#39;Industry-specific&#39;, &#39;Custom training&#39;, &#39;Optimized performance&#39;],
    },
  ];

  const stats = [
    { number: &#39;99.9%&#39;, label: &#39;Uptime Guarantee&#39;, icon: Clock },
    { number: &#39;1000x&#39;, label: &#39;Faster Processing&#39;, icon: Zap },
    { number: &#39;24/7&#39;, label: &#39;Expert Support&#39;, icon: Crown },
    { number: &#39;95%&#39;, label: &#39;Accuracy Rate&#39;, icon: Target },
  ];

  const FeatureCard = ({ feature, index }) => (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className=&quot;bg-glass backdrop-blur-md border border-luxury-gold/20 rounded-2xl p-8 hover:border-luxury-gold/40 transition-all duration-300 group&quot;
    >
      <div className=&quot;w-16 h-16 bg-gradient-to-r from-luxury-gold to-yellow-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300&quot;>
        <feature.icon className=&quot;w-8 h-8 text-black&quot; />
      </div>

      <h3 className=&quot;text-2xl font-display font-bold text-luxury-light mb-4&quot;>{feature.title}</h3>

      <p className=&quot;text-luxury-gray mb-6 leading-relaxed&quot;>{feature.description}</p>

      <ul className=&quot;space-y-2&quot;>
        {feature.benefits.map((benefit, benefitIndex) => (
          <li key={benefitIndex} className=&quot;flex items-center space-x-2&quot;>
            <Star className=&quot;w-4 h-4 text-luxury-gold flex-shrink-0&quot; />
            <span className=&quot;text-luxury-gray text-sm&quot;>{benefit}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  );

  const StatCard = ({ stat, index }) => (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className=&quot;text-center&quot;
    >
      <div className=&quot;w-20 h-20 bg-gradient-to-r from-luxury-gold to-yellow-500 rounded-2xl flex items-center justify-center mx-auto mb-4&quot;>
        <stat.icon className=&quot;w-10 h-10 text-black&quot; />
      </div>
      <div className=&quot;text-3xl font-display font-bold text-luxury-gold mb-2&quot;>{stat.number}</div>
      <div className=&quot;text-luxury-gray font-medium&quot;>{stat.label}</div>
    </motion.div>
  );

  return (
    <section id=&quot;features&quot; className=&quot;py-20 bg-luxury-gradient relative overflow-hidden&quot;>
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
            Elite <span className=&quot;text-luxury-gold&quot;>AI Features</span>
          </h2>
          <p className=&quot;text-xl text-luxury-gray max-w-3xl mx-auto&quot;>
            Cutting-edge AI capabilities designed for maximum performance, security, and
            scalability. Experience the future of artificial intelligence.
          </p>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className=&quot;grid grid-cols-2 md:grid-cols-4 gap-8 mb-16&quot;
        >
          {stats.map((stat, index) => (
            <StatCard key={stat.label} stat={stat} index={index} />
          ))}
        </motion.div>

        {/* Features Grid */}
        <div className=&quot;grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16&quot;>
          {features.map((feature, index) => (
            <FeatureCard key={feature.title} feature={feature} index={index} />
          ))}
        </div>

        {/* Technology Stack */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className=&quot;bg-glass backdrop-blur-md border border-luxury-gold/20 rounded-2xl p-8&quot;
        >
          <div className=&quot;text-center mb-8&quot;>
            <h3 className=&quot;text-3xl font-display font-bold text-luxury-light mb-4&quot;>
              Advanced Technology Stack
            </h3>
            <p className=&quot;text-luxury-gray max-w-2xl mx-auto&quot;>
              Built on the latest AI and quantum computing technologies for unparalleled
              performance.
            </p>
          </div>

          <div className=&quot;grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6&quot;>
            {[
              &#39;TensorFlow&#39;,
              &#39;PyTorch&#39;,
              &#39;Quantum Circuits&#39;,
              &#39;Neural Networks&#39;,
              &#39;Machine Learning&#39;,
              &#39;Deep Learning&#39;,
              &#39;Natural Language Processing&#39;,
              &#39;Computer Vision&#39;,
              &#39;Reinforcement Learning&#39;,
              &#39;Federated Learning&#39;,
              &#39;Edge Computing&#39;,
              &#39;Cloud AI&#39;,
            ].map((tech, index) => (
              <div
                key={tech}
                className=&quot;bg-luxury-darker border border-luxury-gold/20 rounded-xl p-4 text-center hover:border-luxury-gold/40 transition-colors duration-300&quot;
              >
                <div className=&quot;text-luxury-gold font-semibold text-sm&quot;>{tech}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 1.0 }}
          className=&quot;text-center mt-16&quot;
        >
          <div className=&quot;bg-glass backdrop-blur-md border border-luxury-gold/20 rounded-2xl p-8 max-w-4xl mx-auto&quot;>
            <div className=&quot;w-16 h-16 bg-gradient-to-r from-luxury-gold to-yellow-500 rounded-2xl flex items-center justify-center mx-auto mb-6&quot;>
              <Award className=&quot;w-8 h-8 text-black&quot; />
            </div>
            <h3 className=&quot;text-3xl font-display font-bold text-luxury-light mb-4&quot;>
              Experience Elite AI Performance
            </h3>
            <p className=&quot;text-luxury-gray mb-8 max-w-2xl mx-auto&quot;>
              Join the elite ranks of organizations leveraging cutting-edge AI technology. Our
              platform delivers results that exceed expectations.
            </p>
            <div className=&quot;flex flex-col sm:flex-row gap-4 justify-center&quot;>
              <button
                onClick={() => {
                  const pricingSection = document.getElementById(&#39;pricing&#39;);
                  if (pricingSection) {
                    pricingSection.scrollIntoView({ behavior: &#39;smooth&#39; });
                  }
                }}
                className=&quot;px-8 py-4 bg-gradient-to-r from-luxury-gold to-yellow-500 text-black rounded-xl font-bold text-lg hover:scale-105 transition-transform duration-300&quot;
              >
                View Pricing
              </button>
              <button
                onClick={() => {
                  const contactSection = document.getElementById(&#39;contact&#39;);
                  if (contactSection) {
                    contactSection.scrollIntoView({ behavior: &#39;smooth&#39; });
                  }
                }}
                className=&quot;px-8 py-4 border border-luxury-gold/30 text-luxury-gold rounded-xl font-bold text-lg hover:bg-luxury-gold/10 transition-colors duration-300&quot;
              >
                Request Demo
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Features;
