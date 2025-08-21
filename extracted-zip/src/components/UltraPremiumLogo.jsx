import React, { useState, useEffect } from &#39;react&#39;;
import { motion, useAnimation } from &#39;framer-motion&#39;;
import { Crown, Sparkles, Zap, Star, Shield } from &#39;lucide-react&#39;;

const UltraPremiumLogo = ($2) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isGlowing, setIsGlowing] = useState(false);
  const controls = useAnimation();

  // Auto-animation cycle
  useEffect(() => {
    if (animated) {
      const cycleAnimation = async () => {
        while (true) {
          await controls.start({
            scale: [1, 1.05, 1],
            rotate: [0, 5, -5, 0],
            transition: { duration: 4, ease: &#39;easeInOut&#39; } });
          await new Promise((resolve) => setTimeout(resolve, 2000));
        }
      };
      cycleAnimation();
    }
  }, [animated, controls]);

  // Glow effect cycle
  useEffect(() => {
    if (animated) {
      const glowInterval = setInterval(() => {
        setIsGlowing((prev) => !prev);
      }, 3000);
      return () => clearInterval(glowInterval);
    }
  }, [animated]);

  const sizeClasses = {
    small: &#39;w-8 h-8&#39;,
    default: &#39;w-12 h-12&#39;,
    large: &#39;w-16 h-16&#39;,
    xl: &#39;w-20 h-20&#39;,
  };

  const iconSizes = {
    small: &#39;w-4 h-4&#39;,
    default: &#39;w-6 h-6&#39;,
    large: &#39;w-8 h-8&#39;,
    xl: &#39;w-10 h-10&#39;,
  };

  const textSizes = {
    small: &#39;text-sm&#39;,
    default: &#39;text-xl&#39;,
    large: &#39;text-2xl&#39;,
    xl: &#39;text-3xl&#39;,
  };

  return (
    <motion.div
      className={`flex items-center space-x-3 group cursor-pointer ${className}`}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      animate={controls}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      {/* Main Logo Container */}
      <div className=&quot;relative&quot;>
        {/* Outer Glow Ring */}
        <motion.div
          className={`absolute inset-0 rounded-2xl ${
            isGlowing
              ? &#39;bg-gradient-to-r from-luxury-gold via-yellow-400 to-luxury-gold&#39;
              : &#39;bg-gradient-to-r from-luxury-gold/20 to-yellow-400/20&#39;
          } blur-md`}
          animate={{
            scale: isGlowing ? [1, 1.2, 1] : 1,
            opacity: isGlowing ? [0.5, 0.8, 0.5] : 0.3,
          }}
          transition={{ duration: 2, ease: &#39;easeInOut&#39; }}
        />

        {/* Main Logo Background */}
        <motion.div
          className={`${sizeClasses[size]} bg-gradient-to-br from-luxury-gold via-yellow-400 to-orange-500 rounded-2xl flex items-center justify-center relative overflow-hidden shadow-2xl`}
          animate={{
            boxShadow: isGlowing
              ? [
                  &#39;0 0 20px rgba(255, 215, 0, 0.5)&#39;,
                  &#39;0 0 40px rgba(255, 215, 0, 0.8)&#39;,
                  &#39;0 0 20px rgba(255, 215, 0, 0.5)&#39;,
                ]
              : &#39;0 10px 30px rgba(255, 215, 0, 0.3)&#39;,
          }}
          transition={{ duration: 2, ease: &#39;easeInOut&#39; }}
        >
          {/* Animated Background Pattern */}
          <div className=&quot;absolute inset-0 opacity-20&quot;>
            <motion.div
              className=&quot;absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent&quot;
              animate={{
                x: [&#39;-100%&#39;, &#39;100%&#39;],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: &#39;linear&#39;,
              }}
            />
          </div>

          {/* Crown Icon */}
          <motion.div
            className=&quot;relative z-10&quot;
            animate={{
              y: isHovered ? [-2, 2, -2] : 0,
              rotate: isHovered ? [-5, 5, -5] : 0,
            }}
            transition={{ duration: 0.6, ease: &#39;easeInOut&#39; }}
          >
            <Crown className={`${iconSizes[size]} text-black`} />
          </motion.div>

          {/* Floating Sparkles */}
          {animated && (
            <>
              <motion.div
                className=&quot;absolute top-1 right-1&quot;
                animate={{
                  scale: [0, 1, 0],
                  opacity: [0, 1, 0],
                  rotate: [0, 180, 360],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: 0,
                }}
              >
                <Sparkles className=&quot;w-2 h-2 text-white&quot; />
              </motion.div>
              <motion.div
                className=&quot;absolute bottom-1 left-1&quot;
                animate={{
                  scale: [0, 1, 0],
                  opacity: [0, 1, 0],
                  rotate: [0, -180, -360],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: 1,
                }}
              >
                <Star className=&quot;w-2 h-2 text-white&quot; />
              </motion.div>
              <motion.div
                className=&quot;absolute top-1/2 -right-1&quot;
                animate={{
                  scale: [0, 1, 0],
                  opacity: [0, 1, 0],
                  rotate: [0, 90, 180],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: 0.5,
                }}
              >
                <Zap className=&quot;w-2 h-2 text-white&quot; />
              </motion.div>
            </>
          )}

          {/* Premium Badge */}
          <motion.div
            className=&quot;absolute -top-1 -right-1 bg-gradient-to-r from-red-500 to-pink-500 rounded-full p-1&quot;
            animate={{
              scale: isHovered ? [1, 1.2, 1] : 1,
              rotate: isHovered ? [0, 360] : 0,
            }}
            transition={{ duration: 0.6, ease: &#39;easeInOut&#39; }}
          >
            <Shield className=&quot;w-2 h-2 text-white&quot; />
          </motion.div>
        </motion.div>

        {/* Particle Effects */}
        {animated && (
          <div className=&quot;absolute inset-0 pointer-events-none&quot;>
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                className=&quot;absolute w-1 h-1 bg-luxury-gold rounded-full&quot;
                animate={{
                  x: [0, Math.random() * 20 - 10],
                  y: [0, Math.random() * 20 - 10],
                  opacity: [0, 1, 0],
                  scale: [0, 1, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  delay: i * 0.5,
                  ease: &#39;easeInOut&#39;,
                }}
                style={{
                  left: `${20 + i * 10}%`,
                  top: `${20 + i * 10}%`,
                }}
              />
            ))}
          </div>
        )}
      </div>

      {/* Text Logo */}
      {showText && (
        <motion.div
          className=&quot;flex flex-col&quot;
          animate={{
            x: isHovered ? [0, 5, 0] : 0,
          }}
          transition={{ duration: 0.3, ease: &#39;easeInOut&#39; }}
        >
          <motion.span
            className={`${textSizes[size]} font-display font-bold bg-gradient-to-r from-luxury-gold via-yellow-400 to-orange-500 bg-clip-text text-transparent`}
            animate={{
              backgroundPosition: isHovered ? [&#39;0% 50%&#39;, &#39;100% 50%&#39;, &#39;0% 50%&#39;] : &#39;0% 50%&#39;,
            }}
            transition={{ duration: 2, ease: &#39;easeInOut&#39; }}
          >
            SUGGESTLY
          </motion.span>
          <motion.span
            className={`${textSizes[size]} font-display font-bold text-luxury-gold`}
            animate={{
              opacity: isHovered ? [1, 0.8, 1] : 1,
            }}
            transition={{ duration: 0.6, ease: &#39;easeInOut&#39; }}
          >
            ELITE
          </motion.span>
        </motion.div>
      )}

      {/* Hover Effects */}
      {isHovered && animated && (
        <motion.div
          className=&quot;absolute inset-0 pointer-events-none&quot;
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className=&quot;absolute inset-0 bg-gradient-to-r from-luxury-gold/10 to-yellow-400/10 rounded-2xl blur-sm&quot; />
        </motion.div>
      )}
    </motion.div>
  );
};

export default UltraPremiumLogo;
