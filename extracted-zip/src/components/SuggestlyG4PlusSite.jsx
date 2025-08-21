import React, { useEffect, useMemo, useRef, useState } from &#39;react&#39;;
import { motion, AnimatePresence } from &#39;framer-motion&#39;;
import { Card, CardContent, CardHeader, CardTitle } from &#39;@/components/ui/card&#39;;
import { Button } from &#39;@/components/ui/button&#39;;
import { Badge } from &#39;@/components/ui/badge&#39;;
import { Input } from &#39;@/components/ui/input&#39;;
import { Tabs, TabsList, TabsTrigger, TabsContent } from &#39;@/components/ui/tabs&#39;;
import {
  Activity,
  Bell,
  CheckCircle2,
  Globe2,
  HeartPulse,
  LineChart as LineChartIcon,
  Loader2,
  Moon,
  Play,
  RefreshCcw,
  Search,
  Settings2,
  ShieldCheck,
  Sparkles,
  Sun,
  Wifi,
  Zap,
  Mic,
  Eye,
  MousePointer,
  Smartphone,
  Monitor,
  Tablet,
  Command,
  TrendingUp,
  Users,
  AlertCircle,
  TrendingDown,
  DollarSign,
  BarChart3,
  Target,
  Brain,
  Cpu,
  Database,
  Network,
  Shield,
  Settings,
  HelpCircle,
  MessageSquare,
  Download,
  Upload,
  RotateCcw,
  Maximize2,
  Minimize2,
  X,
  Plus,
  Minus,
  ArrowUp,
  ArrowDown,
  ChevronRight,
  ChevronLeft,
  Star,
  Clock,
  Calendar,
  Filter,
  SortAsc,
  SortDesc } from &#39;lucide-react&#39;;
import &#39;../styles/UltraPremiumUX.css&#39;;
import liveDataService from &#39;../services/LiveDataService.js&#39;;
import aiService from &#39;../services/AIService.js&#39;;
import commandPaletteService from &#39;../services/CommandPaletteService.js&#39;;
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area } from &#39;recharts&#39;;

