import React, { useState } from &#39;react&#39;;
import { motion } from &#39;framer-motion&#39;;
import { Link } from &#39;react-router-dom&#39;;
import {
  Brain,
  Shield,
  DollarSign,
  BarChart3,
  Sparkles,
  Zap,
  Users,
  Target,
  Star,
  CheckCircle,
  ArrowRight,
  Rocket,
  Activity,
  Cpu,
  FileText,
  MessageSquare,
  CreditCard } from &#39;lucide-react&#39;;

const FeatureShowcase = ($2) => {
  const [selectedCategory, setSelectedCategory] = useState(&#39;all&#39;);

  const features = [
    {
      id: &#39;ai-analytics&#39;,
      name: &#39;AI Analytics Dashboard&#39;,
      description: &#39;Real-time analytics with AI-powered insights and predictive analytics&#39;,
      category: &#39;analytics&#39;,
      icon: BarChart3,
      color: &#39;blue&#39;,
      path: &#39;/analytics&#39;,
      tags: [&#39;AI&#39;, &#39;Analytics&#39;, &#39;Real-time&#39;],
      status: &#39;live&#39;,
    },
    {
      id: &#39;security-center&#39;,
      name: &#39;Advanced Security Center&#39;,
      description: &#39;Enterprise-grade security monitoring with threat detection and compliance&#39;,
      category: &#39;security&#39;,
      icon: Shield,
      color: &#39;green&#39;,
      path: &#39;/security&#39;,
      tags: [&#39;Security&#39;, &#39;Threat Detection&#39;, &#39;Compliance&#39;],
      status: &#39;live&#39;,
    },
    {
      id: &#39;ai-content-generator&#39;,
      name: &#39;AI Content Generator 2.0&#39;,
      description: &#39;Advanced content creation with GPT-4 integration and multi-language support&#39;,
      category: &#39;ai&#39;,
      icon: Sparkles,
      color: &#39;purple&#39;,
      path: &#39;/ai-generator&#39;,
      tags: [&#39;AI&#39;, &#39;Content Creation&#39;, &#39;GPT-4&#39;],
      status: &#39;live&#39;,
    },
    {
      id: &#39;quantum-assistant&#39;,
      name: &#39;Quantum AI Assistant&#39;,
      description:
        &#39;Advanced AI assistant with quantum computing capabilities and voice interaction&#39;,
      category: &#39;ai&#39;,
      icon: Brain,
      color: &#39;indigo&#39;,
      path: &#39;/quantum-assistant&#39;,
      tags: [&#39;AI&#39;, &#39;Quantum&#39;, &#39;Voice&#39;],
      status: &#39;live&#39;,
    },
    {
      id: &#39;payment-system&#39;,
      name: &#39;Advanced Payment System&#39;,
      description: &#39;Comprehensive payment management with subscription handling and analytics&#39;,
      category: &#39;payments&#39;,
      icon: DollarSign,
      color: &#39;green&#39;,
      path: &#39;/payment-system&#39;,
      tags: [&#39;Payments&#39;, &#39;Subscriptions&#39;, &#39;Analytics&#39;],
      status: &#39;live&#39;,
    },
    {
      id: &#39;performance-dashboard&#39;,
      name: &#39;Performance Dashboard&#39;,
      description: &#39;Real-time system performance monitoring and optimization&#39;,
      category: &#39;monitoring&#39;,
      icon: Activity,
      color: &#39;orange&#39;,
      path: &#39;/performance&#39;,
      tags: [&#39;Performance&#39;, &#39;Monitoring&#39;, &#39;Real-time&#39;],
      status: &#39;live&#39;,
    },
  ];

  const categories = [
    { id: &#39;all&#39;, name: &#39;All Features&#39;, icon: Star, count: features.length },
    {
      id: &#39;ai&#39;,
      name: &#39;AI & ML&#39;,
      icon: Brain,
      count: features.filter((f) => f.category === &#39;ai&#39;).length,
    },
    {
      id: &#39;analytics&#39;,
      name: &#39;Analytics&#39;,
      icon: BarChart3,
      count: features.filter((f) => f.category === &#39;analytics&#39;).length,
    },
    {
      id: &#39;security&#39;,
      name: &#39;Security&#39;,
      icon: Shield,
      count: features.filter((f) => f.category === &#39;security&#39;).length,
    },
    {
      id: &#39;payments&#39;,
      name: &#39;Payments&#39;,
      icon: DollarSign,
      count: features.filter((f) => f.category === &#39;payments&#39;).length,
    },
    {
      id: &#39;monitoring&#39;,
      name: &#39;Monitoring&#39;,
      icon: Activity,
      count: features.filter((f) => f.category === &#39;monitoring&#39;).length,
    },
  ];

  const filteredFeatures =
    selectedCategory === &#39;all&#39;
      ? features
      : features.filter((feature) => feature.category === selectedCategory);

  const FeatureCard = ($2) => {
    const Icon = feature.icon;

    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ y: -5 }}
        className=&quot;bg-white rounded-xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-all duration-300&quot;
      >
        <div className=&quot;flex items-start justify-between mb-4&quot;>
          <div className={`p-3 rounded-lg bg-${feature.color}-100`}>
            <Icon className={`w-6 h-6 text-${feature.color}-600`} />
          </div>
          <span className=&quot;px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium&quot;>
            Live
          </span>
        </div>

        <h3 className=&quot;text-lg font-semibold text-gray-900 mb-2&quot;>{feature.name}</h3>
        <p className=&quot;text-gray-600 text-sm mb-4&quot;>{feature.description}</p>

        <div className=&quot;flex flex-wrap gap-2 mb-4&quot;>
          {feature.tags.map((tag) => (
            <span key={tag} className=&quot;px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs&quot;>
              {tag}
            </span>
          ))}
        </div>

        <Link
          to={feature.path}
          className=&quot;inline-flex items-center space-x-2 text-blue-600 hover:text-blue-700 font-medium text-sm&quot;
        >
          <span>Explore Feature</span>
          <ArrowRight className=&quot;w-4 h-4&quot; />
        </Link>
      </motion.div>
    );
  };

  return (
    <div className=&quot;min-h-screen bg-gradient-to-br from-gray-50 to-blue-50&quot;>
      {/* Header */}
      <div className=&quot;bg-white shadow-sm border-b border-gray-200&quot;>
        <div className=&quot;max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6&quot;>
          <div className=&quot;text-center&quot;>
            <h1 className=&quot;text-4xl font-bold text-gray-900 flex items-center justify-center space-x-3 mb-4&quot;>
              <Rocket className=&quot;w-10 h-10 text-blue-600&quot; />
              <span>Feature Showcase</span>
              <div className=&quot;flex items-center space-x-2&quot;>
                <div className=&quot;w-3 h-3 bg-green-500 rounded-full animate-pulse&quot;></div>
                <span className=&quot;text-sm text-green-600 font-medium&quot;>All Systems Live</span>
              </div>
            </h1>
            <p className=&quot;text-xl text-gray-600 max-w-3xl mx-auto&quot;>
              Discover our comprehensive suite of advanced features powered by AI, quantum
              computing, and cutting-edge technology
            </p>
          </div>
        </div>
      </div>

      <div className=&quot;max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8&quot;>
        {/* Stats Overview */}
        <div className=&quot;grid grid-cols-1 md:grid-cols-4 gap-6 mb-8&quot;>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className=&quot;bg-gradient-to-br from-blue-600 to-purple-700 rounded-xl shadow-lg p-6 text-white&quot;
          >
            <div className=&quot;flex items-center justify-between mb-4&quot;>
              <h3 className=&quot;text-lg font-semibold&quot;>Total Features</h3>
              <Star className=&quot;w-6 h-6&quot; />
            </div>
            <div className=&quot;text-3xl font-bold mb-2&quot;>{features.length}</div>
            <p className=&quot;text-blue-100 text-sm&quot;>Advanced capabilities</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className=&quot;bg-gradient-to-br from-green-600 to-emerald-700 rounded-xl shadow-lg p-6 text-white&quot;
          >
            <div className=&quot;flex items-center justify-between mb-4&quot;>
              <h3 className=&quot;text-lg font-semibold&quot;>Live Systems</h3>
              <CheckCircle className=&quot;w-6 h-6&quot; />
            </div>
            <div className=&quot;text-3xl font-bold mb-2&quot;>{features.length}</div>
            <p className=&quot;text-green-100 text-sm&quot;>Production ready</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className=&quot;bg-gradient-to-br from-purple-600 to-pink-700 rounded-xl shadow-lg p-6 text-white&quot;
          >
            <div className=&quot;flex items-center justify-between mb-4&quot;>
              <h3 className=&quot;text-lg font-semibold&quot;>AI Powered</h3>
              <Brain className=&quot;w-6 h-6&quot; />
            </div>
            <div className=&quot;text-3xl font-bold mb-2&quot;>
              {features.filter((f) => f.tags.includes(&#39;AI&#39;)).length}
            </div>
            <p className=&quot;text-purple-100 text-sm&quot;>Intelligent features</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className=&quot;bg-gradient-to-br from-orange-600 to-red-700 rounded-xl shadow-lg p-6 text-white&quot;
          >
            <div className=&quot;flex items-center justify-between mb-4&quot;>
              <h3 className=&quot;text-lg font-semibold&quot;>Categories</h3>
              <Target className=&quot;w-6 h-6&quot; />
            </div>
            <div className=&quot;text-3xl font-bold mb-2&quot;>{categories.length - 1}</div>
            <p className=&quot;text-orange-100 text-sm&quot;>Feature categories</p>
          </motion.div>
        </div>

        {/* Category Filter */}
        <div className=&quot;mb-8&quot;>
          <h2 className=&quot;text-2xl font-bold text-gray-900 mb-6&quot;>Browse by Category</h2>
          <div className=&quot;flex flex-wrap gap-3&quot;>
            {categories.map((category) => {
              const Icon = category.icon;
              const isActive = selectedCategory === category.id;

              return (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                    isActive
                      ? &#39;bg-blue-600 text-white shadow-lg&#39;
                      : &#39;bg-white text-gray-700 hover:bg-gray-50 border border-gray-200&#39;
                  }`}
                >
                  <Icon className={`w-5 h-5 ${isActive ? &#39;text-white&#39; : &#39;text-gray-600&#39;}`} />
                  <span className=&quot;font-medium&quot;>{category.name}</span>
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                      isActive ? &#39;bg-blue-700 text-white&#39; : &#39;bg-gray-100 text-gray-600&#39;
                    }`}
                  >
                    {category.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Features Grid */}
        <div className=&quot;mb-8&quot;>
          <div className=&quot;flex items-center justify-between mb-6&quot;>
            <h2 className=&quot;text-2xl font-bold text-gray-900&quot;>
              {selectedCategory === &#39;all&#39;
                ? &#39;All Features&#39;
                : categories.find((c) => c.id === selectedCategory)?.name}
            </h2>
            <span className=&quot;text-gray-600&quot;>
              {filteredFeatures.length} feature{filteredFeatures.length !==1 ? &#39;s&#39; : &#39;&#39;}
            </span>
          </div>

          <div className=&quot;grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6&quot;>
            {filteredFeatures.map((feature) => (
              <FeatureCard key={feature.id} feature={feature} />
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className=&quot;bg-gradient-to-r from-blue-600 to-purple-700 rounded-xl shadow-lg p-8 text-center text-white&quot;
        >
          <h3 className=&quot;text-2xl font-bold mb-4&quot;>Ready to Experience the Future?</h3>
          <p className=&quot;text-blue-100 mb-6 max-w-2xl mx-auto&quot;>
            Explore our comprehensive suite of advanced features and discover how AI, quantum
            computing, and cutting-edge technology can transform your workflow.
          </p>
          <div className=&quot;flex flex-col sm:flex-row gap-4 justify-center&quot;>
            <Link
              to=&quot;/&quot;
              className=&quot;px-6 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors&quot;
            >
              Get Started
            </Link>
            <button className=&quot;px-6 py-3 border-2 border-white text-white rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors&quot;>
              Learn More
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default FeatureShowcase;
