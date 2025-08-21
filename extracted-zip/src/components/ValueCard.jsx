import React from &#39;react&#39;;
import { motion } from &#39;framer-motion&#39;;
import { CheckCircle } from &#39;lucide-react&#39;;

const ValueCard = ($2) => {
  const colorVariants = {
    blue: &#39;from-blue-500 to-blue-600&#39;,
    green: &#39;from-green-500 to-green-600&#39;,
    purple: &#39;from-purple-500 to-purple-600&#39;,
    orange: &#39;from-orange-500 to-orange-600&#39;,
    red: &#39;from-red-500 to-red-600&#39;,
    indigo: &#39;from-indigo-500 to-indigo-600&#39;,
  };

  const iconColors = {
    blue: &#39;text-blue-500&#39;,
    green: &#39;text-green-500&#39;,
    purple: &#39;text-purple-500&#39;,
    orange: &#39;text-orange-500&#39;,
    red: &#39;text-red-500&#39;,
    indigo: &#39;text-indigo-500&#39;,
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className=&quot;bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100&quot;
    >
      {/* Header with gradient */}
      <div className={`bg-gradient-to-r ${colorVariants[color]} p-6 text-white`}>
        <div className=&quot;flex items-center space-x-3&quot;>
          <div className={`p-2 rounded-lg bg-white/20 backdrop-blur-sm`}>
            <Icon className=&quot;w-6 h-6&quot; />
          </div>
          <h3 className=&quot;text-xl font-bold&quot;>{title}</h3>
        </div>
      </div>

      {/* Content */}
      <div className=&quot;p-6&quot;>
        <p className=&quot;text-gray-600 mb-4 leading-relaxed&quot;>{description}</p>

        {/* Features */}
        {features.length > 0 && (
          <div className=&quot;mb-4&quot;>
            <h4 className=&quot;font-semibold text-gray-800 mb-2 flex items-center&quot;>
              <CheckCircle className={`w-4 h-4 mr-2 ${iconColors[color]}`} />
              Key Features
            </h4>
            <ul className=&quot;space-y-1&quot;>
              {features.map((feature, index) => (
                <li key={index} className=&quot;text-sm text-gray-600 flex items-center&quot;>
                  <div className={`w-1.5 h-1.5 rounded-full mr-2 bg-${color}-400`}></div>
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Stats */}
        {stats && (
          <div className=&quot;border-t border-gray-100 pt-4&quot;>
            <div className=&quot;grid grid-cols-2 gap-4&quot;>
              {stats.map((stat, index) => (
                <div key={index} className=&quot;text-center&quot;>
                  <div className={`text-2xl font-bold ${iconColors[color]}`}>{stat.value}</div>
                  <div className=&quot;text-xs text-gray-500&quot;>{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className=&quot;px-6 pb-4&quot;>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className={`w-full bg-gradient-to-r ${colorVariants[color]} text-white py-2 px-4 rounded-lg font-medium hover:shadow-lg transition-all duration-200`}
        >
          Learn More
        </motion.button>
      </div>
    </motion.div>
  );
};

export default ValueCard;
