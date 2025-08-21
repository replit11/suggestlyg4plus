import React, { useState, useCallback } from &#39;react&#39;;
import { motion } from &#39;framer-motion&#39;;
import { useInView } from &#39;react-intersection-observer&#39;;
import {
  Crown,
  TrendingUp,
  Play,
  ArrowRight,
  Star,
  Shield,
  Zap,
  Users,
  CheckCircle } from &#39;lucide-react&#39;;
import TrialSignupModal from &#39;./TrialSignupModal&#39;;
import toast from &#39;react-hot-toast&#39;;

const Hero = React.memo(() => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [isTrialModalOpen, setIsTrialModalOpen] = useState(false);

  const handleGetStarted = useCallback((
    setIsTrialModalOpen(true);
  ) => {$2}, []);

  const handleWatchDemo = useCallback(() => {
    toast.success(&#39;🎬 Demo video starting...&#39;);
    // Simulate video play
    setTimeout(() => {}, 3000);
  }, []);

  const handleViewDashboard = useCallback((
    window.open(&#39;/dashboard&#39;, &#39;_blank&#39;);
  ) => {$2}, []);

  const handleTrialSubmit = useCallback(async (formData) => {
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000));

      toast.success(&#39;🎉 Trial account created! Welcome to SUGGESTLY ELITE.&#39;);
      setIsTrialModalOpen(false);

      // Redirect to dashboard after successful signup
      setTimeout(() => {
        window.open(&#39;/dashboard&#39;, &#39;_blank&#39;);
      }, 1000);
    } catch (error) {
      toast.error(&#39;Failed to create trial account. Please try again.&#39;);
    }
  }, []);

  const stats = [
    { label: &#39;Active Users&#39;, value: &#39;15,847&#39;, icon: Users, change: &#39;+12.5%&#39; },
    {
      label: &#39;Revenue Generated&#39;,
      value: &#39;$2.4M&#39;,
      icon: TrendingUp,
      change: &#39;+8.2%&#39;,
    },
    { label: &#39;AI Models Deployed&#39;, value: &#39;247&#39;, icon: Zap, change: &#39;+15.3%&#39; },
    {
      label: &#39;Success Rate&#39;,
      value: &#39;99.9%&#39;,
      icon: CheckCircle,
      change: &#39;+0.1%&#39;,
    },
  ];

  return (
    <section className=&quot;relative min-h-screen bg-luxury-gradient flex items-center justify-center overflow-hidden&quot;>
      {/* Background Effects */}
      <div className=&quot;absolute inset-0 bg-[radial-gradient(1200px_600px_at_50%_50%,rgba(255,215,0,0.05),transparent)]&quot; />
      <div className=&quot;absolute inset-0 bg-[radial-gradient(800px_400px_at_80%_20%,rgba(255,215,0,0.03),transparent)]&quot; />

      {/* Animated Background Elements */}
      <div className=&quot;absolute inset-0 overflow-hidden&quot;>
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, -50, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: &#39;linear&#39;,
          }}
          className=&quot;absolute top-20 left-20 w-32 h-32 bg-luxury-gold/5 rounded-full blur-xl&quot;
        />
        <motion.div
          animate={{
            x: [0, -80, 0],
            y: [0, 60, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: &#39;linear&#39;,
          }}
          className=&quot;absolute bottom-20 right-20 w-40 h-40 bg-luxury-gold/5 rounded-full blur-xl&quot;
        />
      </div>

      <div className=&quot;relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center&quot;>
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className=&quot;mb-12&quot;
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className=&quot;inline-flex items-center space-x-2 bg-luxury-gold/10 border border-luxury-gold/20 rounded-full px-4 py-2 mb-8&quot;
          >
            <Crown className=&quot;w-4 h-4 text-luxury-gold&quot; />
            <span className=&quot;text-luxury-gold font-medium text-sm&quot;>
              Elite AI Platform for UHNWI
            </span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className=&quot;text-5xl md:text-7xl font-display font-bold text-luxury-light mb-6 leading-tight&quot;
          >
            Advanced <span className=&quot;text-gradient-gold&quot;>AI Platform</span>
            <br />
            for Global Enterprises
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className=&quot;text-xl md:text-2xl text-luxury-gray max-w-4xl mx-auto mb-8 leading-relaxed&quot;
          >
            Quantum-inspired AI solutions designed for ultra-high-net-worth individuals and
            enterprise organizations. Experience the future of artificial intelligence.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.5 }}
            className=&quot;flex flex-col sm:flex-row gap-4 justify-center mb-12&quot;
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleGetStarted}
              className=&quot;px-8 py-4 bg-gradient-to-r from-luxury-gold to-yellow-500 text-black rounded-xl font-bold text-lg hover:shadow-lg transition-all duration-300 flex items-center justify-center space-x-2&quot;
            >
              <Crown className=&quot;w-5 h-5&quot; />
              <span>Start Free Trial</span>
              <ArrowRight className=&quot;w-5 h-5&quot; />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleWatchDemo}
              className=&quot;px-8 py-4 bg-luxury-darker border border-luxury-gold/30 text-luxury-gold rounded-xl font-bold text-lg hover:bg-luxury-gold/10 transition-all duration-300 flex items-center justify-center space-x-2&quot;
            >
              <Play className=&quot;w-5 h-5&quot; />
              <span>Watch Demo</span>
            </motion.button>
          </motion.div>

          {/* Stats Grid */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
            className=&quot;grid grid-cols-2 md:grid-cols-4 gap-6 mb-12&quot;
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.7 + index * 0.1 }}
                className=&quot;bg-glass backdrop-blur-md border border-luxury-gold/20 rounded-xl p-4&quot;
              >
                <div className=&quot;flex items-center justify-center mb-2&quot;>
                  <stat.icon className=&quot;w-6 h-6 text-luxury-gold&quot; />
                </div>
                <div className=&quot;text-2xl font-bold text-luxury-light mb-1&quot;>{stat.value}</div>
                <div className=&quot;text-sm text-luxury-gray mb-1&quot;>{stat.label}</div>
                <div className=&quot;text-xs text-green-400&quot;>{stat.change}</div>
              </motion.div>
            ))}
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.8 }}
            className=&quot;flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-8 mb-8&quot;
          >
            <div className=&quot;flex items-center space-x-2&quot;>
              <Shield className=&quot;w-5 h-5 text-luxury-gold&quot; />
              <span className=&quot;text-luxury-gray&quot;>Bank-Grade Security</span>
            </div>
            <div className=&quot;flex items-center space-x-2&quot;>
              <Star className=&quot;w-5 h-5 text-luxury-gold&quot; />
              <span className=&quot;text-luxury-gray&quot;>99.9% Uptime</span>
            </div>
            <div className=&quot;flex items-center space-x-2&quot;>
              <CheckCircle className=&quot;w-5 h-5 text-luxury-gold&quot; />
              <span className=&quot;text-luxury-gray&quot;>24/7 Support</span>
            </div>
          </motion.div>

          {/* Enhanced Quick Action Buttons */}
          <div className=&quot;mt-8 flex flex-col sm:flex-row gap-4 justify-center&quot;>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleViewDashboard}
              className=&quot;px-6 py-3 bg-luxury-darker border border-luxury-gold/30 text-luxury-gold rounded-xl font-medium hover:bg-luxury-gold/10 transition-colors duration-300 flex items-center justify-center space-x-2&quot;
            >
              <Crown className=&quot;w-4 h-4&quot; />
              <span>View Dashboard</span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                const pricingSection = document.getElementById(&#39;pricing&#39;);
                if (pricingSection) {
                  pricingSection.scrollIntoView({ behavior: &#39;smooth&#39; });
                }
              }}
              className=&quot;px-6 py-3 bg-luxury-darker border border-luxury-gold/30 text-luxury-gold rounded-xl font-medium hover:bg-luxury-gold/10 transition-colors duration-300 flex items-center justify-center space-x-2&quot;
            >
              <TrendingUp className=&quot;w-4 h-4&quot; />
              <span>View Pricing</span>
            </motion.button>
          </div>
        </motion.div>

        {/* Enhanced Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 1.0 }}
          className=&quot;absolute bottom-8 left-1/2 transform -translate-x-1/2&quot;
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: &#39;easeInOut&#39; }}
            className=&quot;w-6 h-10 border-2 border-luxury-gold/30 rounded-full flex justify-center cursor-pointer hover:border-luxury-gold/60 transition-colors duration-300&quot;
            onClick={() => {
              const servicesSection = document.getElementById(&#39;services&#39;);
              if (servicesSection) {
                servicesSection.scrollIntoView({ behavior: &#39;smooth&#39; });
              }
            }}
          >
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: &#39;easeInOut&#39; }}
              className=&quot;w-1 h-3 bg-luxury-gold rounded-full mt-2&quot;
            />
          </motion.div>
        </motion.div>
      </div>

      {/* Trial Signup Modal */}
      <TrialSignupModal
        isOpen={isTrialModalOpen}
        onClose={() => setIsTrialModalOpen(false)}
        onSubmit={handleTrialSubmit}
      />
    </section>
  );
});

export default Hero;