// ---------- Ultra‑Premium UX Helpers ----------
const cn = (...args) => args.filter(Boolean).join(&#39; &#39;);

function useDarkMode($2) {
  const [theme, setTheme] = useState(
    typeof window !==&#39;undefined&#39; ? localStorage.getItem(&#39;sg4_theme&#39;) || &#39;dark&#39; : &#39;dark&#39;
  );
  useEffect(() => {
    if (typeof document !==&#39;undefined&#39;) {
      document.documentElement.classList.toggle(&#39;dark&#39;, theme === &#39;dark&#39;);
      localStorage.setItem(&#39;sg4_theme&#39;, theme);
    }
  }, [theme]);
  return { theme, setTheme };
}

// Ultra-Premium UX State Management
function useUltraPremiumUX($2) {
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [voiceNavigation, setVoiceNavigation] = useState(false);
  const [screenSize, setScreenSize] = useState(&#39;desktop&#39;);
  const [aiSuggestions, setAiSuggestions] = useState([]);
  const [accessibilityMode, setAccessibilityMode] = useState(&#39;standard&#39;);

  const parallaxRef = useRef(null);
  const commandPaletteRef = useRef(null);

  // Micro-interactions and animations
  const microInteractions = {
    button: {
      hover: { scale: 1.05, boxShadow: &#39;0 20px 40px rgba(0,0,0,0.1)&#39; },
      tap: { scale: 0.95 },
      transition: { type: &#39;spring&#39;, stiffness: 400, damping: 17 } },
    card: {
      hover: { y: -10, rotateY: 5 },
      transition: { duration: 0.3 } },
    gradient: {
      animate: {
        background: [
          &#39;linear-gradient(45deg, #667eea 0%, #764ba2 100%)&#39;,
          &#39;linear-gradient(45deg, #f093fb 0%, #f5576c 100%)&#39;,
          &#39;linear-gradient(45deg, #4facfe 0%, #00f2fe 100%)&#39;,
          &#39;linear-gradient(45deg, #667eea 0%, #764ba2 100%)&#39;,
        ],
      },
      transition: { duration: 8, repeat: Infinity, ease: &#39;linear&#39; } },
  };

  // AI-Powered Suggestions System
  useEffect(() => {
    const generateAISuggestions = () => {
      const suggestions = [
        {
          id: 1,
          type: &#39;optimization&#39;,
          message: &#39;Portfolio rebalancing recommended based on market trends&#39;,
          priority: &#39;high&#39;,
        },
        {
          id: 2,
          type: &#39;insight&#39;,
          message: &#39;New investment opportunity detected in emerging markets&#39;,
          priority: &#39;medium&#39;,
        },
        {
          id: 3,
          type: &#39;alert&#39;,
          message: &#39;Risk assessment update available for your holdings&#39;,
          priority: &#39;low&#39;,
        },
      ];
      setAiSuggestions(suggestions);
    };

    generateAISuggestions();
    const interval = setInterval(generateAISuggestions, 30000);
    return () => clearInterval(interval);
  }, []);

  // Responsive Design Detection
  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      if (width >= 1920) setScreenSize(&#39;ultra-wide&#39;);
      else if (width >= 1200) setScreenSize(&#39;desktop&#39;);
      else if (width >= 768) setScreenSize(&#39;tablet&#39;);
      else setScreenSize(&#39;mobile&#39;);
    };

    handleResize();
    window.addEventListener(&#39;resize&#39;, handleResize);
    return () => window.removeEventListener(&#39;resize&#39;, handleResize);
  }, []);

  // Command Palette System
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.ctrlKey && e.key === &#39;k&#39;) {
        e.preventDefault();
        setIsCommandPaletteOpen(true);
      }
      if (e.key === &#39;Escape&#39;) {
        setIsCommandPaletteOpen(false);
      }
    };

    document.addEventListener(&#39;keydown&#39;, handleKeyPress);
    return () => document.removeEventListener(&#39;keydown&#39;, handleKeyPress);
  }, []);

  // Voice Navigation System
  useEffect(() => {
    if (voiceNavigation) {
      const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
      recognition.continuous = true;
      recognition.interimResults = true;

      recognition.onresult = (event) => {
        const transcript = Array.from(event.results)
          .map((result) => result[0])
          .map((result) => result.transcript)
          .join(&#39;&#39;);

        if (transcript.includes(&#39;navigate&#39;)) {
          // Handle navigation commands
        }
        if (transcript.includes(&#39;analyze&#39;)) {
          // Handle analysis commands
        }
      };

      recognition.start();
      return () => recognition.stop();
    }
  }, [voiceNavigation]);

  // Parallax Effect
  useEffect(() => {
    const handleScroll = () => {
      if (parallaxRef.current) {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        parallaxRef.current.style.transform = `translateY(${rate}px)`;
      }
    };

    window.addEventListener(&#39;scroll&#39;, handleScroll);
    return () => window.removeEventListener(&#39;scroll&#39;, handleScroll);
  }, []);

  return {
    isCommandPaletteOpen,
    setIsCommandPaletteOpen,
    voiceNavigation,
    setVoiceNavigation,
    screenSize,
    aiSuggestions,
    accessibilityMode,
    setAccessibilityMode,
    parallaxRef,
    commandPaletteRef,
    microInteractions,
  };
}

// ---------- Enhanced Live Data Hook ----------
function useLiveData($2) {
  const [connected, setConnected] = useState(false);
  const [portfolioData, setPortfolioData] = useState(null);
  const [marketData, setMarketData] = useState(null);
  const [analyticsData, setAnalyticsData] = useState(null);
  const [performanceData, setPerformanceData] = useState(null);
  const [aiInsights, setAiInsights] = useState([]);
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    // Initialize live data service
    liveDataService.connect();

    // Subscribe to data streams
    const portfolioCallback = (data) => {
      setPortfolioData(data);
      setConnected(liveDataService.isConnected);
    };

    const marketCallback = (data) => {
      setMarketData(data);
    };

    const analyticsCallback = (data) => {
      setAnalyticsData(data);
    };

    const performanceCallback = (data) => {
      setPerformanceData(data);
    };

    const aiInsightsCallback = (data) => {
      setAiInsights((prev) => [data, ...prev].slice(0, 10));
    };

    const notificationsCallback = (data) => {
      setNotifications((prev) => [data, ...prev].slice(0, 20));
    };

    liveDataService.subscribe(&#39;portfolio&#39;, portfolioCallback);
    liveDataService.subscribe(&#39;market&#39;, marketCallback);
    liveDataService.subscribe(&#39;analytics&#39;, analyticsCallback);
    liveDataService.subscribe(&#39;performance&#39;, performanceCallback);
    liveDataService.subscribe(&#39;aiInsights&#39;, aiInsightsCallback);
    liveDataService.subscribe(&#39;notifications&#39;, notificationsCallback);

    // Update connection status
    const updateConnectionStatus = () => {
      setConnected(liveDataService.isConnected);
    };

    const interval = setInterval(updateConnectionStatus, 1000);

    return () => {
      clearInterval(interval);
      liveDataService.unsubscribe(&#39;portfolio&#39;, portfolioCallback);
      liveDataService.unsubscribe(&#39;market&#39;, marketCallback);
      liveDataService.unsubscribe(&#39;analytics&#39;, analyticsCallback);
      liveDataService.unsubscribe(&#39;performance&#39;, performanceCallback);
      liveDataService.unsubscribe(&#39;aiInsights&#39;, aiInsightsCallback);
      liveDataService.unsubscribe(&#39;notifications&#39;, notificationsCallback);
    };
  }, []);

  const series = useMemo(() => {
    if (!performanceData) return [];

    // Create time series data for charts
    const data = liveDataService.getStreamData(&#39;performance&#39;);
    return data
      .slice(-50)
      .reverse()
      .map((item, index) => ({
        t: new Date(item.timestamp).toLocaleTimeString(),
        v: item.latency || Math.random() * 100,
        throughput: item.throughput || Math.random() * 1000,
        uptime: item.uptime || 99.9,
      }));
  }, [performanceData]);

  return {
    connected,
    portfolioData,
    marketData,
    analyticsData,
    performanceData,
    aiInsights,
    notifications,
    series,
    liveDataService,
  };
}

// ---------- Ultra-Premium Parallax Background ----------
function UltraPremiumBackground($2) {
  return (
    <div ref={parallaxRef} className=&quot;parallax-layers&quot;>
      <motion.div
        className=&quot;gradient-layer&quot;
        animate={microInteractions.gradient.animate}
        transition={microInteractions.gradient.transition}
      />
      <div className=&quot;particle-layer&quot;>
        {[...Array(50)].map((_, i) => (
          <motion.div
            key={i}
            className=&quot;particle&quot;
            animate={{
              x: [0, 100, 0],
              y: [0, -100, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>
    </div>
  );
}

// ---------- AI-Powered Suggestions Panel ----------
function AISuggestionsPanel($2) {
  return (
    <AnimatePresence>
      {aiSuggestions.length > 0 && (
        <motion.div
          className=&quot;ai-suggestions-panel&quot;
          initial={{ x: -400, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -400, opacity: 0 }}
          transition={{ type: &#39;spring&#39;, stiffness: 100 }}
        >
          <div className=&quot;panel-header&quot;>
            <Sparkles className=&quot;ai-icon&quot; />
            <h3>AI Insights</h3>
          </div>
          {aiSuggestions.map((suggestion) => (
            <motion.div
              key={suggestion.id}
              className={`suggestion-item ${suggestion.priority}`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className=&quot;suggestion-content&quot;>
                <span className=&quot;suggestion-type&quot;>{suggestion.type}</span>
                <p>{suggestion.message}</p>
              </div>
              <motion.button
                className=&quot;action-button&quot;
                whileHover={microInteractions.button.hover}
                whileTap={microInteractions.button.tap}
                transition={microInteractions.button.transition}
              >
                <Zap size={16} />
              </motion.button>
            </motion.div>
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ---------- Enhanced Command Palette ----------
function CommandPalette($2) {
  return (
    <AnimatePresence>
      {isCommandPaletteOpen && (
        <motion.div
          className=&quot;command-palette-overlay&quot;
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsCommandPaletteOpen(false)}
        >
          <motion.div
            ref={commandPaletteRef}
            className=&quot;command-palette&quot;
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className=&quot;palette-header&quot;>
              <Command size={20} />
              <input
                type=&quot;text&quot;
                placeholder=&quot;Search commands, navigate, or ask AI...&quot;
                value={commandQuery}
                onChange={(e) => setCommandQuery(e.target.value)}
                autoFocus
              />
            </div>
            <div className=&quot;command-suggestions&quot;>
              {commandResults.length > 0 ? (
                commandResults.map((command) => (
                  <div
                    key={command.id}
                    className=&quot;command-item&quot;
                    onClick={() => executeCommand(command.id)}
                  >
                    <div className=&quot;flex items-center justify-between&quot;>
                      <div>
                        <div className=&quot;font-medium&quot;>{command.title}</div>
                        <div className=&quot;text-sm text-gray-500&quot;>{command.description}</div>
                      </div>
                      <div className=&quot;flex items-center gap-2&quot;>
                        <span className=&quot;text-xs bg-gray-100 px-2 py-1 rounded&quot;>
                          {command.category}
                        </span>
                        {command.shortcut && (
                          <span className=&quot;text-xs text-gray-400&quot;>{command.shortcut}</span>
                        )}
                      </div>
                    </div>
                  </div>
                ))
              ) : commandQuery ? (
                <div className=&quot;p-4 text-center text-gray-500&quot;>
                  No commands found for &quot;{commandQuery}&quot;
                </div>
              ) : (
                <>
                  <div className=&quot;command-group&quot;>
                    <h4>Quick Actions</h4>
                    <div className=&quot;command-item&quot; onClick={() => executeCommand(&#39;ai_analysis&#39;)}>
                      <Brain className=&quot;h-4 w-4 mr-2&quot; />
                      AI Analysis
                    </div>
                    <div className=&quot;command-item&quot; onClick={() => executeCommand(&#39;generate_report&#39;)}>
                      <BarChart3 className=&quot;h-4 w-4 mr-2&quot; />
                      Generate Report
                    </div>
                    <div
                      className=&quot;command-item&quot;
                      onClick={() => executeCommand(&#39;optimize_portfolio&#39;)}
                    >
                      <Target className=&quot;h-4 w-4 mr-2&quot; />
                      Optimize Portfolio
                    </div>
                  </div>
                  <div className=&quot;command-group&quot;>
                    <h4>Navigation</h4>
                    <div className=&quot;command-item&quot; onClick={() => executeCommand(&#39;dashboard&#39;)}>
                      <Activity className=&quot;h-4 w-4 mr-2&quot; />
                      Dashboard
                    </div>
                    <div className=&quot;command-item&quot; onClick={() => executeCommand(&#39;portfolio&#39;)}>
                      <DollarSign className=&quot;h-4 w-4 mr-2&quot; />
                      Portfolio
                    </div>
                    <div className=&quot;command-item&quot; onClick={() => executeCommand(&#39;analytics&#39;)}>
                      <LineChartIcon className=&quot;h-4 w-4 mr-2&quot; />
                      Analytics
                    </div>
                  </div>
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ---------- Accessibility Controls ----------
function AccessibilityControls($2) {
  return (
    <motion.div
      className=&quot;accessibility-controls&quot;
      initial={{ x: 100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ delay: 0.4 }}
    >
      <motion.button
        className={`control-button ${voiceNavigation ? &#39;active&#39; : &#39;&#39;}`}
        onClick={() => setVoiceNavigation(!voiceNavigation)}
        whileHover={microInteractions.button.hover}
        whileTap={microInteractions.button.tap}
        transition={microInteractions.button.transition}
        title=&quot;Voice Navigation&quot;
      >
        <Mic size={20} />
      </motion.button>

      <motion.button
        className=&quot;control-button&quot;
        onClick={() => setAccessibilityMode(accessibilityMode === &#39;aaa&#39; ? &#39;standard&#39; : &#39;aaa&#39;)}
        whileHover={microInteractions.button.hover}
        whileTap={microInteractions.button.tap}
        transition={microInteractions.button.transition}
        title=&quot;Accessibility Mode&quot;
      >
        <Eye size={20} />
      </motion.button>

      <motion.button
        className=&quot;control-button&quot;
        onClick={() => setIsCommandPaletteOpen(true)}
        whileHover={microInteractions.button.hover}
        whileTap={microInteractions.button.tap}
        transition={microInteractions.button.transition}
        title=&quot;Command Palette (Ctrl+K)&quot;
      >
        <Command size={20} />
      </motion.button>
    </motion.div>
  );
}

// ---------- Device Indicators ----------
function DeviceIndicators($2) {
  return (
    <div className=&quot;device-indicators&quot;>
      <div className={`indicator ${screenSize === &#39;ultra-wide&#39; ? &#39;active&#39; : &#39;&#39;}`}>
        <Monitor size={16} />
        <span>Ultra-Wide</span>
      </div>
      <div className={`indicator ${screenSize === &#39;desktop&#39; ? &#39;active&#39; : &#39;&#39;}`}>
        <Monitor size={16} />
        <span>Desktop</span>
      </div>
      <div className={`indicator ${screenSize === &#39;tablet&#39; ? &#39;active&#39; : &#39;&#39;}`}>
        <Tablet size={16} />
        <span>Tablet</span>
      </div>
      <div className={`indicator ${screenSize === &#39;mobile&#39; ? &#39;active&#39; : &#39;&#39;}`}>
        <Smartphone size={16} />
        <span>Mobile</span>
      </div>
    </div>
  );
}

// ---------- Contextual Tooltips ----------
function ContextualTooltips($2) {
  return (
    <div className=&quot;contextual-tooltips&quot;>
      <motion.div
        className=&quot;tooltip&quot;
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
      >
        <MousePointer size={16} />
        <span>Hover for micro-interactions</span>
      </motion.div>
    </div>
  );
}

// ---------- Layout ----------
export default function SuggestlyG4PlusSite($2) {
  const { theme, setTheme } = useDarkMode();

  // Enhanced Live Data Integration
  const {
    connected,
    portfolioData,
    marketData,
    analyticsData,
    performanceData,
    aiInsights,
    notifications,
    series,
    liveDataService,
  } = useLiveData();

  // Ultra-Premium UX Integration
  const {
    isCommandPaletteOpen,
    setIsCommandPaletteOpen,
    voiceNavigation,
    setVoiceNavigation,
    screenSize,
    aiSuggestions,
    accessibilityMode,
    setAccessibilityMode,
    parallaxRef,
    commandPaletteRef,
    microInteractions,
  } = useUltraPremiumUX();

  // Command Palette Integration
  const [commandQuery, setCommandQuery] = useState(&#39;&#39;);
  const [commandResults, setCommandResults] = useState([]);
  const [selectedCommand, setSelectedCommand] = useState(null);

  // Enhanced AI Integration
  const [aiAnalysisRunning, setAiAnalysisRunning] = useState(false);
  const [aiResults, setAiResults] = useState(null);

  // Handle command palette search
  const handleCommandSearch = (query) => {
    setCommandQuery(query);
    if (query.trim()) {
      const results = commandPaletteService.searchCommands(query);
      setCommandResults(results);
    } else {
      setCommandResults([]);
    }
  };

  // Execute command
  const executeCommand = async (commandId) => {
    try {
      const result = await commandPaletteService.executeCommand(commandId);
      if (result.success) {
        setIsCommandPaletteOpen(false);
        setCommandQuery(&#39;&#39;);
        setCommandResults([]);
      } else {
        }
    } catch (error) {
      }
  };

  // Run AI Analysis
  const runAIAnalysis = async () => {
    setAiAnalysisRunning(true);
    try {
      const data = {
        portfolio: portfolioData,
        market: marketData,
        performance: performanceData,
      };
      const insights = await aiService.generateInsights(data);
      setAiResults(insights);
    } catch (error) {
      } finally {
      setAiAnalysisRunning(false);
    }
  };

  // Effect for command search
  useEffect(() => {
    handleCommandSearch(commandQuery);
  }, [commandQuery]);

  // Initialize command palette service
  useEffect(() => {
    // Set up global keyboard shortcuts
    const handleKeyPress = (event) => {
      commandPaletteService.handleKeyPress(event);
    };

    document.addEventListener(&#39;keydown&#39;, handleKeyPress);
    return () => document.removeEventListener(&#39;keydown&#39;, handleKeyPress);
  }, []);

  return (
    <div className=&quot;min-h-screen bg-white text-zinc-900 antialiased transition-colors duration-300 dark:bg-zinc-950 dark:text-zinc-50&quot;>
      {/* Ultra-Premium Background */}
      <UltraPremiumBackground parallaxRef={parallaxRef} microInteractions={microInteractions} />

      {/* AI-Powered Suggestions Panel */}
      <AISuggestionsPanel aiSuggestions={aiSuggestions} microInteractions={microInteractions} />

      {/* Command Palette */}
      <CommandPalette
        isCommandPaletteOpen={isCommandPaletteOpen}
        setIsCommandPaletteOpen={setIsCommandPaletteOpen}
        commandPaletteRef={commandPaletteRef}
        commandQuery={commandQuery}
        setCommandQuery={setCommandQuery}
        commandResults={commandResults}
        executeCommand={executeCommand}
      />

      {/* Accessibility Controls */}
      <AccessibilityControls
        voiceNavigation={voiceNavigation}
        setVoiceNavigation={setVoiceNavigation}
        accessibilityMode={accessibilityMode}
        setAccessibilityMode={setAccessibilityMode}
        setIsCommandPaletteOpen={setIsCommandPaletteOpen}
        microInteractions={microInteractions}
      />

      {/* Device Indicators */}
      <DeviceIndicators screenSize={screenSize} />

      {/* Contextual Tooltips */}
      <ContextualTooltips />
      {/* Header */}
      <header className=&quot;sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-white/50 dark:supports-[backdrop-filter]:bg-zinc-950/50 border-b border-zinc-200/50 dark:border-zinc-800/50&quot;>
        <div className=&quot;mx-auto max-w-7xl px-4 sm:px-6 lg:px-8&quot;>
          <div className=&quot;flex items-center justify-between py-3&quot;>
            <div className=&quot;flex items-center gap-3&quot;>
              <div className=&quot;flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-fuchsia-500 text-white shadow-md&quot;>
                <Sparkles className=&quot;h-5 w-5&quot; />
              </div>
              <div className=&quot;font-semibold tracking-tight&quot;>SuggestlyG4+</div>
              <Badge className=&quot;ml-2 rounded-full&quot; variant=&quot;secondary&quot;>
                Ultra • Live
              </Badge>
            </div>

            <div className=&quot;hidden md:flex items-center gap-2&quot;>
              <div className=&quot;relative&quot;>
                <Search className=&quot;pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 opacity-60&quot; />
                <Input placeholder=&quot;Search features, streams, docs…&quot; className=&quot;pl-9 w-64&quot; />
              </div>
              <motion.button
                className=&quot;p-2 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors&quot;
                onClick={() => setIsCommandPaletteOpen(true)}
                whileHover={microInteractions.button.hover}
                whileTap={microInteractions.button.tap}
                transition={microInteractions.button.transition}
                title=&quot;Command Palette (Ctrl+K)&quot;
              >
                <Command className=&quot;h-4 w-4&quot; />
              </motion.button>
              <Button
                variant=&quot;ghost&quot;
                className=&quot;gap-2&quot;
                onClick={() => setTheme(theme === &#39;dark&#39; ? &#39;light&#39; : &#39;dark&#39;)}
                aria-label=&quot;Toggle theme&quot;
              >
                {theme === &#39;dark&#39; ? <Sun className=&quot;h-4 w-4&quot; /> : <Moon className=&quot;h-4 w-4&quot; />}
                <span className=&quot;hidden lg:inline&quot;>Theme</span>
              </Button>
              <motion.div
                whileHover={microInteractions.button.hover}
                whileTap={microInteractions.button.tap}
                transition={microInteractions.button.transition}
              >
                <Button className=&quot;gap-2&quot;>
                  <Play className=&quot;h-4 w-4&quot; />
                  Launch
                </Button>
              </motion.div>
            </div>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className=&quot;relative&quot;>
        <div className=&quot;mx-auto max-w-7xl px-4 sm:px-6 lg:px-8&quot;>
          <div className=&quot;grid items-center gap-10 py-12 md:grid-cols-2 md:py-20&quot;>
            <div>
              <motion.h1
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className=&quot;text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl&quot;
              >
                Ultra‑responsive. Real‑time.{&#39; &#39;}
                <span className=&quot;bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-emerald-500 bg-clip-text text-transparent&quot;>
                  Production‑ready
                </span>
                .
              </motion.h1>
              <p className=&quot;mt-4 text-lg text-zinc-600 dark:text-zinc-300&quot;>
                SuggestlyG4+ is a live, event‑driven experience. Stream data in, visualize
                instantly, and deploy to the edge in minutes.
              </p>
              <div className=&quot;mt-6 flex flex-col gap-3 sm:flex-row&quot;>
                <motion.div
                  whileHover={microInteractions.button.hover}
                  whileTap={microInteractions.button.tap}
                  transition={microInteractions.button.transition}
                >
                  <Button className=&quot;h-11 gap-2 text-base&quot;>
                    <Globe2 className=&quot;h-4 w-4&quot; /> Explore Console
                  </Button>
                </motion.div>
                <motion.div
                  whileHover={microInteractions.button.hover}
                  whileTap={microInteractions.button.tap}
                  transition={microInteractions.button.transition}
                >
                  <Button variant=&quot;secondary&quot; className=&quot;h-11 gap-2 text-base&quot;>
                    <ShieldCheck className=&quot;h-4 w-4&quot; /> Secure Demo
                  </Button>
                </motion.div>
              </div>
              <div className=&quot;mt-6 flex items-center gap-4 text-sm text-zinc-500 dark:text-zinc-400&quot;>
                <div className=&quot;flex items-center gap-2&quot;>
                  <Wifi className=&quot;h-4 w-4&quot; /> Live feed{&#39; &#39;}
                  {connected ? (
                    <span className=&quot;text-emerald-500&quot;>connected</span>
                  ) : (
                    <span className=&quot;text-zinc-400&quot;>simulated</span>
                  )}
                </div>
                <div className=&quot;flex items-center gap-2&quot;>
                  <HeartPulse className=&quot;h-4 w-4&quot; /> 99.99% target uptime
                </div>
                <div className=&quot;flex items-center gap-2&quot;>
                  <ShieldCheck className=&quot;h-4 w-4&quot; /> ISO‑style controls
                </div>
              </div>
            </div>

            {/* Chart Card */}
            <motion.div
              whileHover={microInteractions.card.hover}
              transition={microInteractions.card.transition}
            >
              <Card className=&quot;border-0 bg-gradient-to-br from-zinc-50 to-white shadow-xl ring-1 ring-black/5 dark:from-zinc-900 dark:to-zinc-900/60 dark:ring-white/10&quot;>
                <CardHeader className=&quot;flex flex-row items-center justify-between&quot;>
                  <CardTitle className=&quot;flex items-center gap-2&quot;>
                    <LineChartIcon className=&quot;h-5 w-5&quot; /> Live Metrics
                  </CardTitle>
                  <div className=&quot;flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400&quot;>
                    <RefreshCcw className={cn(&#39;h-4 w-4&#39;, connected ? &#39;animate-spin-slow&#39; : &#39;&#39;)} />
                    {connected ? &#39;realtime&#39; : &#39;simulated&#39;}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className=&quot;h-56 w-full&quot;>
                    <ResponsiveContainer width=&quot;100%&quot; height=&quot;100%&quot;>
                      <AreaChart data={series} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                        <defs>
                          <linearGradient id=&quot;g&quot; x1=&quot;0&quot; y1=&quot;0&quot; x2=&quot;0&quot; y2=&quot;1&quot;>
                            <stop offset=&quot;5%&quot; stopColor=&quot;currentColor&quot; stopOpacity={0.35} />
                            <stop offset=&quot;95%&quot; stopColor=&quot;currentColor&quot; stopOpacity={0.02} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray=&quot;3 3&quot; opacity={0.25} />
                        <XAxis dataKey=&quot;t&quot; tick={{ fontSize: 12 }} />
                        <YAxis tick={{ fontSize: 12 }} domain={[0, 110]} />
                        <Tooltip
                          contentStyle={{
                            background: &#39;hsl(0 0% 100% / 0.9)&#39;,
                            borderRadius: 12,
                            border: &#39;1px solid hsl(240 5% 84%)&#39;,
                          }}
                          labelStyle={{ fontWeight: 600 }}
                        />
                        <Area
                          type=&quot;monotone&quot;
                          dataKey=&quot;v&quot;
                          stroke=&quot;currentColor&quot;
                          fillOpacity={1}
                          fill=&quot;url(#g)&quot;
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                  <div className=&quot;mt-3 grid grid-cols-2 gap-2 text-sm text-zinc-600 dark:text-zinc-300 sm:grid-cols-4&quot;>
                    <div className=&quot;rounded-xl border border-zinc-200 p-3 dark:border-zinc-800&quot;>
                      <div className=&quot;text-xs&quot;>Latency</div>
                      <div className=&quot;text-lg font-semibold&quot;>
                        {(Math.random() * 40 + 20).toFixed(0)} ms
                      </div>
                    </div>
                    <div className=&quot;rounded-xl border border-zinc-200 p-3 dark:border-zinc-800&quot;>
                      <div className=&quot;text-xs&quot;>Throughput</div>
                      <div className=&quot;text-lg font-semibold&quot;>
                        {(Math.random() * 500 + 500).toFixed(0)}/s
                      </div>
                    </div>
                    <div className=&quot;rounded-xl border border-zinc-200 p-3 dark:border-zinc-800&quot;>
                      <div className=&quot;text-xs&quot;>Users</div>
                      <div className=&quot;text-lg font-semibold&quot;>
                        {(Math.random() * 900 + 100).toFixed(0)}
                      </div>
                    </div>
                    <div className=&quot;rounded-xl border border-zinc-200 p-3 dark:border-zinc-800&quot;>
                      <div className=&quot;text-xs&quot;>Model score</div>
                      <div className=&quot;text-lg font-semibold&quot;>
                        {(80 + Math.random() * 20).toFixed(2)}%
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className=&quot;py-8 md:py-12&quot;>
        <div className=&quot;mx-auto max-w-7xl px-4 sm:px-6 lg:px-8&quot;>
          <Tabs defaultValue=&quot;observability&quot; className=&quot;w-full&quot;>
            <TabsList className=&quot;grid w-full grid-cols-2 sm:grid-cols-4&quot;>
              <TabsTrigger value=&quot;observability&quot; className=&quot;gap-2&quot;>
                <Activity className=&quot;h-4 w-4&quot; /> Observability
              </TabsTrigger>
              <TabsTrigger value=&quot;alerts&quot; className=&quot;gap-2&quot;>
                <Bell className=&quot;h-4 w-4&quot; /> Alerts
              </TabsTrigger>
              <TabsTrigger value=&quot;security&quot; className=&quot;gap-2&quot;>
                <ShieldCheck className=&quot;h-4 w-4&quot; /> Security
              </TabsTrigger>
              <TabsTrigger value=&quot;optimize&quot; className=&quot;gap-2&quot;>
                <Settings2 className=&quot;h-4 w-4&quot; /> Optimize
              </TabsTrigger>
            </TabsList>
            <TabsContent value=&quot;observability&quot; className=&quot;mt-6&quot;>
              <div className=&quot;grid gap-6 md:grid-cols-2 lg:grid-cols-3&quot;>
                {[
                  {
                    icon: <LineChartIcon className=&quot;h-5 w-5&quot; />,
                    title: &#39;Live Dashboards&#39;,
                    text: &#39;Stream metrics via WebSocket or SSE. Auto‑retries, graceful degradation, and offline‑safe UI state.&#39;,
                  },
                  {
                    icon: <Wifi className=&quot;h-5 w-5&quot; />,
                    title: &#39;Edge‑first&#39;,
                    text: &#39;Optimized for CDN caching, prefetch hints, and HTTP/3. Deploy anywhere with zero‑config.&#39;,
                  },
                  {
                    icon: <Sparkles className=&quot;h-5 w-5&quot; />,
                    title: &#39;A11y & Perf&#39;,
                    text: &#39;Semantic landmarks, reduced‑motion support, and Lighthouse 95+ targets.&#39;,
                  },
                ].map((f, i) => (
                  <motion.div
                    key={i}
                    whileHover={microInteractions.card.hover}
                    transition={microInteractions.card.transition}
                  >
                    <Card className=&quot;border-0 shadow-lg ring-1 ring-black/5 dark:ring-white/10&quot;>
                      <CardHeader>
                        <CardTitle className=&quot;flex items-center gap-2&quot;>
                          {f.icon}
                          {f.title}
                        </CardTitle>
                      </CardHeader>
                      <CardContent className=&quot;text-zinc-600 dark:text-zinc-300&quot;>
                        {f.text}
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </TabsContent>
            <TabsContent value=&quot;alerts&quot; className=&quot;mt-6&quot;>
              <Card className=&quot;border-0 shadow-lg ring-1 ring-black/5 dark:ring-white/10&quot;>
                <CardContent className=&quot;p-6&quot;>
                  <div className=&quot;flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between&quot;>
                    <div className=&quot;max-w-xl&quot;>
                      <div className=&quot;text-lg font-semibold&quot;>Set threshold alerts in real time</div>
                      <div className=&quot;text-sm text-zinc-500 dark:text-zinc-400&quot;>
                        Notify Slack, email, or webhooks when live metrics breach SLOs.
                      </div>
                    </div>
                    <div className=&quot;flex gap-2&quot;>
                      <Button variant=&quot;secondary&quot; className=&quot;gap-2&quot;>
                        <Bell className=&quot;h-4 w-4&quot; /> Create Alert
                      </Button>
                      <Button className=&quot;gap-2&quot;>
                        <CheckCircle2 className=&quot;h-4 w-4&quot; /> Acknowledge
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value=&quot;security&quot; className=&quot;mt-6&quot;>
              <Card className=&quot;border-0 shadow-lg ring-1 ring-black/5 dark:ring-white/10&quot;>
                <CardContent className=&quot;p-6 text-zinc-600 dark:text-zinc-300&quot;>
                  Runtime config via env‑vars, Content Security Policy (CSP) starter, and secure
                  WebSocket scheme.
                  <pre className=&quot;mt-4 overflow-auto rounded-xl bg-zinc-100 p-3 text-xs dark:bg-zinc-900&quot;>
                    {`# .env
VITE_LIVE_FEED_URL=wss://your-live-endpoint.example/ws
VITE_API_ORIGIN=https://api.suggestlyg4plus.io
`}
                  </pre>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value=&quot;optimize&quot; className=&quot;mt-6&quot;>
              <div className=&quot;grid gap-6 lg:grid-cols-2&quot;>
                <Card className=&quot;border-0 shadow-lg ring-1 ring-black/5 dark:ring-white/10&quot;>
                  <CardHeader>
                    <CardTitle>Runtime Hydration Budget</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width=&quot;100%&quot; height={240}>
                      <LineChart data={series} margin={{ top: 10, right: 10, bottom: 0, left: 0 }}>
                        <CartesianGrid strokeDasharray=&quot;3 3&quot; opacity={0.25} />
                        <XAxis dataKey=&quot;t&quot; tick={{ fontSize: 12 }} />
                        <YAxis tick={{ fontSize: 12 }} domain={[0, 110]} />
                        <Tooltip
                          contentStyle={{
                            background: &#39;hsl(0 0% 100% / 0.9)&#39;,
                            borderRadius: 12,
                            border: &#39;1px solid hsl(240 5% 84%)&#39;,
                          }}
                          labelStyle={{ fontWeight: 600 }}
                        />
                        <Line
                          type=&quot;monotone&quot;
                          dataKey=&quot;v&quot;
                          stroke=&quot;currentColor&quot;
                          dot={false}
                          strokeWidth={2}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
                <Card className=&quot;border-0 shadow-lg ring-1 ring-black/5 dark:ring-white/10&quot;>
                  <CardHeader>
                    <CardTitle>Edge Cache Hints</CardTitle>
                  </CardHeader>
                  <CardContent className=&quot;text-sm text-zinc-600 dark:text-zinc-300&quot;>
                    <ul className=&quot;list-disc pl-5 space-y-1&quot;>
                      <li>
                        Immutable assets with{&#39; &#39;}
                        <code>Cache‑Control: public, max‑age=31536000, immutable</code>
                      </li>
                      <li>Prefetch critical fonts and routes</li>
                      <li>Lazy‑load non‑critical charts & images</li>
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Live Event Stream */}
      <section className=&quot;py-8 md:py-12&quot;>
        <div className=&quot;mx-auto max-w-7xl px-4 sm:px-6 lg:px-8&quot;>
          <div className=&quot;mb-4 flex items-center justify-between&quot;>
            <h2 className=&quot;text-2xl font-bold tracking-tight&quot;>Live Data Feed</h2>
            <div className=&quot;flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400&quot;>
              <span className=&quot;hidden sm:inline&quot;>{notifications.length} notifications</span>
              {connected ? (
                <Badge className=&quot;bg-emerald-600 hover:bg-emerald-600&quot;>Connected</Badge>
              ) : (
                <Badge variant=&quot;outline&quot;>Simulated</Badge>
              )}
            </div>
          </div>

          <div className=&quot;grid gap-4 md:grid-cols-2 lg:grid-cols-3&quot;>
            {notifications.slice(0, 9).map((ev) => (
              <motion.div
                key={ev.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={microInteractions.card.hover}
                transition={microInteractions.card.transition}
              >
                <Card className=&quot;border-0 shadow-lg ring-1 ring-black/5 dark:ring-white/10&quot;>
                  <CardHeader className=&quot;pb-2&quot;>
                    <CardTitle className=&quot;flex items-center gap-2 text-base&quot;>
                      <span className=&quot;inline-flex h-2 w-2 shrink-0 rounded-full bg-emerald-500&quot; />
                      {ev.kind}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className=&quot;space-y-2&quot;>
                    <div className=&quot;text-sm text-zinc-600 dark:text-zinc-300&quot;>
                      {ev.message || ev.title}
                    </div>
                    <div className=&quot;text-xs text-zinc-400&quot;>
                      {new Date(ev.timestamp || ev.ts).toLocaleString()}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Stream Controls */}
          <div className=&quot;mt-6 flex flex-col items-stretch justify-between gap-3 sm:flex-row sm:items-center&quot;>
            <div className=&quot;text-sm text-zinc-500 dark:text-zinc-400&quot;>
              Set <code>VITE_LIVE_FEED_URL</code> to your WebSocket for real production data.
            </div>
            <div className=&quot;flex gap-2&quot;>
              <Button variant=&quot;outline&quot; className=&quot;gap-2&quot;>
                <Loader2 className=&quot;h-4 w-4 animate-spin&quot; />
                Auto‑refresh
              </Button>
              <Button className=&quot;gap-2&quot;>
                <RefreshCcw className=&quot;h-4 w-4&quot; />
                Manual refresh
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className=&quot;border-t border-zinc-200/60 py-10 dark:border-zinc-800/60&quot;>
        <div className=&quot;mx-auto max-w-7xl px-4 sm:px-6 lg:px-8&quot;>
          <div className=&quot;grid gap-6 sm:grid-cols-2 lg:grid-cols-4&quot;>
            <div>
              <div className=&quot;text-lg font-semibold&quot;>SuggestlyG4+</div>
              <p className=&quot;mt-2 text-sm text-zinc-600 dark:text-zinc-400&quot;>
                Live, responsive, and secure by design.
              </p>
            </div>
            <div>
              <div className=&quot;text-sm font-semibold&quot;>Product</div>
              <ul className=&quot;mt-2 space-y-1 text-sm text-zinc-600 dark:text-zinc-400&quot;>
                <li>Console</li>
                <li>Docs</li>
                <li>Changelog</li>
              </ul>
            </div>
            <div>
              <div className=&quot;text-sm font-semibold&quot;>Company</div>
              <ul className=&quot;mt-2 space-y-1 text-sm text-zinc-600 dark:text-zinc-400&quot;>
                <li>About</li>
                <li>Security</li>
                <li>Contact</li>
              </ul>
            </div>
            <div>
              <div className=&quot;text-sm font-semibold&quot;>Status</div>
              <div className=&quot;mt-2 inline-flex items-center gap-2 rounded-full bg-emerald-600/10 px-3 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-400&quot;>
                <span className=&quot;h-1.5 w-1.5 rounded-full bg-emerald-500&quot; /> All systems normal
              </div>
            </div>
          </div>
          <div className=&quot;mt-8 text-xs text-zinc-400&quot;>
            © {new Date().getFullYear()} SuggestlyG4+. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

// ---------- Additional Styles (Tailwind utilities already available) ----------
// Add to your tailwind.config if desired:
// theme: { extend: { animation: { &#39;spin-slow&#39;: &#39;spin 3s linear infinite&#39; } } }
