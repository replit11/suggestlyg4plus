import React, { useState, useEffect } from &#39;react&#39;;
import { motion, AnimatePresence } from &#39;framer-motion&#39;;
import { Crown, Sparkles, Zap, Shield } from &#39;lucide-react&#39;;

const LoadingScreen = ($2) => {
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  const loadingSteps = [
    { text: &#39;Initializing Elite Platform&#39;, icon: Crown },
    { text: &#39;Loading Quantum AI Systems&#39;, icon: Sparkles },
    { text: &#39;Establishing Secure Connections&#39;, icon: Shield },
    { text: &#39;Optimizing Performance&#39;, icon: Zap },
    { text: &#39;Ready for Elite Experience&#39;, icon: Crown },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setIsComplete(true);
          return 100;
        }
        return prev + Math.random() * 15 + 5;
      });
    }, 200);

    const stepInterval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev < loadingSteps.length - 1) {
          return prev + 1;
        }
        return prev;
      });
    }, 800);

    return () => {
      clearInterval(interval);
      clearInterval(stepInterval);
    };
  }, [loadingSteps.length]);

  if (isComplete) {
    return (
      <AnimatePresence>
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className=&quot;fixed inset-0 bg-luxury-gradient flex items-center justify-center z-50&quot;
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className=&quot;text-center&quot;
          >
            <motion.div
              initial={{ rotate: 0 }}
              animate={{ rotate: 360 }}
              transition={{ duration: 1, ease: &#39;easeInOut&#39; }}
              className=&quot;w-20 h-20 bg-gradient-to-r from-luxury-gold to-yellow-500 rounded-2xl flex items-center justify-center mx-auto mb-6&quot;
            >
              <Crown className=&quot;w-10 h-10 text-black&quot; />
            </motion.div>
            <motion.h2
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className=&quot;text-2xl font-display font-bold text-luxury-light mb-2&quot;
            >
              Welcome to SUGGESTLY ELITE
            </motion.h2>
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className=&quot;text-luxury-gold font-medium&quot;
            >
              Your elite experience is ready
            </motion.p>
          </motion.div>
        </motion.div>
      </AnimatePresence>
    );
  }

  return (
    <div className=&quot;fixed inset-0 bg-luxury-gradient flex items-center justify-center z-50&quot;>
      <div className=&quot;max-w-md w-full mx-auto px-6&quot;>
        {/* Logo and Title */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className=&quot;text-center mb-8&quot;
        >
          <motion.div
            animate={{
              scale: [1, 1.1, 1],
              rotate: [0, 5, -5, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: &#39;easeInOut&#39;,
            }}
            className=&quot;w-24 h-24 bg-gradient-to-r from-luxury-gold to-yellow-500 rounded-2xl flex items-center justify-center mx-auto mb-6&quot;
          >
            <Crown className=&quot;w-12 h-12 text-black&quot; />
          </motion.div>

          <h1 className=&quot;text-3xl font-display font-bold text-luxury-light mb-2&quot;>
            SUGGESTLY ELITE
          </h1>
          <p className=&quot;text-luxury-gray&quot;>Advanced AI Platform & Multi-Site Hosting</p>
        </motion.div>

        {/* Progress Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className=&quot;mb-6&quot;
        >
          <div className=&quot;flex items-center justify-between mb-2&quot;>
            <span className=&quot;text-sm text-luxury-gray&quot;>Loading...</span>
            <span className=&quot;text-sm text-luxury-gold font-medium&quot;>{Math.round(progress)}%</span>
          </div>

          <div className=&quot;w-full bg-luxury-dark/50 rounded-full h-2 border border-luxury-gold/20&quot;>
            <motion.div
              className=&quot;h-full bg-gradient-to-r from-luxury-gold to-yellow-500 rounded-full&quot;
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </motion.div>

        {/* Loading Steps */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className=&quot;space-y-3&quot;
        >
          {loadingSteps.map((step, index) => {
            const StepIcon = step.icon;
            const isActive = index === currentStep;
            const isCompleted = index < currentStep;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{
                  opacity: isActive || isCompleted ? 1 : 0.5,
                  x: 0,
                }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className={`flex items-center space-x-3 p-3 rounded-lg transition-all duration-300 ${
                  isActive
                    ? &#39;bg-luxury-gold/20 border border-luxury-gold/30&#39;
                    : isCompleted
                      ? &#39;bg-green-500/10 border border-green-500/20&#39;
                      : &#39;bg-luxury-dark/30 border border-luxury-gold/10&#39;
                }`}
              >
                <div
                  className={`p-2 rounded-lg ${
                    isActive
                      ? &#39;bg-luxury-gold text-black&#39;
                      : isCompleted
                        ? &#39;bg-green-500 text-white&#39;
                        : &#39;bg-luxury-dark/50 text-luxury-gray&#39;
                  }`}
                >
                  <StepIcon className=&quot;w-4 h-4&quot; />
                </div>
                <span
                  className={`text-sm font-medium ${
                    isActive
                      ? &#39;text-luxury-gold&#39;
                      : isCompleted
                        ? &#39;text-green-400&#39;
                        : &#39;text-luxury-gray&#39;
                  }`}
                >
                  {step.text}
                </span>
                {isCompleted && (
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className=&quot;ml-auto&quot;>
                    <div className=&quot;w-4 h-4 bg-green-500 rounded-full flex items-center justify-center&quot;>
                      <div className=&quot;w-2 h-2 bg-white rounded-full&quot; />
                    </div>
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </motion.div>

        {/* Loading Animation */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className=&quot;text-center mt-8&quot;
        >
          <motion.div
            animate={{
              rotate: 360,
              scale: [1, 1.1, 1],
            }}
            transition={{
              rotate: { duration: 2, repeat: Infinity, ease: &#39;linear&#39; },
              scale: { duration: 1, repeat: Infinity, ease: &#39;easeInOut&#39; } }}
            className=&quot;w-8 h-8 border-2 border-luxury-gold border-t-transparent rounded-full mx-auto&quot;
          />
        </motion.div>
      </div>
    </div>
  );
};

export default LoadingScreen;
