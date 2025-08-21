import React, { useState, useCallback } from &#39;react&#39;;
import { motion } from &#39;framer-motion&#39;;
import toast from &#39;react-hot-toast&#39;;
import {
  Crown,
  Shield,
  Zap,
  Sparkles,
  Cable,
  CheckCircle,
  AlertCircle,
  Database,
  Music,
  Radio,
  Unlink,
  Download,
  Upload,
  Search,
  Clock,
  Disc,
  Server,
  Cpu,
  HardDrive,
  Usb,
  Target,
  Wifi } from &#39;lucide-react&#39;;

const DAWConnector = ($2) => {
  const [isConnected, setIsConnected] = useState(false);
  const [selectedDAW, setSelectedDAW] = useState(&#39;&#39;);
  const [connectionStatus, setConnectionStatus] = useState(&#39;disconnected&#39;);
  const [pluginStatus, setPluginStatus] = useState(&#39;not-installed&#39;);
  const [syncMode, setSyncMode] = useState(&#39;realtime&#39;);
  const [bufferSize, setBufferSize] = useState(512);
  const [sampleRate, setSampleRate] = useState(48000);
  const [latency, setLatency] = useState(0);
  const [isScanning, setIsScanning] = useState(false);

  // Supported DAWs
  const supportedDAWs = [
    {
      id: &#39;protools&#39;,
      name: &#39;Pro Tools Ultimate&#39;,
      icon: Database,
      versions: [&#39;Pro Tools 2023.12&#39;, &#39;Pro Tools 2023.9&#39;, &#39;Pro Tools 2023.6&#39;],
      pluginFormats: [&#39;AAX&#39;, &#39;VST3&#39;],
      status: &#39;premium&#39;,
      description: &#39;Industry Standard Professional DAW&#39;,
    },
    {
      id: &#39;cubase&#39;,
      name: &#39;Steinberg Cubase Pro&#39;,
      icon: Music,
      versions: [&#39;Cubase 13&#39;, &#39;Cubase 12&#39;, &#39;Cubase 11&#39;],
      pluginFormats: [&#39;VST3&#39;, &#39;VST2&#39;, &#39;AU&#39;],
      status: &#39;premium&#39;,
      description: &#39;Professional Music Production Suite&#39;,
    },
    {
      id: &#39;logic&#39;,
      name: &#39;Logic Pro X&#39;,
      icon: Radio,
      versions: [&#39;Logic Pro X 10.8&#39;, &#39;Logic Pro X 10.7&#39;, &#39;Logic Pro X 10.6&#39;],
      pluginFormats: [&#39;AU&#39;, &#39;VST3&#39;],
      status: &#39;premium&#39;,
      description: &quot;Apple&#39;s Professional DAW&quot;,
    },
    {
      id: &#39;ableton&#39;,
      name: &#39;Ableton Live Suite&#39;,
      icon: Disc,
      versions: [&#39;Live 12&#39;, &#39;Live 11&#39;, &#39;Live 10&#39;],
      pluginFormats: [&#39;VST3&#39;, &#39;VST2&#39;, &#39;AU&#39;],
      status: &#39;premium&#39;,
      description: &#39;Creative Music Production Platform&#39;,
    },
    {
      id: &#39;nuendo&#39;,
      name: &#39;Steinberg Nuendo&#39;,
      icon: Server,
      versions: [&#39;Nuendo 13&#39;, &#39;Nuendo 12&#39;, &#39;Nuendo 11&#39;],
      pluginFormats: [&#39;VST3&#39;, &#39;VST2&#39;, &#39;AU&#39;],
      status: &#39;premium&#39;,
      description: &#39;Professional Post-Production DAW&#39;,
    },
    {
      id: &#39;studioone&#39;,
      name: &#39;PreSonus Studio One&#39;,
      icon: Cpu,
      versions: [&#39;Studio One 6&#39;, &#39;Studio One 5&#39;, &#39;Studio One 4&#39;],
      pluginFormats: [&#39;VST3&#39;, &#39;VST2&#39;, &#39;AU&#39;],
      status: &#39;premium&#39;,
      description: &#39;Modern Professional DAW&#39;,
    },
    {
      id: &#39;bitwig&#39;,
      name: &#39;Bitwig Studio&#39;,
      icon: HardDrive,
      versions: [&#39;Bitwig 5&#39;, &#39;Bitwig 4&#39;, &#39;Bitwig 3&#39;],
      pluginFormats: [&#39;VST3&#39;, &#39;VST2&#39;, &#39;AU&#39;],
      status: &#39;premium&#39;,
      description: &#39;Modular Music Production System&#39;,
    },
    {
      id: &#39;reaper&#39;,
      name: &#39;REAPER&#39;,
      icon: Usb,
      versions: [&#39;REAPER 7&#39;, &#39;REAPER 6&#39;, &#39;REAPER 5&#39;],
      pluginFormats: [&#39;VST3&#39;, &#39;VST2&#39;, &#39;AU&#39;],
      status: &#39;professional&#39;,
      description: &#39;Powerful & Flexible DAW&#39;,
    },
    {
      id: &#39;flstudio&#39;,
      name: &#39;FL Studio&#39;,
      icon: Music,
      versions: [&#39;FL Studio 21&#39;, &#39;FL Studio 20&#39;, &#39;FL Studio 12&#39;],
      pluginFormats: [&#39;VST3&#39;, &#39;VST2&#39;],
      status: &#39;standard&#39;,
      description: &#39;Pattern-Based Music Production&#39;,
    },
  ];

  // Connection types
  const connectionTypes = [
    {
      id: &#39;vst3&#39;,
      name: &#39;VST3 Plugin&#39;,
      icon: Cpu,
      description: &#39;Native VST3 integration&#39;,
    },
    {
      id: &#39;vst2&#39;,
      name: &#39;VST2 Plugin&#39;,
      icon: HardDrive,
      description: &#39;Legacy VST2 support&#39;,
    },
    {
      id: &#39;au&#39;,
      name: &#39;Audio Unit&#39;,
      icon: Usb,
      description: &#39;macOS Audio Unit format&#39;,
    },
    {
      id: &#39;aax&#39;,
      name: &#39;AAX Plugin&#39;,
      icon: Shield,
      description: &#39;Pro Tools AAX format&#39;,
    },
    {
      id: &#39;midi&#39;,
      name: &#39;MIDI Bridge&#39;,
      icon: Cable,
      description: &#39;MIDI control integration&#39;,
    },
    {
      id: &#39;osc&#39;,
      name: &#39;OSC Bridge&#39;,
      icon: Wifi,
      description: &#39;Open Sound Control&#39;,
    },
  ];

  // Plugin installation status
  const pluginStatuses = {
    &#39;not-installed&#39;: {
      label: &#39;Not Installed&#39;,
      color: &#39;text-red-400&#39;,
      icon: AlertCircle,
    },
    installing: {
      label: &#39;Installing...&#39;,
      color: &#39;text-yellow-400&#39;,
      icon: Clock,
    },
    installed: {
      label: &#39;Installed&#39;,
      color: &#39;text-green-400&#39;,
      icon: CheckCircle,
    },
    error: {
      label: &#39;Installation Error&#39;,
      color: &#39;text-red-400&#39;,
      icon: AlertCircle,
    } };

  // DAW status indicators
  const dawStatuses = {
    premium: {
      label: &#39;Premium&#39;,
      color: &#39;text-luxury-gold&#39;,
      bgColor: &#39;bg-luxury-gold/20&#39;,
      borderColor: &#39;border-luxury-gold/50&#39;,
      icon: Crown,
    },
    professional: {
      label: &#39;Professional&#39;,
      color: &#39;text-blue-400&#39;,
      bgColor: &#39;bg-blue-400/20&#39;,
      borderColor: &#39;border-blue-400/50&#39;,
      icon: Shield,
    },
    standard: {
      label: &#39;Standard&#39;,
      color: &#39;text-gray-400&#39;,
      bgColor: &#39;bg-gray-400/20&#39;,
      borderColor: &#39;border-gray-400/50&#39;,
      icon: Target,
    } };

  // Scan for DAWs
  const scanForDAWs = useCallback(async () => {
    setIsScanning(true);
    setConnectionStatus(&#39;scanning&#39;);

    // Simulate scanning process
    await new Promise((resolve) => setTimeout(resolve, 3000));

    // Simulate finding DAWs
    const foundDAWs = supportedDAWs.filter(() => Math.random() > 0.3);

    setIsScanning(false);
    setConnectionStatus(&#39;found&#39;);
    toast.success(`Found ${foundDAWs.length} compatible DAWs`);
  }, []);

  // Connect to DAW
  const connectToDAW = useCallback(async (dawId) => {
    setSelectedDAW(dawId);
    setConnectionStatus(&#39;connecting&#39;);

    // Simulate connection process
    await new Promise((resolve) => setTimeout(resolve, 2000));

    setIsConnected(true);
    setConnectionStatus(&#39;connected&#39;);
    setPluginStatus(&#39;installed&#39;);
    setLatency(Math.random() * 5 + 1); // 1-6ms latency

    toast.success(`Connected to ${supportedDAWs.find((d) => d.id === dawId)?.name}`);
  }, []);

  // Disconnect from DAW
  const disconnectFromDAW = useCallback((
    setIsConnected(false);
    setSelectedDAW(&#39;&#39;);
    setConnectionStatus(&#39;disconnected&#39;);
    setPluginStatus(&#39;not-installed&#39;);
    setLatency(0);
    toast.success(&#39;Disconnected from DAW&#39;);
  ) => {$2}, []);

  // Install plugin
  const installPlugin = useCallback(async (format) => {
    setPluginStatus(&#39;installing&#39;);

    // Simulate installation
    await new Promise((resolve) => setTimeout(resolve, 5000));

    setPluginStatus(&#39;installed&#39;);
    toast.success(`${format.toUpperCase()} plugin installed successfully`);
  }, []);

  // Sync settings
  const syncSettings = useCallback(async () => {
    toast.success(&#39;Settings synchronized with DAW&#39;);
  }, []);

  return (
    <div className=&quot;min-h-screen bg-gradient-to-br from-luxury-darker via-luxury-dark to-luxury-darker text-luxury-light&quot;>
      {/* Header */}
      <div className=&quot;bg-glass backdrop-blur-md border-b border-luxury-gold/20&quot;>
        <div className=&quot;max-w-7xl mx-auto px-6 py-4&quot;>
          <div className=&quot;flex items-center justify-between&quot;>
            <div className=&quot;flex items-center space-x-4&quot;>
              <div className=&quot;w-12 h-12 bg-gradient-to-r from-luxury-gold to-yellow-500 rounded-xl flex items-center justify-center&quot;>
                <Cable className=&quot;w-6 h-6 text-black&quot; />
              </div>
              <div>
                <h1 className=&quot;text-2xl font-display font-bold&quot;>SUGGESTLY ELITE</h1>
                <p className=&quot;text-luxury-gray text-sm&quot;>G4 DAW Connector</p>
              </div>
            </div>

            <div className=&quot;flex items-center space-x-4&quot;>
              <div className=&quot;flex items-center space-x-2&quot;>
                <Sparkles className=&quot;w-4 h-4 text-luxury-gold&quot; />
                <span className=&quot;text-sm font-medium&quot;>Professional Integration</span>
              </div>
              <div className=&quot;flex items-center space-x-2&quot;>
                <Shield className=&quot;w-4 h-4 text-luxury-gold&quot; />
                <span className=&quot;text-sm font-medium&quot;>Studio Ready</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className=&quot;max-w-7xl mx-auto px-6 py-8&quot;>
        <div className=&quot;grid grid-cols-1 lg:grid-cols-3 gap-8&quot;>
          {/* Main Controls */}
          <div className=&quot;lg:col-span-2 space-y-6&quot;>
            {/* DAW Detection */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className=&quot;bg-glass backdrop-blur-md border border-luxury-gold/20 rounded-2xl p-6&quot;
            >
              <div className=&quot;flex items-center justify-between mb-6&quot;>
                <h2 className=&quot;text-xl font-display font-bold&quot;>DAW Detection</h2>
                <div className=&quot;flex items-center space-x-2&quot;>
                  <Zap className=&quot;w-4 h-4 text-luxury-gold&quot; />
                  <span className=&quot;text-sm text-luxury-gray&quot;>Auto-Detection</span>
                </div>
              </div>

              <div className=&quot;space-y-4&quot;>
                <button
                  onClick={scanForDAWs}
                  disabled={isScanning}
                  className=&quot;w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-luxury-gold to-yellow-500 text-black font-medium py-3 px-4 rounded-xl hover:scale-105 transition-transform disabled:opacity-50 disabled:cursor-not-allowed&quot;
                >
                  {isScanning ? (
                    <Clock className=&quot;w-5 h-5 animate-spin&quot; />
                  ) : (
                    <Search className=&quot;w-5 h-5&quot; />
                  )}
                  <span>{isScanning ? &#39;Scanning...&#39; : &#39;Scan for DAWs&#39;}</span>
                </button>

                <div className=&quot;grid grid-cols-1 md:grid-cols-2 gap-4&quot;>
                  {supportedDAWs.map((daw) => {
                    const status = dawStatuses[daw.status];
                    const StatusIcon = status.icon;
                    return (
                      <div
                        key={daw.id}
                        className={`p-4 rounded-xl border transition-all cursor-pointer ${
                          selectedDAW === daw.id
                            ? &#39;bg-luxury-gold/20 border-luxury-gold/50&#39;
                            : `${status.bgColor} ${status.borderColor} hover:border-luxury-gold/50`
                        }`}
                        onClick={() => connectToDAW(daw.id)}
                      >
                        <div className=&quot;flex items-start justify-between mb-2&quot;>
                          <div className=&quot;flex items-center space-x-3&quot;>
                            <daw.icon className=&quot;w-8 h-8 text-luxury-gold&quot; />
                            <div>
                              <h3 className=&quot;font-medium&quot;>{daw.name}</h3>
                              <p className=&quot;text-xs text-luxury-gray&quot;>
                                {daw.versions[0]} • {daw.pluginFormats.join(&#39;, &#39;)}
                              </p>
                            </div>
                          </div>
                          <div className=&quot;flex items-center space-x-1&quot;>
                            <StatusIcon className={`w-4 h-4 ${status.color}`} />
                            <span className={`text-xs font-medium ${status.color}`}>
                              {status.label}
                            </span>
                          </div>
                        </div>
                        <p className=&quot;text-xs text-luxury-gray italic&quot;>{daw.description}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>

            {/* Connection Status */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className=&quot;bg-glass backdrop-blur-md border border-luxury-gold/20 rounded-2xl p-6&quot;
            >
              <div className=&quot;flex items-center justify-between mb-6&quot;>
                <h2 className=&quot;text-xl font-display font-bold&quot;>Connection Status</h2>
                <div className=&quot;flex items-center space-x-2&quot;>
                  {isConnected ? (
                    <CheckCircle className=&quot;w-4 h-4 text-green-400&quot; />
                  ) : (
                    <AlertCircle className=&quot;w-4 h-4 text-red-400&quot; />
                  )}
                  <span className=&quot;text-sm font-medium capitalize&quot;>{connectionStatus}</span>
                </div>
              </div>

              {isConnected && selectedDAW && (
                <div className=&quot;space-y-4&quot;>
                  <div className=&quot;grid grid-cols-2 md:grid-cols-4 gap-4&quot;>
                    <div className=&quot;bg-luxury-dark/50 rounded-lg p-3&quot;>
                      <div className=&quot;text-xs text-luxury-gray&quot;>Latency</div>
                      <div className=&quot;text-lg font-mono&quot;>{latency.toFixed(1)}ms</div>
                    </div>
                    <div className=&quot;bg-luxury-dark/50 rounded-lg p-3&quot;>
                      <div className=&quot;text-xs text-luxury-gray&quot;>Buffer Size</div>
                      <div className=&quot;text-lg font-mono&quot;>{bufferSize}</div>
                    </div>
                    <div className=&quot;bg-luxury-dark/50 rounded-lg p-3&quot;>
                      <div className=&quot;text-xs text-luxury-gray&quot;>Sample Rate</div>
                      <div className=&quot;text-lg font-mono&quot;>{sampleRate}Hz</div>
                    </div>
                    <div className=&quot;bg-luxury-dark/50 rounded-lg p-3&quot;>
                      <div className=&quot;text-xs text-luxury-gray&quot;>Sync Mode</div>
                      <div className=&quot;text-lg font-mono capitalize&quot;>{syncMode}</div>
                    </div>
                  </div>

                  <button
                    onClick={disconnectFromDAW}
                    className=&quot;w-full flex items-center justify-center space-x-2 bg-red-600 text-white font-medium py-3 px-4 rounded-xl hover:bg-red-700 transition-colors&quot;
                  >
                    <Unlink className=&quot;w-5 h-5&quot; />
                    <span>Disconnect</span>
                  </button>
                </div>
              )}
            </motion.div>

            {/* Premium DAW Features */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className=&quot;bg-glass backdrop-blur-md border border-luxury-gold/20 rounded-2xl p-6&quot;
            >
              <div className=&quot;flex items-center justify-between mb-6&quot;>
                <h2 className=&quot;text-xl font-display font-bold&quot;>Premium DAW Integration</h2>
                <div className=&quot;flex items-center space-x-2&quot;>
                  <Crown className=&quot;w-4 h-4 text-luxury-gold&quot; />
                  <span className=&quot;text-sm text-luxury-gray&quot;>Professional Grade</span>
                </div>
              </div>

              <div className=&quot;grid grid-cols-1 md:grid-cols-3 gap-4 mb-6&quot;>
                <div className=&quot;bg-luxury-gold/10 border border-luxury-gold/30 rounded-lg p-4&quot;>
                  <div className=&quot;flex items-center space-x-2 mb-2&quot;>
                    <Database className=&quot;w-5 h-5 text-luxury-gold&quot; />
                    <h3 className=&quot;font-medium&quot;>Pro Tools Ultimate</h3>
                  </div>
                  <p className=&quot;text-xs text-luxury-gray&quot;>
                    Industry standard for professional studios. Used by Grammy-winning producers.
                  </p>
                </div>
                <div className=&quot;bg-luxury-gold/10 border border-luxury-gold/30 rounded-lg p-4&quot;>
                  <div className=&quot;flex items-center space-x-2 mb-2&quot;>
                    <Music className=&quot;w-5 h-5 text-luxury-gold&quot; />
                    <h3 className=&quot;font-medium&quot;>Cubase Pro</h3>
                  </div>
                  <p className=&quot;text-xs text-luxury-gray&quot;>
                    Advanced music production with superior MIDI and audio editing capabilities.
                  </p>
                </div>
                <div className=&quot;bg-luxury-gold/10 border border-luxury-gold/30 rounded-lg p-4&quot;>
                  <div className=&quot;flex items-center space-x-2 mb-2&quot;>
                    <Radio className=&quot;w-5 h-5 text-luxury-gold&quot; />
                    <h3 className=&quot;font-medium&quot;>Logic Pro X</h3>
                  </div>
                  <p className=&quot;text-xs text-luxury-gray&quot;>
                    Apple&#39;s flagship DAW with exceptional built-in instruments and effects.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Plugin Installation */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className=&quot;bg-glass backdrop-blur-md border border-luxury-gold/20 rounded-2xl p-6&quot;
            >
              <h2 className=&quot;text-xl font-display font-bold mb-6&quot;>Plugin Installation</h2>

              <div className=&quot;grid grid-cols-1 md:grid-cols-2 gap-4&quot;>
                {connectionTypes.map((type) => {
                  const StatusIcon = pluginStatuses[pluginStatus].icon;
                  return (
                    <div key={type.id} className=&quot;bg-luxury-dark/50 rounded-lg p-4&quot;>
                      <div className=&quot;flex items-center justify-between mb-3&quot;>
                        <div className=&quot;flex items-center space-x-2&quot;>
                          <type.icon className=&quot;w-5 h-5 text-luxury-gold&quot; />
                          <span className=&quot;font-medium&quot;>{type.name}</span>
                        </div>
                        <StatusIcon className={`w-4 h-4 ${pluginStatuses[pluginStatus].color}`} />
                      </div>
                      <p className=&quot;text-xs text-luxury-gray mb-3&quot;>{type.description}</p>
                      <button
                        onClick={() => installPlugin(type.id)}
                        disabled={pluginStatus === &#39;installing&#39;}
                        className=&quot;w-full bg-luxury-gold/20 border border-luxury-gold/30 rounded-lg px-3 py-2 text-sm hover:bg-luxury-gold/30 transition-colors disabled:opacity-50&quot;
                      >
                        {pluginStatus === &#39;installing&#39; ? &#39;Installing...&#39; : &#39;Install Plugin&#39;}
                      </button>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </div>

          {/* Sidebar Controls */}
          <div className=&quot;space-y-6&quot;>
            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className=&quot;bg-glass backdrop-blur-md border border-luxury-gold/20 rounded-2xl p-6&quot;
            >
              <h3 className=&quot;text-lg font-display font-bold mb-4&quot;>Quick Actions</h3>

              <div className=&quot;space-y-3&quot;>
                <button
                  onClick={syncSettings}
                  className=&quot;w-full flex items-center justify-center space-x-2 bg-luxury-gold/20 border border-luxury-gold/30 rounded-lg px-3 py-2 text-sm hover:bg-luxury-gold/30 transition-colors&quot;
                >
                  <Search className=&quot;w-4 h-4&quot; />
                  <span>Sync Settings</span>
                </button>

                <button className=&quot;w-full flex items-center justify-center space-x-2 bg-luxury-gold/20 border border-luxury-gold/30 rounded-lg px-3 py-2 text-sm hover:bg-luxury-gold/30 transition-colors&quot;>
                  <Download className=&quot;w-4 h-4&quot; />
                  <span>Export Presets</span>
                </button>

                <button className=&quot;w-full flex items-center justify-center space-x-2 bg-luxury-gold/20 border border-luxury-gold/30 rounded-lg px-3 py-2 text-sm hover:bg-luxury-gold/30 transition-colors&quot;>
                  <Upload className=&quot;w-4 h-4&quot; />
                  <span>Import Presets</span>
                </button>
              </div>
            </motion.div>

            {/* Connection Settings */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className=&quot;bg-glass backdrop-blur-md border border-luxury-gold/20 rounded-2xl p-6&quot;
            >
              <h3 className=&quot;text-lg font-display font-bold mb-4&quot;>Connection Settings</h3>

              <div className=&quot;space-y-4&quot;>
                <div>
                  <label className=&quot;text-sm font-medium mb-2 block&quot;>Buffer Size</label>
                  <select
                    value={bufferSize}
                    onChange={(e) => setBufferSize(parseInt(e.target.value))}
                    className=&quot;w-full bg-luxury-dark border border-luxury-gold/30 rounded-lg px-3 py-2 text-sm&quot;
                  >
                    <option value={256}>256 samples</option>
                    <option value={512}>512 samples</option>
                    <option value={1024}>1024 samples</option>
                    <option value={2048}>2048 samples</option>
                  </select>
                </div>

                <div>
                  <label className=&quot;text-sm font-medium mb-2 block&quot;>Sample Rate</label>
                  <select
                    value={sampleRate}
                    onChange={(e) => setSampleRate(parseInt(e.target.value))}
                    className=&quot;w-full bg-luxury-dark border border-luxury-gold/30 rounded-lg px-3 py-2 text-sm&quot;
                  >
                    <option value={44100}>44.1 kHz</option>
                    <option value={48000}>48 kHz</option>
                    <option value={96000}>96 kHz</option>
                    <option value={192000}>192 kHz</option>
                  </select>
                </div>

                <div>
                  <label className=&quot;text-sm font-medium mb-2 block&quot;>Sync Mode</label>
                  <select
                    value={syncMode}
                    onChange={(e) => setSyncMode(e.target.value)}
                    className=&quot;w-full bg-luxury-dark border border-luxury-gold/30 rounded-lg px-3 py-2 text-sm&quot;
                  >
                    <option value=&quot;realtime&quot;>Real-time</option>
                    <option value=&quot;buffered&quot;>Buffered</option>
                    <option value=&quot;manual&quot;>Manual</option>
                  </select>
                </div>
              </div>
            </motion.div>

            {/* System Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className=&quot;bg-glass backdrop-blur-md border border-luxury-gold/20 rounded-2xl p-6&quot;
            >
              <h3 className=&quot;text-lg font-display font-bold mb-4&quot;>System Info</h3>

              <div className=&quot;space-y-3 text-sm&quot;>
                <div className=&quot;flex justify-between&quot;>
                  <span className=&quot;text-luxury-gray&quot;>Platform:</span>
                  <span>Windows 10/11, macOS, Linux</span>
                </div>
                <div className=&quot;flex justify-between&quot;>
                  <span className=&quot;text-luxury-gray&quot;>Architecture:</span>
                  <span>x64, ARM64</span>
                </div>
                <div className=&quot;flex justify-between&quot;>
                  <span className=&quot;text-luxury-gray&quot;>VST SDK:</span>
                  <span>3.7.3</span>
                </div>
                <div className=&quot;flex justify-between&quot;>
                  <span className=&quot;text-luxury-gray&quot;>AU SDK:</span>
                  <span>Latest</span>
                </div>
                <div className=&quot;flex justify-between&quot;>
                  <span className=&quot;text-luxury-gray&quot;>AAX SDK:</span>
                  <span>2022.1</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DAWConnector;
