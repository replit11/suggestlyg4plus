import React, { useState, useEffect } from &#39;react&#39;;
import { motion, AnimatePresence } from &#39;framer-motion&#39;;
import { BarChart3, TrendingUp, CheckCircle, AlertTriangle, Loader2 } from &#39;lucide-react&#39;;
import quantumService from &#39;../services/quantumService&#39;;

const PerformanceDashboard = ($2) => {
  const [metrics, setMetrics] = useState({
    cpu: 45,
    memory: 68,
    network: 32,
    disk: 23,
    responseTime: 120,
    uptime: 99.8,
    quantumStatus: &#39;connected&#39;,
    activeConnections: 156,
    errorRate: 0.2,
    throughput: 2.4,
  });

  const [quantumMetrics, setQuantumMetrics] = useState({
    providerStatus: &#39;connected&#39;,
    circuitExecution: 85,
    qubitUtilization: 72,
    errorCorrection: 98.5,
    coherenceTime: 45,
    gateFidelity: 99.2,
  });

  const [alerts, setAlerts] = useState([
    {
      id: 1,
      type: &#39;warning&#39;,
      message: &#39;Memory usage approaching threshold&#39;,
      time: &#39;2 min ago&#39;,
    },
    {
      id: 2,
      type: &#39;info&#39;,
      message: &#39;Quantum circuit optimization completed&#39;,
      time: &#39;5 min ago&#39;,
    },
  ]);

  const [timeRange, setTimeRange] = useState(&#39;1h&#39;);
  const [isExpanded, setIsExpanded] = useState(false);

  // Simulate real-time metrics updates
  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics((prev) => ({
        ...prev,
        cpu: Math.max(10, Math.min(95, prev.cpu + (Math.random() - 0.5) * 10)),
        memory: Math.max(20, Math.min(90, prev.memory + (Math.random() - 0.5) * 5)),
        network: Math.max(15, Math.min(80, prev.network + (Math.random() - 0.5) * 8)),
        responseTime: Math.max(50, Math.min(300, prev.responseTime + (Math.random() - 0.5) * 20)),
        activeConnections: Math.max(
          100,
          Math.min(200, prev.activeConnections + (Math.random() - 0.5) * 10)
        ),
      }));

      setQuantumMetrics((prev) => ({
        ...prev,
        circuitExecution: Math.max(
          60,
          Math.min(95, prev.circuitExecution + (Math.random() - 0.5) * 5)
        ),
        qubitUtilization: Math.max(
          50,
          Math.min(85, prev.qubitUtilization + (Math.random() - 0.5) * 3)
        ),
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // Get status color based on metric value
  const getStatusColor = (value, thresholds = { low: 30, medium: 70, high: 90 }) => {
    if (value <= thresholds.low) return &#39;text-green-500&#39;;
    if (value <= thresholds.medium) return &#39;text-yellow-500&#39;;
    return &#39;text-red-500&#39;;
  };

  // Get quantum status color
  const getQuantumStatusColor = (status) => {
    switch (status) {
      case &#39;connected&#39;:
        return &#39;text-green-500&#39;;
      case &#39;connecting&#39;:
        return &#39;text-yellow-500&#39;;
      case &#39;disconnected&#39;:
        return &#39;text-red-500&#39;;
      default:
        return &#39;text-gray-500&#39;;
    }
  };

  // Performance Gauge Component
  const PerformanceGauge = ($2) => {
    const percentage = (value / max) * 100;
    const strokeDasharray = `${percentage}, 100`;

    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className=&quot;relative flex flex-col items-center p-4 bg-white rounded-lg shadow-md border border-gray-200&quot;
      >
        <div className=&quot;flex items-center space-x-2 mb-3&quot;>
          <Icon className={`w-5 h-5 text-${color}-500`} />
          <span className=&quot;text-sm font-medium text-gray-700&quot;>{label}</span>
        </div>

        <div className=&quot;relative w-20 h-20&quot;>
          <svg className=&quot;w-20 h-20 transform -rotate-90&quot; viewBox=&quot;0 0 36 36&quot;>
            <path
              d=&quot;M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831&quot;
              fill=&quot;none&quot;
              stroke=&quot;#e5e7eb&quot;
              strokeWidth=&quot;3&quot;
            />
            <path
              d=&quot;M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831&quot;
              fill=&quot;none&quot;
              stroke={`var(--color-${color})`}
              strokeWidth=&quot;3&quot;
              strokeDasharray={strokeDasharray}
              strokeLinecap=&quot;round&quot;
              className=&quot;transition-all duration-1000 ease-out&quot;
            />
          </svg>
          <div className=&quot;absolute inset-0 flex items-center justify-center&quot;>
            <span className={`text-lg font-bold ${getStatusColor(value)}`}>
              {Math.round(value)}%
            </span>
          </div>
        </div>
      </motion.div>
    );
  };

  // Status Light Component
  const StatusLight = ($2) => {
    const getLightColor = () => {
      switch (status) {
        case &#39;online&#39;:
          return &#39;bg-green-500&#39;;
        case &#39;warning&#39;:
          return &#39;bg-yellow-500&#39;;
        case &#39;error&#39;:
          return &#39;bg-red-500&#39;;
        case &#39;offline&#39;:
          return &#39;bg-gray-400&#39;;
        default:
          return &#39;bg-gray-400&#39;;
      }
    };

    return (
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className=&quot;flex items-center space-x-3 p-3 bg-white rounded-lg shadow-sm border border-gray-200&quot;
      >
        <div className={`w-3 h-3 rounded-full ${getLightColor()} animate-pulse`} />
        <div>
          <div className=&quot;text-sm font-medium text-gray-900&quot;>{label}</div>
          <div className=&quot;text-xs text-gray-500&quot;>{description}</div>
        </div>
      </motion.div>
    );
  };

  // Chart Component (simplified)
  const PerformanceChart = ($2) => {
    const maxValue = Math.max(...data);
    const minValue = Math.min(...data);

    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className=&quot;p-4 bg-white rounded-lg shadow-md border border-gray-200&quot;
      >
        <div className=&quot;flex items-center justify-between mb-3&quot;>
          <h3 className=&quot;text-sm font-medium text-gray-900&quot;>{title}</h3>
          <BarChart3 className={`w-4 h-4 text-${color}-500`} />
        </div>

        <div className=&quot;flex items-end space-x-1 h-20&quot;>
          {data.map((value, index) => {
            const height = ((value - minValue) / (maxValue - minValue)) * 100;
            return (
              <div
                key={index}
                className={`flex-1 bg-${color}-500 rounded-t transition-all duration-300`}
                style={{ height: `${Math.max(10, height)}%` }}
              />
            );
          })}
        </div>

        <div className=&quot;flex justify-between text-xs text-gray-500 mt-2&quot;>
          <span>{minValue}</span>
          <span>{maxValue}</span>
        </div>
      </motion.div>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className=&quot;w-full max-w-7xl mx-auto p-6&quot;
    >
      {/* Header */}
      <div className=&quot;flex items-center justify-between mb-6&quot;>
        <div className=&quot;flex items-center space-x-3&quot;>
          <div className=&quot;p-2 bg-blue-100 rounded-lg&quot;>
            <Loader2 className=&quot;w-6 h-6 text-blue-600&quot; />
          </div>
          <div>
            <h1 className=&quot;text-2xl font-bold text-gray-900&quot;>Performance Dashboard</h1>
            <p className=&quot;text-sm text-gray-500&quot;>
              Real-time system monitoring & quantum computing status
            </p>
          </div>
        </div>

        <div className=&quot;flex items-center space-x-4&quot;>
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className=&quot;px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500&quot;
          >
            <option value=&quot;1h&quot;>Last Hour</option>
            <option value=&quot;6h&quot;>Last 6 Hours</option>
            <option value=&quot;24h&quot;>Last 24 Hours</option>
            <option value=&quot;7d&quot;>Last 7 Days</option>
          </select>

          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className=&quot;px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors&quot;
          >
            {isExpanded ? &#39;Collapse&#39; : &#39;Expand&#39;}
          </button>
        </div>
      </div>

      {/* Status Lights Row */}
      <div className=&quot;grid grid-cols-2 md:grid-cols-4 gap-4 mb-6&quot;>
        <StatusLight
          status={metrics.cpu > 80 ? &#39;error&#39; : metrics.cpu > 60 ? &#39;warning&#39; : &#39;online&#39;}
          label=&quot;CPU Usage&quot;
          description={`${Math.round(metrics.cpu)}% utilization`}
        />
        <StatusLight
          status={metrics.memory > 85 ? &#39;error&#39; : metrics.memory > 70 ? &#39;warning&#39; : &#39;online&#39;}
          label=&quot;Memory Usage&quot;
          description={`${Math.round(metrics.memory)}% utilization`}
        />
        <StatusLight
          status={quantumMetrics.providerStatus === &#39;connected&#39; ? &#39;online&#39; : &#39;error&#39;}
          label=&quot;Quantum Provider&quot;
          description={quantumMetrics.providerStatus}
        />
        <StatusLight
          status={
            metrics.responseTime > 200 ? &#39;error&#39; : metrics.responseTime > 150 ? &#39;warning&#39; : &#39;online&#39;
          }
          label=&quot;Response Time&quot;
          description={`${Math.round(metrics.responseTime)}ms`}
        />
      </div>

      {/* Performance Gauges */}
      <div className=&quot;grid grid-cols-2 md:grid-cols-4 gap-6 mb-6&quot;>
        <PerformanceGauge value={metrics.cpu} label=&quot;CPU&quot; icon={Loader2} color=&quot;blue&quot; />
        <PerformanceGauge value={metrics.memory} label=&quot;Memory&quot; icon={Loader2} color=&quot;green&quot; />
        <PerformanceGauge value={metrics.network} label=&quot;Network&quot; icon={Loader2} color=&quot;purple&quot; />
        <PerformanceGauge
          value={quantumMetrics.circuitExecution}
          label=&quot;Quantum Circuits&quot;
          icon={Loader2}
          color=&quot;orange&quot;
        />
      </div>

      {/* Charts and Metrics */}
      <div className=&quot;grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6&quot;>
        <PerformanceChart
          data={[65, 72, 68, 75, 82, 78, 85, 79, 83, 76]}
          title=&quot;CPU Usage Trend&quot;
          color=&quot;blue&quot;
        />
        <PerformanceChart
          data={[45, 52, 48, 55, 62, 58, 65, 59, 63, 56]}
          title=&quot;Memory Usage Trend&quot;
          color=&quot;green&quot;
        />
      </div>

      {/* Quantum Computing Metrics */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className=&quot;bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg p-6 mb-6 border border-purple-200&quot;
      >
        <div className=&quot;flex items-center space-x-3 mb-4&quot;>
          <Loader2 className=&quot;w-6 h-6 text-purple-600&quot; />
          <h2 className=&quot;text-xl font-bold text-gray-900&quot;>Quantum Computing Metrics</h2>
        </div>

        <div className=&quot;grid grid-cols-2 md:grid-cols-4 gap-4&quot;>
          <div className=&quot;text-center&quot;>
            <div className=&quot;text-2xl font-bold text-purple-600&quot;>
              {quantumMetrics.qubitUtilization}%
            </div>
            <div className=&quot;text-sm text-gray-600&quot;>Qubit Utilization</div>
          </div>
          <div className=&quot;text-center&quot;>
            <div className=&quot;text-2xl font-bold text-blue-600&quot;>{quantumMetrics.gateFidelity}%</div>
            <div className=&quot;text-sm text-gray-600&quot;>Gate Fidelity</div>
          </div>
          <div className=&quot;text-center&quot;>
            <div className=&quot;text-2xl font-bold text-green-600&quot;>
              {quantumMetrics.coherenceTime}μs
            </div>
            <div className=&quot;text-sm text-gray-600&quot;>Coherence Time</div>
          </div>
          <div className=&quot;text-center&quot;>
            <div className=&quot;text-2xl font-bold text-orange-600&quot;>
              {quantumMetrics.errorCorrection}%
            </div>
            <div className=&quot;text-sm text-gray-600&quot;>Error Correction</div>
          </div>
        </div>
      </motion.div>

      {/* Alerts */}
      <AnimatePresence>
        {alerts.length > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: &#39;auto&#39; }}
            exit={{ opacity: 0, height: 0 }}
            className=&quot;bg-white rounded-lg shadow-md border border-gray-200 p-4&quot;
          >
            <h3 className=&quot;text-lg font-medium text-gray-900 mb-3&quot;>Recent Alerts</h3>
            <div className=&quot;space-y-2&quot;>
              {alerts.map((alert) => (
                <motion.div
                  key={alert.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className=&quot;flex items-center space-x-3 p-3 bg-gray-50 rounded-lg&quot;
                >
                  {alert.type === &#39;warning&#39; && (
                    <AlertTriangle className=&quot;w-4 h-4 text-yellow-500&quot; />
                  )}
                  {alert.type === &#39;error&#39; && <AlertTriangle className=&quot;w-4 h-4 text-red-500&quot; />}
                  {alert.type === &#39;info&#39; && <CheckCircle className=&quot;w-4 h-4 text-blue-500&quot; />}

                  <div className=&quot;flex-1&quot;>
                    <div className=&quot;text-sm text-gray-900&quot;>{alert.message}</div>
                    <div className=&quot;text-xs text-gray-500&quot;>{alert.time}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default PerformanceDashboard;
