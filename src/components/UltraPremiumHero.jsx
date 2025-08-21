import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { Tablet, Smartphone, Sparkles, Zap, Brain, Rocket, Crown, Diamond, Target, Atom, Play, Pause, Volume2, VolumeX, ChevronDown, Shield, Monitor, ArrowRight, Star, CheckCircle } from 'lucide-react';
import EnhancedButton from './ui/EnhancedButton.jsx';
import { buttonActions } from '../utils/buttonActions.js';

const UltraPremiumHero = () => { const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentFeature, setCurrentFeature] = useState(0);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useTransform(mouseY, [-300, 300], [15, -15]);
  const rotateY = useTransform(mouseX, [-300, 300], [-15, 15]);

  const springConfig = { damping: 20, stiffness: 300 };
  const springRotateX = useSpring(rotateX, springConfig);
  const springRotateY = useSpring(rotateY, springConfig);

  const features = [{ icon: Brain, title: 'Quantum AI Intelligence', description: 'Advanced neural networks powered by quantum computing', color: 'from-purple-500 to-pink-500' },
    { icon: Rocket, title: 'Revolutionary Deployment', description: 'One-click deployment with zero downtime', color: 'from-blue-500 to-cyan-500' },
    { icon: Shield, title: 'Enterprise Security', description: 'Military-grade encryption and compliance', color: 'from-green-500 to-emerald-500' },
    { icon: Target, title: 'Precision Analytics', description: 'Real-time insights with predictive modeling', color: 'from-orange-500 to-red-500' },
  ];

  useEffect(() => { const interval = setInterval(() => {
      setCurrentFeature((prev) => (prev + 1) % features.length); }, 3000);
    return () => clearInterval(interval);
  }, [features.length]);

  const handleMouseMove = (event) => { const rect = event.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    mouseX.set(event.clientX - centerX);
    mouseY.set(event.clientY - centerY); };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      { /* Background Effects */ }
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-purple-900 to-violet-900" />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%239C92AC" fill-opacity="0.1"%3E%3Ccircle cx="30" cy="30" r="2"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-20" />
      
      { /* Floating Elements */ }
      <div className="absolute inset-0 overflow-hidden">
        { [...Array(20)].map((_, i) => (
          <motion.div
            key={i }
            className="absolute w-2 h-2 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full"
            style={ {
              left: `${Math.random() * 100 }%`,
              top: `${ Math.random() * 100 }%`,
            }}
            animate={ {
              y: [0, -20, 0], opacity: [0.3, 1, 0.3] }}
            transition={ {
              duration: 3 + Math.random() * 2, repeat: Infinity, delay: Math.random() * 2 }}
          />
        ))}
      </div>

      <div className="relative z-10 container mx-auto px-4 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          { /* Left Content */ }
          <motion.div
            initial={ { opacity: 0, x: -50 }}
            animate={ { opacity: 1, x: 0 }}
            transition={ { duration: 0.8 }}
            className="space-y-8"
          >
            { /* Badge */ }
            <motion.div
              initial={ { opacity: 0, y: 20 }}
              animate={ { opacity: 1, y: 0 }}
              transition={ { delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 rounded-full px-4 py-2 text-sm font-medium text-purple-300"
            >
              <Sparkles className="w-4 h-4" />
              <span>Elite AI Platform</span>
            </motion.div>

            { /* Main Heading */ }
            <motion.h1
              initial={ { opacity: 0, y: 20 }}
              animate={ { opacity: 1, y: 0 }}
              transition={ { delay: 0.3 }}
              className="text-5xl lg:text-7xl font-bold text-white leading-tight"
            >
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
                SuggestlyG4+
              </span>
              <br />
              <span className="text-3xl lg:text-4xl text-gray-300">
                Elite Business Solutions
              </span>
            </motion.h1>

            { /* Description */ }
            <motion.p
              initial={ { opacity: 0, y: 20 }}
              animate={ { opacity: 1, y: 0 }}
              transition={ { delay: 0.4 }}
              className="text-xl text-gray-300 leading-relaxed max-w-2xl"
            >
              Experience the future of business technology with our cutting-edge AI platform. 
              Quantum computing, advanced analytics, and revolutionary deployment automation 
              designed for elite enterprises.
            </motion.p>

            { /* Feature Showcase */ }
            <motion.div
              initial={ { opacity: 0, y: 20 }}
              animate={ { opacity: 1, y: 0 }}
              transition={ { delay: 0.5 }}
              className="space-y-4"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={ currentFeature }
                  initial={ { opacity: 0, x: 20 }}
                  animate={ { opacity: 1, x: 0 }}
                  exit={ { opacity: 0, x: -20 }}
                  transition={ { duration: 0.5 }}
                  className={ `p-6 rounded-2xl bg-gradient-to-r ${features[currentFeature].color } bg-opacity-10 border border-white/10 backdrop-blur-sm`}
                >
                  <div className="flex items-center gap-4">
                    <div className={ `p-3 rounded-xl bg-gradient-to-r ${features[currentFeature].color } bg-opacity-20`}>
                      <features[currentFeature].icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white">
                        { features[currentFeature].title }
                      </h3>
                      <p className="text-gray-300 text-sm">
                        { features[currentFeature].description }
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </motion.div>

            { /* CTA Buttons */ }
            <motion.div
              initial={ { opacity: 0, y: 20 }}
              animate={ { opacity: 1, y: 0 }}
              transition={ { delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <EnhancedButton
                onClick={ () => buttonActions.handleGetStarted() }
                variant="primary"
                size="lg"
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                icon={ <ArrowRight className="w-5 h-5" /> }
              >
                Get Started Free
              </EnhancedButton>
              
              <EnhancedButton
                onClick={ () => buttonActions.handleWatchDemo() }
                variant="secondary"
                size="lg"
                className="border border-purple-500/30 text-purple-300 hover:bg-purple-500/10 font-semibold px-8 py-4 rounded-xl backdrop-blur-sm"
                icon={ isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" /> }
              >
                Watch Demo
              </EnhancedButton>
            </motion.div>

            { /* Trust Indicators */ }
            <motion.div
              initial={ { opacity: 0, y: 20 }}
              animate={ { opacity: 1, y: 0 }}
              transition={ { delay: 0.7 }}
              className="flex items-center gap-6 text-sm text-gray-400"
            >
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-400" />
                <span>99.9% Uptime</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-blue-400" />
                <span>Enterprise Security</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="w-4 h-4 text-yellow-400" />
                <span>5-Star Rated</span>
              </div>
            </motion.div>
          </motion.div>

          { /* Right Content - 3D Device Showcase */ }
          <motion.div
            initial={ { opacity: 0, x: 50 }}
            animate={ { opacity: 1, x: 0 }}
            transition={ { duration: 0.8 }}
            className="relative"
            onMouseMove={ handleMouseMove }
          >
            <motion.div
              style={ {
                rotateX: springRotateX, rotateY: springRotateY }}
              className="relative"
            >
              { /* Main Device */ }
              <div className="relative w-80 h-96 mx-auto">
                { /* Device Frame */ }
                <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl shadow-2xl border border-gray-700/50" />
                
                { /* Screen */ }
                <div className="absolute inset-2 bg-gradient-to-br from-purple-900 via-blue-900 to-violet-900 rounded-2xl overflow-hidden">
                  { /* Screen Content */ }
                  <div className="relative h-full p-6">
                    { /* Header */ }
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-red-500 rounded-full" />
                        <div className="w-3 h-3 bg-yellow-500 rounded-full" />
                        <div className="w-3 h-3 bg-green-500 rounded-full" />
                      </div>
                      <div className="text-xs text-gray-300">SuggestlyG4+</div>
                    </div>

                    { /* Dashboard Preview */ }
                    <div className="space-y-3">
                      <div className="h-8 bg-gradient-to-r from-purple-600/30 to-pink-600/30 rounded-lg" />
                      <div className="grid grid-cols-2 gap-3">
                        <div className="h-16 bg-gradient-to-r from-blue-600/30 to-cyan-600/30 rounded-lg" />
                        <div className="h-16 bg-gradient-to-r from-green-600/30 to-emerald-600/30 rounded-lg" />
                      </div>
                      <div className="h-12 bg-gradient-to-r from-orange-600/30 to-red-600/30 rounded-lg" />
                    </div>

                    { /* Floating Elements */ }
                    <div className="absolute top-1/2 right-4">
                      <motion.div
                        animate={ { rotate: 360 }}
                        transition={ { duration: 20, repeat: Infinity, ease: "linear" }}
                        className="w-16 h-16 border-2 border-purple-500/30 rounded-full"
                      />
                    </div>
                  </div>
                </div>

                { /* Device Controls */ }
                <div className="absolute -right-2 top-1/2 transform -translate-y-1/2">
                  <div className="w-1 h-16 bg-gradient-to-b from-purple-500 to-pink-500 rounded-full" />
                </div>
              </div>

              { /* Floating Icons */ }
              <motion.div
                animate={ { y: [-10, 10, -10] }}
                transition={ { duration: 3, repeat: Infinity }}
                className="absolute -top-8 -left-8 p-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full shadow-lg"
              >
                <Brain className="w-6 h-6 text-white" />
              </motion.div>

              <motion.div
                animate={ { y: [10, -10, 10] }}
                transition={ { duration: 4, repeat: Infinity }}
                className="absolute -bottom-8 -right-8 p-3 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full shadow-lg"
              >
                <Rocket className="w-6 h-6 text-white" />
              </motion.div>

              <motion.div
                animate={ { y: [-5, 15, -5] }}
                transition={ { duration: 3.5, repeat: Infinity }}
                className="absolute top-1/2 -right-12 p-3 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full shadow-lg"
              >
                <Shield className="w-6 h-6 text-white" />
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

        { /* Scroll Indicator */ }
        <motion.div
          initial={ { opacity: 0 }}
          animate={ { opacity: 1 }}
          transition={ { delay: 1 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={ { y: [0, 10, 0] }}
            transition={ { duration: 2, repeat: Infinity }}
            className="flex flex-col items-center gap-2 text-gray-400"
          >
            <span className="text-sm">Scroll to explore</span>
            <ChevronDown className="w-5 h-5" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default UltraPremiumHero;