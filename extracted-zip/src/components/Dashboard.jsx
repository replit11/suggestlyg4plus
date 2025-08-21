import React, { useState, useEffect } from &#39;react&#39;;
import { motion } from &#39;framer-motion&#39;;
import SettingsPanel from &#39;./SettingsPanel&#39;;
import {
  Crown,
  TrendingUp,
  Users,
  DollarSign,
  Activity,
  BarChart3,
  PieChart,
  ArrowUp,
  ArrowDown,
  Clock,
  Mail,
  Phone,
  MessageSquare,
  Star,
  RefreshCw,
  Settings,
  AlertTriangle,
  Zap,
  Brain,
  Cpu,
  Wrench,
  Shield } from &#39;lucide-react&#39;;

const Dashboard = ($2) => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [dashboardSettings, setDashboardSettings] = useState({
    language: &#39;en&#39;,
    timezone: &#39;UTC&#39;,
    theme: &#39;dark&#39;,
    autoRefresh: true,
    emailNotifications: true,
    pushNotifications: false,
    analytics: true,
    debugMode: false,
  });
  const [stats, setStats] = useState({
    totalRevenue: 2500000,
    activeUsers: 500,
    successRate: 99.9,
    responseTime: 0.2,
    activeSubscriptions: 342,
    conversionRate: 15.8,
    hotLeads: 28,
  });

  // Initialize dashboard
  useEffect(() => {
    try {
      // Load saved settings from localStorage
      const savedSettings = localStorage.getItem(&#39;suggestly_dashboard_settings&#39;);
      if (savedSettings) {
        try {
          const parsedSettings = JSON.parse(savedSettings);
          setDashboardSettings((prev) => ({ ...prev, ...parsedSettings }));
        } catch (e) {
          }
      }

      setIsLoading(false);
      } catch (err) {
      setError(err.message);
      setIsLoading(false);
    }
  }, []);

  // Simulate real-time data updates
  useEffect(() => {
    if (isLoading) return;

    const interval = setInterval(() => {
      try {
        setStats((prevStats) => ({
          ...prevStats,
          totalRevenue: prevStats.totalRevenue + Math.floor(Math.random() * 10000),
          hotLeads: prevStats.hotLeads + Math.floor(Math.random() * 3) - 1,
          activeSubscriptions: prevStats.activeSubscriptions + Math.floor(Math.random() * 2) - 1,
        }));
      } catch (err) {
        }
    }, 5000); // Update every 5 seconds

    return () => clearInterval(interval);
  }, [isLoading]);

  const handleSaveSettings = async (newSettings) => {
    try {
      setDashboardSettings(newSettings);
      // Save to localStorage
      localStorage.setItem(&#39;suggestly_dashboard_settings&#39;, JSON.stringify(newSettings));
      } catch (err) {
      }
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Error state
  if (error) {
    return (
      <div className=&quot;min-h-screen bg-luxury-gradient flex items-center justify-center p-6&quot;>
        <div className=&quot;bg-glass backdrop-blur-md border border-luxury-gold/20 rounded-2xl p-8 max-w-md text-center&quot;>
          <div className=&quot;w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4&quot;>
            <AlertTriangle className=&quot;w-8 h-8 text-red-400&quot; />
          </div>
          <h2 className=&quot;text-xl font-display font-bold text-luxury-light mb-2&quot;>Dashboard Error</h2>
          <p className=&quot;text-luxury-gray mb-4&quot;>{error}</p>
          <button
            onClick={() => window.location.reload()}
            className=&quot;px-4 py-2 bg-luxury-gold text-black rounded-lg hover:bg-yellow-400 transition-colors&quot;
          >
            Reload Dashboard
          </button>
        </div>
      </div>
    );
  }

  // Loading state
  if (isLoading) {
    return (
      <div className=&quot;min-h-screen bg-luxury-gradient flex items-center justify-center p-6&quot;>
        <div className=&quot;text-center&quot;>
          <div className=&quot;w-16 h-16 bg-gradient-to-r from-luxury-gold to-yellow-500 rounded-xl flex items-center justify-center mx-auto mb-4 animate-pulse&quot;>
            <div className=&quot;w-8 h-8 border-2 border-black border-t-transparent rounded-full animate-spin&quot;></div>
          </div>
          <p className=&quot;text-luxury-gold font-medium&quot;>Loading Dashboard...</p>
        </div>
      </div>
    );
  }

  const recentLeads = [
    {
      id: 1,
      name: &#39;Alexander Chen&#39;,
      company: &#39;Quantum Capital&#39;,
      revenue: &#39;$500M+&#39;,
      status: &#39;hot&#39;,
      lastContact: &#39;2 hours ago&#39;,
      priority: &#39;Critical&#39;,
      value: &#39;$75,000&#39;,
    },
    {
      id: 2,
      name: &#39;Isabella Rodriguez&#39;,
      company: &#39;Global Tech Solutions&#39;,
      revenue: &#39;$200M+&#39;,
      status: &#39;warm&#39;,
      lastContact: &#39;4 hours ago&#39;,
      priority: &#39;High&#39;,
      value: &#39;$25,000&#39;,
    },
    {
      id: 3,
      name: &#39;Marcus Thompson&#39;,
      company: &#39;Elite Investments&#39;,
      revenue: &#39;$1B+&#39;,
      status: &#39;hot&#39;,
      lastContact: &#39;6 hours ago&#39;,
      priority: &#39;Critical&#39;,
      value: &#39;$150,000&#39;,
    },
    {
      id: 4,
      name: &#39;Sophia Williams&#39;,
      company: &#39;Innovation Labs&#39;,
      revenue: &#39;$100M+&#39;,
      status: &#39;warm&#39;,
      lastContact: &#39;1 day ago&#39;,
      priority: &#39;High&#39;,
      value: &#39;$50,000&#39;,
    },
  ];

  const revenueData = [
    { month: &#39;Jan&#39;, revenue: 1800000 },
    { month: &#39;Feb&#39;, revenue: 2100000 },
    { month: &#39;Mar&#39;, revenue: 1950000 },
    { month: &#39;Apr&#39;, revenue: 2400000 },
    { month: &#39;May&#39;, revenue: 2650000 },
    { month: &#39;Jun&#39;, revenue: 2847500 },
  ];

  const leadSources = [
    {
      source: &#39;Direct Referrals&#39;,
      percentage: 45,
      color: &#39;from-luxury-gold to-yellow-500&#39;,
    },
    {
      source: &#39;Executive Network&#39;,
      percentage: 28,
      color: &#39;from-purple-600 to-pink-500&#39;,
    },
    {
      source: &#39;Industry Events&#39;,
      percentage: 15,
      color: &#39;from-blue-600 to-cyan-500&#39;,
    },
    {
      source: &#39;Digital Marketing&#39;,
      percentage: 12,
      color: &#39;from-green-600 to-emerald-500&#39;,
    },
  ];

  const StatCard = ({ title, value, change, icon: Icon, color }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className=&quot;bg-glass backdrop-blur-md border border-luxury-gold/20 rounded-2xl p-6 hover:border-luxury-gold/40 transition-all duration-300&quot;
    >
      <div className=&quot;flex items-center justify-between mb-4&quot;>
        <div
          className={`w-12 h-12 bg-gradient-to-r ${color} rounded-xl flex items-center justify-center`}
        >
          <Icon className=&quot;w-6 h-6 text-white&quot; />
        </div>
        <div
          className={`flex items-center text-sm ${change >= 0 ? &#39;text-green-400&#39; : &#39;text-red-400&#39;}`}
        >
          {change >= 0 ? (
            <ArrowUp className=&quot;w-4 h-4 mr-1&quot; />
          ) : (
            <ArrowDown className=&quot;w-4 h-4 mr-1&quot; />
          )}
          {Math.abs(change)}%
        </div>
      </div>
      <h3 className=&quot;text-2xl font-display font-bold text-luxury-light mb-1&quot;>
        {typeof value === &#39;number&#39; && value >= 1000000
          ? `$${(value / 1000000).toFixed(1)}M`
          : typeof value === &#39;number&#39; && value >= 1000
            ? `$${(value / 1000).toFixed(0)}K`
            : value}
      </h3>
      <p className=&quot;text-luxury-gray text-sm&quot;>{title}</p>
    </motion.div>
  );

  const LeadCard = ({ lead }) => (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
      className=&quot;bg-glass backdrop-blur-md border border-luxury-gold/20 rounded-xl p-4 hover:border-luxury-gold/40 transition-all duration-300&quot;
    >
      <div className=&quot;flex items-center justify-between mb-3&quot;>
        <div className=&quot;flex items-center space-x-3&quot;>
          <div
            className={`w-3 h-3 rounded-full ${lead.status === &#39;hot&#39; ? &#39;bg-red-500&#39; : &#39;bg-yellow-500&#39;}`}
          />
          <div>
            <h4 className=&quot;font-semibold text-luxury-light&quot;>{lead.name}</h4>
            <p className=&quot;text-sm text-luxury-gray&quot;>{lead.company}</p>
          </div>
        </div>
        <div className=&quot;text-right&quot;>
          <p className=&quot;text-luxury-gold font-bold&quot;>{lead.value}</p>
          <p className=&quot;text-xs text-luxury-gray&quot;>{lead.revenue}</p>
        </div>
      </div>
      <div className=&quot;flex items-center justify-between text-xs text-luxury-gray&quot;>
        <span className=&quot;flex items-center&quot;>
          <Clock className=&quot;w-3 h-3 mr-1&quot; />
          {lead.lastContact}
        </span>
        <span
          className={`px-2 py-1 rounded-full text-xs ${
            lead.priority === &#39;Critical&#39;
              ? &#39;bg-red-500/20 text-red-400&#39;
              : lead.priority === &#39;High&#39;
                ? &#39;bg-yellow-500/20 text-yellow-400&#39;
                : &#39;bg-green-500/20 text-green-400&#39;
          }`}
        >
          {lead.priority}
        </span>
      </div>
    </motion.div>
  );

  return (
    <div className=&quot;min-h-screen bg-luxury-gradient p-6&quot;>
      <div className=&quot;max-w-7xl mx-auto&quot;>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className=&quot;flex items-center justify-between mb-8&quot;
        >
          <div>
            <h1 className=&quot;text-4xl font-display font-bold text-luxury-light mb-2&quot;>
              Executive Dashboard
            </h1>
            <p className=&quot;text-luxury-gray&quot;>
              {currentTime.toLocaleDateString(&#39;en-US&#39;, {
                weekday: &#39;long&#39;,
                year: &#39;numeric&#39;,
                month: &#39;long&#39;,
                day: &#39;numeric&#39;,
              })}{&#39; &#39;}
              • {currentTime.toLocaleTimeString()}
            </p>
            <div className=&quot;mt-2 flex items-center space-x-2&quot;>
              <div className=&quot;w-2 h-2 bg-green-500 rounded-full animate-pulse&quot;></div>
              <span className=&quot;text-green-400 text-sm font-medium&quot;>Dashboard Online</span>
            </div>
          </div>
          <div className=&quot;flex items-center space-x-4&quot;>
            <button
              onClick={() => setIsSettingsOpen(true)}
              className=&quot;p-2 bg-glass backdrop-blur-md border border-luxury-gold/20 rounded-xl hover:border-luxury-gold/40 transition-all duration-300&quot;
            >
              <Settings className=&quot;w-5 h-5 text-luxury-gold&quot; />
            </button>
            <button
              onClick={() => {
                setStats((prevStats) => ({
                  ...prevStats,
                  totalRevenue: prevStats.totalRevenue + Math.floor(Math.random() * 50000),
                  hotLeads: prevStats.hotLeads + Math.floor(Math.random() * 5),
                  activeSubscriptions:
                    prevStats.activeSubscriptions + Math.floor(Math.random() * 3),
                }));
              }}
              className=&quot;p-2 bg-glass backdrop-blur-md border border-luxury-gold/20 rounded-xl hover:border-luxury-gold/40 transition-all duration-300&quot;
            >
              <RefreshCw className=&quot;w-5 h-5 text-luxury-gold&quot; />
            </button>
            <div className=&quot;bg-glass backdrop-blur-md border border-luxury-gold/20 rounded-xl px-4 py-2&quot;>
              <div className=&quot;flex items-center space-x-2&quot;>
                <Crown className=&quot;w-5 h-5 text-luxury-gold&quot; />
                <span className=&quot;text-luxury-light font-semibold&quot;>SUGGESTLY ELITE</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <div className=&quot;grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8&quot;>
          <StatCard
            title=&quot;Total Revenue&quot;
            value={stats.totalRevenue}
            change={18.7}
            icon={DollarSign}
            color=&quot;from-green-600 to-emerald-500&quot;
          />
          <StatCard
            title=&quot;Active Subscriptions&quot;
            value={stats.activeSubscriptions}
            change={12.3}
            icon={Users}
            color=&quot;from-blue-600 to-cyan-500&quot;
          />
          <StatCard
            title=&quot;Conversion Rate&quot;
            value={`${stats.conversionRate}%`}
            change={5.2}
            icon={Star}
            color=&quot;from-purple-600 to-pink-500&quot;
          />
          <StatCard
            title=&quot;Hot Leads&quot;
            value={stats.hotLeads}
            change={-2.1}
            icon={TrendingUp}
            color=&quot;from-red-600 to-orange-500&quot;
          />
        </div>

        <div className=&quot;grid grid-cols-1 lg:grid-cols-3 gap-8&quot;>
          {/* Revenue Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className=&quot;lg:col-span-2 bg-glass backdrop-blur-md border border-luxury-gold/20 rounded-2xl p-6&quot;
          >
            <div className=&quot;flex items-center justify-between mb-6&quot;>
              <h3 className=&quot;text-xl font-display font-bold text-luxury-light&quot;>Revenue Trends</h3>
              <div className=&quot;flex items-center space-x-2 text-luxury-gold&quot;>
                <BarChart3 className=&quot;w-5 h-5&quot; />
                <span className=&quot;text-sm&quot;>Last 6 Months</span>
              </div>
            </div>
            <div className=&quot;h-64 flex items-end justify-between space-x-2&quot;>
              {revenueData.map((data, index) => (
                <div key={data.month} className=&quot;flex-1 flex flex-col items-center&quot;>
                  <div className=&quot;w-full bg-luxury-darker rounded-t-lg relative&quot;>
                    <div
                      className=&quot;bg-gradient-to-t from-luxury-gold to-yellow-500 rounded-t-lg transition-all duration-500&quot;
                      style={{
                        height: `${(data.revenue / 3000000) * 100}%`,
                        minHeight: &#39;20px&#39;,
                      }}
                    />
                  </div>
                  <span className=&quot;text-xs text-luxury-gray mt-2&quot;>{data.month}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Lead Sources */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className=&quot;bg-glass backdrop-blur-md border border-luxury-gold/20 rounded-2xl p-6&quot;
          >
            <div className=&quot;flex items-center justify-between mb-6&quot;>
              <h3 className=&quot;text-xl font-display font-bold text-luxury-light&quot;>Lead Sources</h3>
              <PieChart className=&quot;w-5 h-5 text-luxury-gold&quot; />
            </div>
            <div className=&quot;space-y-4&quot;>
              {leadSources.map((source, index) => (
                <div key={source.source} className=&quot;flex items-center justify-between&quot;>
                  <div className=&quot;flex items-center space-x-3&quot;>
                    <div className={`w-4 h-4 bg-gradient-to-r ${source.color} rounded-full`} />
                    <span className=&quot;text-luxury-gray text-sm&quot;>{source.source}</span>
                  </div>
                  <span className=&quot;text-luxury-light font-semibold&quot;>{source.percentage}%</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Recent Hot Leads */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className=&quot;mt-8&quot;
        >
          <div className=&quot;flex items-center justify-between mb-6&quot;>
            <h3 className=&quot;text-2xl font-display font-bold text-luxury-light&quot;>Recent Hot Leads</h3>
            <div className=&quot;flex items-center space-x-2 text-luxury-gold&quot;>
              <Activity className=&quot;w-5 h-5&quot; />
              <span className=&quot;text-sm&quot;>Live Updates</span>
            </div>
          </div>
          <div className=&quot;grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4&quot;>
            {recentLeads.map((lead, index) => (
              <LeadCard key={lead.id} lead={lead} />
            ))}
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className=&quot;mt-8 bg-glass backdrop-blur-md border border-luxury-gold/20 rounded-2xl p-6&quot;
        >
          <h3 className=&quot;text-xl font-display font-bold text-luxury-light mb-6&quot;>Quick Actions</h3>
          <div className=&quot;grid grid-cols-1 md:grid-cols-4 gap-4&quot;>
            {[
              {
                icon: Mail,
                label: &#39;Send Follow-up&#39;,
                color: &#39;from-blue-600 to-cyan-500&#39;,
                action: () => alert(&#39;Follow-up email template opened&#39;),
              },
              {
                icon: Phone,
                label: &#39;Schedule Call&#39;,
                color: &#39;from-green-600 to-emerald-500&#39;,
                action: () => alert(&#39;Calendar scheduling opened&#39;),
              },
              {
                icon: MessageSquare,
                label: &#39;Create Proposal&#39;,
                color: &#39;from-purple-600 to-pink-500&#39;,
                action: () => alert(&#39;Proposal builder launched&#39;),
              },
              {
                icon: Star,
                label: &#39;Mark Priority&#39;,
                color: &#39;from-yellow-500 to-orange-500&#39;,
                action: () => alert(&#39;Priority management opened&#39;),
              },
            ].map((action, index) => (
              <button
                key={action.label}
                onClick={action.action}
                className=&quot;flex items-center space-x-3 p-4 bg-luxury-darker border border-luxury-gold/20 rounded-xl hover:border-luxury-gold/40 transition-all duration-300 group&quot;
              >
                <div
                  className={`w-10 h-10 bg-gradient-to-r ${action.color} rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                >
                  <action.icon className=&quot;w-5 h-5 text-white&quot; />
                </div>
                <span className=&quot;text-luxury-light font-medium&quot;>{action.label}</span>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Service Status Monitoring */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className=&quot;mt-8 bg-glass backdrop-blur-md border border-luxury-gold/20 rounded-2xl p-6&quot;
        >
          <div className=&quot;flex items-center justify-between mb-6&quot;>
            <h3 className=&quot;text-xl font-display font-bold text-luxury-light&quot;>Service Status</h3>
            <button
              onClick={() => (window.location.href = &#39;/security&#39;)}
              className=&quot;flex items-center space-x-2 px-4 py-2 bg-luxury-gold/10 border border-luxury-gold/30 rounded-lg hover:bg-luxury-gold/20 transition-colors&quot;
            >
              <Shield className=&quot;w-4 h-4 text-luxury-gold&quot; />
              <span className=&quot;text-luxury-gold&quot;>Security Center</span>
            </button>
          </div>
          <div className=&quot;grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4&quot;>
            {[
              {
                id: &#39;ai-strategy&#39;,
                name: &#39;AI Strategy&#39;,
                status: &#39;operational&#39;,
                icon: Crown,
                color: &#39;from-luxury-gold to-yellow-500&#39;,
              },
              {
                id: &#39;quantum&#39;,
                name: &#39;Quantum Computing&#39;,
                status: &#39;operational&#39;,
                icon: Zap,
                color: &#39;from-purple-600 to-pink-500&#39;,
              },
              {
                id: &#39;neural&#39;,
                name: &#39;Neural Networks&#39;,
                status: &#39;operational&#39;,
                icon: Brain,
                color: &#39;from-blue-600 to-cyan-500&#39;,
              },
              {
                id: &#39;custom&#39;,
                name: &#39;Custom Development&#39;,
                status: &#39;operational&#39;,
                icon: Cpu,
                color: &#39;from-indigo-600 to-purple-500&#39;,
              },
            ].map((service, index) => (
              <div
                key={service.id}
                className=&quot;flex items-center justify-between p-4 bg-luxury-darker border border-luxury-gold/20 rounded-xl&quot;
              >
                <div className=&quot;flex items-center space-x-3&quot;>
                  <div
                    className={`w-8 h-8 bg-gradient-to-r ${service.color} rounded-lg flex items-center justify-center`}
                  >
                    <service.icon className=&quot;w-4 h-4 text-white&quot; />
                  </div>
                  <div>
                    <div className=&quot;text-luxury-light font-medium text-sm&quot;>{service.name}</div>
                    <div className=&quot;flex items-center space-x-1&quot;>
                      <div className=&quot;w-2 h-2 bg-green-500 rounded-full&quot;></div>
                      <span className=&quot;text-luxury-gray text-xs&quot;>Operational</span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => {
                    // Navigate to security center for service fix
                    window.location.href = &#39;/security&#39;;
                  }}
                  className=&quot;p-2 bg-luxury-gold/10 border border-luxury-gold/30 rounded-lg hover:bg-luxury-gold/20 transition-colors&quot;
                  title=&quot;Fix Service&quot;
                >
                  <Wrench className=&quot;w-4 h-4 text-luxury-gold&quot; />
                </button>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Settings Panel */}
      <SettingsPanel
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        settings={dashboardSettings}
        onSave={handleSaveSettings}
        title=&quot;Dashboard Settings&quot;
      />
    </div>
  );
};

export default Dashboard;
