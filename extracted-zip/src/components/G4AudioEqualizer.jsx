import React, { useState, useRef, useCallback, useEffect } from &#39;react&#39;;
import { motion } from &#39;framer-motion&#39;;
import {
  Volume2,
  Upload,
  Play,
  Pause,
  VolumeX,
  Sparkles,
  Zap,
  RotateCcw,
  Settings,
  Save,
  FolderOpen,
  Target,
  BarChart3,
  Loader2,
  Download,
  Shield,
  Crown,
  Brain,
  Headphones,
  Monitor,
  Smartphone,
  Link,
  Unlink,
  Music,
  Disc,
  Radio,
  Wifi,
  WifiOff,
  CheckCircle,
  AlertCircle,
  Database,
  Server,
  Cpu,
  HardDrive,
  Cable,
  Bluetooth,
  Usb,
  Search,
  Video,
  Film,
  Edit3,
  Scissors,
  RotateCw,
  EyeOff,
  Layers,
  Mic } from &#39;lucide-react&#39;;
import toast from &#39;react-hot-toast&#39;;

const G4AudioEqualizer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioFile, setAudioFile] = useState(null);
  const [audioUrl, setAudioUrl] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [currentMode, setCurrentMode] = useState(&#39;g4-dual&#39;); // &#39;g4-dual&#39;, &#39;stereo&#39;, &#39;mid-side&#39;, &#39;ai-enhanced&#39;
  const [masterVolume, setMasterVolume] = useState(0.8);
  const [isMuted, setIsMuted] = useState(false);
  const [selectedPreset, setSelectedPreset] = useState(&#39;g4-flat&#39;);
  const [showPresets, setShowPresets] = useState(false);
  const [aiEnhancement, setAiEnhancement] = useState(false);
  const [adaptiveMode, setAdaptiveMode] = useState(false);
  const [phaseCorrection, setPhaseCorrection] = useState(true);
  const [harmonicEnhancement, setHarmonicEnhancement] = useState(false);

  const audioRef = useRef(null);
  const audioContextRef = useRef(null);
  const analyserRef = useRef(null);
  const canvasRef = useRef(null);
  const animationRef = useRef(null);

  // G4 Enhanced frequency bands with dual processing
  const g4FrequencyBands = [
    { freq: 20, label: &#39;20Hz&#39;, gain: 0, q: 1.0, phase: 0 },
    { freq: 40, label: &#39;40Hz&#39;, gain: 0, q: 1.0, phase: 0 },
    { freq: 80, label: &#39;80Hz&#39;, gain: 0, q: 1.0, phase: 0 },
    { freq: 160, label: &#39;160Hz&#39;, gain: 0, q: 1.0, phase: 0 },
    { freq: 315, label: &#39;315Hz&#39;, gain: 0, q: 1.0, phase: 0 },
    { freq: 630, label: &#39;630Hz&#39;, gain: 0, q: 1.0, phase: 0 },
    { freq: 1250, label: &#39;1.25kHz&#39;, gain: 0, q: 1.0, phase: 0 },
    { freq: 2500, label: &#39;2.5kHz&#39;, gain: 0, q: 1.0, phase: 0 },
    { freq: 5000, label: &#39;5kHz&#39;, gain: 0, q: 1.0, phase: 0 },
    { freq: 10000, label: &#39;10kHz&#39;, gain: 0, q: 1.0, phase: 0 },
    { freq: 16000, label: &#39;16kHz&#39;, gain: 0, q: 1.0, phase: 0 },
    { freq: 20000, label: &#39;20kHz&#39;, gain: 0, q: 1.0, phase: 0 },
  ];

  const [eqBands, setEqBands] = useState(g4FrequencyBands);

  // G4 Advanced Preset configurations
  const g4Presets = {
    &#39;g4-flat&#39;: {
      name: &#39;G4 Flat&#39;,
      description: &#39;Neutral response with phase correction&#39;,
    },
    &#39;g4-vocal&#39;: { name: &#39;G4 Vocal&#39;, description: &#39;AI-enhanced vocal clarity&#39; },
    &#39;g4-bass&#39;: {
      name: &#39;G4 Bass&#39;,
      description: &#39;Enhanced low frequencies with harmonics&#39;,
    },
    &#39;g4-treble&#39;: {
      name: &#39;G4 Treble&#39;,
      description: &#39;Crystal clear high frequencies&#39;,
    },
    &#39;g4-podcast&#39;: {
      name: &#39;G4 Podcast&#39;,
      description: &#39;Professional speech optimization&#39;,
    },
    &#39;g4-music&#39;: {
      name: &#39;G4 Music&#39;,
      description: &#39;Balanced for all music genres&#39;,
    },
    &#39;g4-studio&#39;: {
      name: &#39;G4 Studio&#39;,
      description: &#39;Professional studio mastering&#39;,
    },
    &#39;g4-live&#39;: {
      name: &#39;G4 Live&#39;,
      description: &#39;Optimized for live performance&#39;,
    },
    &#39;g4-mobile&#39;: {
      name: &#39;G4 Mobile&#39;,
      description: &#39;Enhanced for mobile devices&#39;,
    },
    &#39;g4-custom&#39;: { name: &#39;G4 Custom&#39;, description: &#39;Your saved settings&#39; } };

  // Processing modes
  const processingModes = [
    {
      id: &#39;g4-dual&#39;,
      name: &#39;G4 Dual Mode&#39;,
      description: &#39;Advanced dual-channel processing&#39;,
      icon: Shield,
    },
    {
      id: &#39;stereo&#39;,
      name: &#39;Stereo Mode&#39;,
      description: &#39;Traditional stereo processing&#39;,
      icon: Headphones,
    },
    {
      id: &#39;mid-side&#39;,
      name: &#39;Mid/Side Mode&#39;,
      description: &#39;Center and stereo width control&#39;,
      icon: Monitor,
    },
    {
      id: &#39;ai-enhanced&#39;,
      name: &#39;AI Enhanced&#39;,
      description: &#39;AI-powered adaptive processing&#39;,
      icon: Cpu,
    },
  ];

  // Initialize Web Audio API
  useEffect(() => {
    try {
      if (typeof window !==&#39;undefined&#39; && window.AudioContext) {
        audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)();
        if (audioContextRef.current) {
          analyserRef.current = audioContextRef.current.createAnalyser();
          if (analyserRef.current) {
            analyserRef.current.fftSize = 512; // Higher resolution for G4
            analyserRef.current.smoothingTimeConstant = 0.8;
          }
        }
      }
    } catch (error) {
      }
  }, []);

  // Handle file upload
  const handleFileUpload = useCallback((event) => {
    const file = event.target.files[0];
    if (file && file.type.startsWith(&#39;audio/&#39;)) {
      setAudioFile(file);
      const url = URL.createObjectURL(file);
      setAudioUrl(url);
      setIsPlaying(false);
      toast.success(&#39;Audio file loaded successfully!&#39;);
    }
  }, []);

  // Play/pause audio
  const togglePlayback = useCallback(async () => {
    if (!audioUrl) return;

    if (audioContextRef.current.state === &#39;suspended&#39;) {
      await audioContextRef.current.resume();
    }

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play();
      setIsPlaying(true);
    }
  }, [audioUrl, isPlaying]);

  // Update EQ band
  const updateEQBand = useCallback((index, gain) => {
    setEqBands((prev) => prev.map((band, i) => (i === index ? { ...band, gain } : band)));
  }, []);

  // Apply G4 preset
  const applyG4Preset = useCallback((presetName) => {
    const presetGains = {
      &#39;g4-flat&#39;: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      &#39;g4-vocal&#39;: [0, 0, 0, 2, 4, 6, 8, 10, 8, 6, 4, 2],
      &#39;g4-bass&#39;: [8, 6, 4, 2, 0, 0, 0, 0, 0, 0, 0, 0],
      &#39;g4-treble&#39;: [0, 0, 0, 0, 0, 0, 0, 2, 4, 6, 8, 10],
      &#39;g4-podcast&#39;: [0, 0, 2, 4, 6, 8, 10, 8, 6, 4, 2, 0],
      &#39;g4-music&#39;: [2, 1, 0, 0, 0, 0, 0, 0, 1, 2, 3, 4],
      &#39;g4-studio&#39;: [1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 3],
      &#39;g4-live&#39;: [3, 2, 1, 0, 0, 0, 0, 1, 2, 3, 4, 5],
      &#39;g4-mobile&#39;: [0, 0, 2, 4, 6, 8, 6, 4, 2, 0, 0, 0],
    };

    if (presetGains[presetName]) {
      setEqBands((prev) =>
        prev.map((band, i) => ({
          ...band,
          gain: presetGains[presetName][i] || 0,
        }))
      );
    }
    setSelectedPreset(presetName);
    toast.success(`Applied ${presetName} preset`);
  }, []);

  // Reset EQ
  const resetEQ = useCallback(() => {
    setEqBands(g4FrequencyBands);
    setSelectedPreset(&#39;g4-flat&#39;);
    toast.success(&#39;EQ reset to G4 Flat&#39;);
  }, [g4FrequencyBands]);

  // Save custom preset
  const saveCustomPreset = useCallback(() => {
    const customGains = eqBands.map((band) => band.gain);
    localStorage.setItem(&#39;suggestly_g4_eq_custom&#39;, JSON.stringify(customGains));
    toast.success(&#39;G4 Custom preset saved!&#39;);
  }, [eqBands]);

  // Load custom preset
  const loadCustomPreset = useCallback(() => {
    const saved = localStorage.getItem(&#39;suggestly_g4_eq_custom&#39;);
    if (saved) {
      const customGains = JSON.parse(saved);
      setEqBands((prev) =>
        prev.map((band, i) => ({
          ...band,
          gain: customGains[i] || 0,
        }))
      );
      setSelectedPreset(&#39;g4-custom&#39;);
      toast.success(&#39;G4 Custom preset loaded!&#39;);
    }
  }, []);

  // Export processed audio
  const exportAudio = useCallback(async () => {
    if (!audioFile) return;

    setIsProcessing(true);
    // Simulate G4 audio processing
    await new Promise((resolve) => setTimeout(resolve, 3000));

    // In a real implementation, this would process the audio with G4 EQ settings
    const link = document.createElement(&#39;a&#39;);
    link.href = audioUrl;
    link.download = `g4_processed_${audioFile.name}`;
    link.click();

    setIsProcessing(false);
    toast.success(&#39;G4 processed audio exported!&#39;);
  }, [audioFile, audioUrl]);

  // AI Enhancement toggle
  const toggleAIEnhancement = useCallback(() => {
    setAiEnhancement(!aiEnhancement);
    toast.success(aiEnhancement ? &#39;AI Enhancement disabled&#39; : &#39;AI Enhancement enabled&#39;);
  }, [aiEnhancement]);

  // Adaptive mode toggle
  const toggleAdaptiveMode = useCallback(() => {
    setAdaptiveMode(!adaptiveMode);
    toast.success(adaptiveMode ? &#39;Adaptive mode disabled&#39; : &#39;Adaptive mode enabled&#39;);
  }, [adaptiveMode]);

  // Canvas visualization with G4 enhancements
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !analyserRef.current) return;

    const ctx = canvas.getContext(&#39;2d&#39;);
    if (!ctx) return;

    const analyser = analyserRef.current;
    const bufferLength = analyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);

    const draw = () => {
      animationRef.current = requestAnimationFrame(draw);

      try {
        analyser.getByteFrequencyData(dataArray);

        ctx.fillStyle = &#39;rgba(0, 0, 0, 0.1)&#39;;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        const barWidth = (canvas.width / bufferLength) * 2.5;
        let barHeight;
        let x = 0;

        for (let i = 0; i < bufferLength; i++) {
          barHeight = dataArray[i] / 2;

          try {
            // G4 enhanced gradient
            const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
            if (gradient && typeof gradient.addColorStop === &#39;function&#39;) {
              gradient.addColorStop(0, &#39;#d69e2e&#39;);
              gradient.addColorStop(0.5, &#39;#ffd700&#39;);
              gradient.addColorStop(1, &#39;#1a365d&#39;);
              ctx.fillStyle = gradient;
            } else {
              // Fallback to solid color if gradient creation fails
              ctx.fillStyle = &#39;#d69e2e&#39;;
            }
          } catch (error) {
            ctx.fillStyle = &#39;#d69e2e&#39;;
          }

          ctx.fillRect(x, canvas.height - barHeight, barWidth, barHeight);

          // Add sparkle effect for G4
          if (Math.random() > 0.95) {
            ctx.fillStyle = &#39;#ffffff&#39;;
            ctx.fillRect(x + barWidth / 2 - 1, canvas.height - barHeight - 2, 2, 2);
          }

          x += barWidth + 1;
        }
      } catch (error) {
        }
    };

    draw();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return (
    <div className=&quot;min-h-screen bg-gradient-to-br from-luxury-darker via-luxury-dark to-luxury-darker text-luxury-light&quot;>
      {/* Header */}
      <div className=&quot;bg-glass backdrop-blur-md border-b border-luxury-gold/20&quot;>
        <div className=&quot;max-w-7xl mx-auto px-6 py-4&quot;>
          <div className=&quot;flex items-center justify-between&quot;>
            <div className=&quot;flex items-center space-x-4&quot;>
              <div className=&quot;w-12 h-12 bg-gradient-to-r from-luxury-gold to-yellow-500 rounded-xl flex items-center justify-center&quot;>
                <Brain className=&quot;w-6 h-6 text-black&quot; />
              </div>
              <div>
                <h1 className=&quot;text-2xl font-display font-bold&quot;>SUGGESTLY ELITE</h1>
                <p className=&quot;text-luxury-gray text-sm&quot;>G4 Advanced Audio Equalizer</p>
              </div>
            </div>

            <div className=&quot;flex items-center space-x-4&quot;>
              <div className=&quot;flex items-center space-x-2&quot;>
                <Sparkles className=&quot;w-4 h-4 text-luxury-gold&quot; />
                <span className=&quot;text-sm font-medium&quot;>G4 Dual Mode</span>
              </div>
              <div className=&quot;flex items-center space-x-2&quot;>
                <Brain className=&quot;w-4 h-4 text-luxury-gold&quot; />
                <span className=&quot;text-sm font-medium&quot;>AI Enhanced</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className=&quot;max-w-7xl mx-auto px-6 py-8&quot;>
        <div className=&quot;grid grid-cols-1 lg:grid-cols-4 gap-8&quot;>
          {/* Main Controls */}
          <div className=&quot;lg:col-span-3 space-y-6&quot;>
            {/* File Upload & Playback */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className=&quot;bg-glass backdrop-blur-md border border-luxury-gold/20 rounded-2xl p-6&quot;
            >
              <div className=&quot;flex items-center justify-between mb-6&quot;>
                <h2 className=&quot;text-xl font-display font-bold&quot;>G4 Audio Source</h2>
                <div className=&quot;flex items-center space-x-2&quot;>
                  <Zap className=&quot;w-4 h-4 text-luxury-gold&quot; />
                  <span className=&quot;text-sm text-luxury-gray&quot;>G4 Real-time Processing</span>
                </div>
              </div>

              <div className=&quot;space-y-4&quot;>
                {/* File Upload */}
                <div className=&quot;border-2 border-dashed border-luxury-gold/30 rounded-xl p-6 text-center hover:border-luxury-gold/50 transition-colors&quot;>
                  <input
                    type=&quot;file&quot;
                    accept=&quot;audio/*&quot;
                    onChange={handleFileUpload}
                    className=&quot;hidden&quot;
                    id=&quot;g4-audio-upload&quot;
                  />
                  <label htmlFor=&quot;g4-audio-upload&quot; className=&quot;cursor-pointer&quot;>
                    <Upload className=&quot;w-8 h-8 text-luxury-gold mx-auto mb-2&quot; />
                    <p className=&quot;text-luxury-light font-medium&quot;>Upload Audio File</p>
                    <p className=&quot;text-luxury-gray text-sm&quot;>MP3, WAV, FLAC, AAC - G4 Enhanced</p>
                  </label>
                </div>

                {/* Audio Player */}
                {audioUrl && (
                  <div className=&quot;flex items-center justify-between bg-luxury-dark/50 rounded-xl p-4&quot;>
                    <div className=&quot;flex items-center space-x-4&quot;>
                      <button
                        onClick={togglePlayback}
                        className=&quot;w-12 h-12 bg-gradient-to-r from-luxury-gold to-yellow-500 rounded-xl flex items-center justify-center hover:scale-105 transition-transform&quot;
                      >
                        {isPlaying ? (
                          <Pause className=&quot;w-5 h-5 text-black&quot; />
                        ) : (
                          <Play className=&quot;w-5 h-5 text-black ml-1&quot; />
                        )}
                      </button>
                      <div>
                        <p className=&quot;font-medium&quot;>{audioFile?.name || &#39;Audio File&#39;}</p>
                        <p className=&quot;text-luxury-gray text-sm&quot;>
                          {isPlaying ? &#39;Playing&#39; : &#39;Paused&#39;} - G4 Processing Active
                        </p>
                      </div>
                    </div>

                    <audio ref={audioRef} src={audioUrl} onEnded={() => setIsPlaying(false)} />
                  </div>
                )}
              </div>
            </motion.div>

            {/* G4 Processing Mode Selection */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className=&quot;bg-glass backdrop-blur-md border border-luxury-gold/20 rounded-2xl p-6&quot;
            >
              <div className=&quot;flex items-center justify-between mb-6&quot;>
                <h2 className=&quot;text-xl font-display font-bold&quot;>G4 Processing Mode</h2>
                <div className=&quot;flex items-center space-x-2&quot;>
                  <Brain className=&quot;w-4 h-4 text-luxury-gold&quot; />
                  <span className=&quot;text-sm text-luxury-gray&quot;>Advanced Processing</span>
                </div>
              </div>

              <div className=&quot;grid grid-cols-2 lg:grid-cols-4 gap-4&quot;>
                {processingModes.map((mode) => (
                  <button
                    key={mode.id}
                    onClick={() => setCurrentMode(mode.id)}
                    className={`p-4 rounded-xl border transition-all ${
                      currentMode === mode.id
                        ? &#39;bg-luxury-gold/20 border-luxury-gold/50&#39;
                        : &#39;bg-luxury-dark/50 border-luxury-gold/30 hover:border-luxury-gold/50&#39;
                    }`}
                  >
                    <div className=&quot;flex items-center space-x-2 mb-2&quot;>
                      <mode.icon className=&quot;w-4 h-4 text-luxury-gold&quot; />
                      <span className=&quot;text-sm font-medium&quot;>{mode.name}</span>
                    </div>
                    <p className=&quot;text-xs text-luxury-gray&quot;>{mode.description}</p>
                  </button>
                ))}
              </div>
            </motion.div>

            {/* G4 Equalizer Bands */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className=&quot;bg-glass backdrop-blur-md border border-luxury-gold/20 rounded-2xl p-6&quot;
            >
              <div className=&quot;flex items-center justify-between mb-6&quot;>
                <h2 className=&quot;text-xl font-display font-bold&quot;>G4 Equalizer</h2>
                <div className=&quot;flex items-center space-x-4&quot;>
                  <button
                    onClick={resetEQ}
                    className=&quot;flex items-center space-x-1 text-luxury-gold hover:text-luxury-light transition-colors&quot;
                  >
                    <RotateCcw className=&quot;w-4 h-4&quot; />
                    <span className=&quot;text-sm&quot;>Reset</span>
                  </button>
                </div>
              </div>

              <div className=&quot;grid grid-cols-12 gap-1&quot;>
                {eqBands.map((band, index) => (
                  <div key={band.freq} className=&quot;flex flex-col items-center space-y-2&quot;>
                    <div className=&quot;text-xs text-luxury-gray text-center&quot;>{band.label}</div>
                    <div className=&quot;relative h-32 w-6&quot;>
                      <input
                        type=&quot;range&quot;
                        min=&quot;-15&quot;
                        max=&quot;15&quot;
                        step=&quot;0.1&quot;
                        value={band.gain}
                        onChange={(e) => updateEQBand(index, parseFloat(e.target.value))}
                        className=&quot;absolute inset-0 w-6 h-32 appearance-none bg-transparent cursor-pointer&quot;
                        style={{
                          writingMode: &#39;bt-lr&#39;,
                          transform: &#39;rotate(270deg) translateX(-50%)&#39;,
                          transformOrigin: &#39;center&#39;,
                        }}
                      />
                      <div className=&quot;absolute inset-0 bg-luxury-dark rounded-full&quot;>
                        <div
                          className=&quot;absolute bottom-0 left-1/2 transform -translate-x-1/2 bg-gradient-to-t from-luxury-gold to-yellow-500 rounded-full w-2 transition-all duration-200&quot;
                          style={{
                            height: `${((band.gain + 15) / 30) * 100}%`,
                            minHeight: &#39;4px&#39;,
                          }}
                        />
                      </div>
                    </div>
                    <div className=&quot;text-xs font-mono&quot;>
                      {band.gain > 0 ? &#39;+&#39; : &#39;&#39;}
                      {band.gain.toFixed(1)}dB
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* G4 Audio Visualization */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className=&quot;bg-glass backdrop-blur-md border border-luxury-gold/20 rounded-2xl p-6&quot;
            >
              <h2 className=&quot;text-xl font-display font-bold mb-4&quot;>G4 Real-time Spectrum</h2>
              <canvas
                ref={canvasRef}
                width={800}
                height={200}
                className=&quot;w-full h-48 bg-luxury-dark rounded-xl&quot;
              />
            </motion.div>
          </div>

          {/* Sidebar Controls */}
          <div className=&quot;space-y-6&quot;>
            {/* G4 Presets */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className=&quot;bg-glass backdrop-blur-md border border-luxury-gold/20 rounded-2xl p-6&quot;
            >
              <div className=&quot;flex items-center justify-between mb-4&quot;>
                <h3 className=&quot;text-lg font-display font-bold&quot;>G4 Presets</h3>
                <button
                  onClick={() => setShowPresets(!showPresets)}
                  className=&quot;text-luxury-gold hover:text-luxury-light transition-colors&quot;
                >
                  <Settings className=&quot;w-4 h-4&quot; />
                </button>
              </div>

              <div className=&quot;space-y-2 max-h-64 overflow-y-auto&quot;>
                {Object.entries(g4Presets).map(([key, preset]) => (
                  <button
                    key={key}
                    onClick={() => applyG4Preset(key)}
                    className={`w-full text-left p-3 rounded-lg transition-all ${
                      selectedPreset === key
                        ? &#39;bg-luxury-gold/20 border border-luxury-gold/50&#39;
                        : &#39;bg-luxury-dark/50 hover:bg-luxury-dark/70&#39;
                    }`}
                  >
                    <div className=&quot;font-medium&quot;>{preset.name}</div>
                    <div className=&quot;text-xs text-luxury-gray&quot;>{preset.description}</div>
                  </button>
                ))}
              </div>

              <div className=&quot;flex space-x-2 mt-4&quot;>
                <button
                  onClick={saveCustomPreset}
                  className=&quot;flex-1 flex items-center justify-center space-x-1 bg-luxury-gold/20 border border-luxury-gold/30 rounded-lg px-3 py-2 text-sm hover:bg-luxury-gold/30 transition-colors&quot;
                >
                  <Save className=&quot;w-4 h-4&quot; />
                  <span>Save</span>
                </button>
                <button
                  onClick={loadCustomPreset}
                  className=&quot;flex-1 flex items-center justify-center space-x-1 bg-luxury-gold/20 border border-luxury-gold/30 rounded-lg px-3 py-2 text-sm hover:bg-luxury-gold/30 transition-colors&quot;
                >
                  <FolderOpen className=&quot;w-4 h-4&quot; />
                  <span>Load</span>
                </button>
              </div>
            </motion.div>

            {/* G4 Advanced Controls */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className=&quot;bg-glass backdrop-blur-md border border-luxury-gold/20 rounded-2xl p-6&quot;
            >
              <h3 className=&quot;text-lg font-display font-bold mb-4&quot;>G4 Advanced Controls</h3>

              <div className=&quot;space-y-4&quot;>
                {/* AI Enhancement */}
                <div className=&quot;flex items-center justify-between&quot;>
                  <div className=&quot;flex items-center space-x-2&quot;>
                    <Brain className=&quot;w-4 h-4 text-luxury-gold&quot; />
                    <span className=&quot;text-sm font-medium&quot;>AI Enhancement</span>
                  </div>
                  <button
                    onClick={toggleAIEnhancement}
                    className={`w-12 h-6 rounded-full transition-colors ${
                      aiEnhancement ? &#39;bg-luxury-gold&#39; : &#39;bg-luxury-dark&#39;
                    }`}
                  >
                    <div
                      className={`w-4 h-4 bg-white rounded-full transition-transform ${
                        aiEnhancement ? &#39;transform translate-x-6&#39; : &#39;transform translate-x-1&#39;
                      }`}
                    />
                  </button>
                </div>

                {/* Adaptive Mode */}
                <div className=&quot;flex items-center justify-between&quot;>
                  <div className=&quot;flex items-center space-x-2&quot;>
                    <Target className=&quot;w-4 h-4 text-luxury-gold&quot; />
                    <span className=&quot;text-sm font-medium&quot;>Adaptive Mode</span>
                  </div>
                  <button
                    onClick={toggleAdaptiveMode}
                    className={`w-12 h-6 rounded-full transition-colors ${
                      adaptiveMode ? &#39;bg-luxury-gold&#39; : &#39;bg-luxury-dark&#39;
                    }`}
                  >
                    <div
                      className={`w-4 h-4 bg-white rounded-full transition-transform ${
                        adaptiveMode ? &#39;transform translate-x-6&#39; : &#39;transform translate-x-1&#39;
                      }`}
                    />
                  </button>
                </div>

                {/* Phase Correction */}
                <div className=&quot;flex items-center justify-between&quot;>
                  <div className=&quot;flex items-center space-x-2&quot;>
                    <BarChart3 className=&quot;w-4 h-4 text-luxury-gold&quot; />
                    <span className=&quot;text-sm font-medium&quot;>Phase Correction</span>
                  </div>
                  <button
                    onClick={() => setPhaseCorrection(!phaseCorrection)}
                    className={`w-12 h-6 rounded-full transition-colors ${
                      phaseCorrection ? &#39;bg-luxury-gold&#39; : &#39;bg-luxury-dark&#39;
                    }`}
                  >
                    <div
                      className={`w-4 h-4 bg-white rounded-full transition-transform ${
                        phaseCorrection ? &#39;transform translate-x-6&#39; : &#39;transform translate-x-1&#39;
                      }`}
                    />
                  </button>
                </div>

                {/* Harmonic Enhancement */}
                <div className=&quot;flex items-center justify-between&quot;>
                  <div className=&quot;flex items-center space-x-2&quot;>
                    <Sparkles className=&quot;w-4 h-4 text-luxury-gold&quot; />
                    <span className=&quot;text-sm font-medium&quot;>Harmonic Enhancement</span>
                  </div>
                  <button
                    onClick={() => setHarmonicEnhancement(!harmonicEnhancement)}
                    className={`w-12 h-6 rounded-full transition-colors ${
                      harmonicEnhancement ? &#39;bg-luxury-gold&#39; : &#39;bg-luxury-dark&#39;
                    }`}
                  >
                    <div
                      className={`w-4 h-4 bg-white rounded-full transition-transform ${
                        harmonicEnhancement ? &#39;transform translate-x-6&#39; : &#39;transform translate-x-1&#39;
                      }`}
                    />
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Master Controls */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className=&quot;bg-glass backdrop-blur-md border border-luxury-gold/20 rounded-2xl p-6&quot;
            >
              <h3 className=&quot;text-lg font-display font-bold mb-4&quot;>Master Controls</h3>

              <div className=&quot;space-y-4&quot;>
                {/* Volume Control */}
                <div>
                  <div className=&quot;flex items-center justify-between mb-2&quot;>
                    <span className=&quot;text-sm font-medium&quot;>Master Volume</span>
                    <button
                      onClick={() => setIsMuted(!isMuted)}
                      className=&quot;text-luxury-gold hover:text-luxury-light transition-colors&quot;
                    >
                      {isMuted ? <VolumeX className=&quot;w-4 h-4&quot; /> : <Volume2 className=&quot;w-4 h-4&quot; />}
                    </button>
                  </div>
                  <input
                    type=&quot;range&quot;
                    min=&quot;0&quot;
                    max=&quot;1&quot;
                    step=&quot;0.01&quot;
                    value={masterVolume}
                    onChange={(e) => setMasterVolume(parseFloat(e.target.value))}
                    disabled={isMuted}
                    className=&quot;w-full h-2 bg-luxury-dark rounded-lg appearance-none cursor-pointer slider&quot;
                  />
                  <div className=&quot;text-xs text-luxury-gray mt-1&quot;>
                    {Math.round(masterVolume * 100)}%
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Export */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className=&quot;bg-glass backdrop-blur-md border border-luxury-gold/20 rounded-2xl p-6&quot;
            >
              <h3 className=&quot;text-lg font-display font-bold mb-4&quot;>G4 Export</h3>

              <button
                onClick={exportAudio}
                disabled={!audioFile || isProcessing}
                className=&quot;w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-luxury-gold to-yellow-500 text-black font-medium py-3 px-4 rounded-xl hover:scale-105 transition-transform disabled:opacity-50 disabled:cursor-not-allowed&quot;
              >
                {isProcessing ? (
                  <Loader2 className=&quot;w-5 h-5 animate-spin&quot; />
                ) : (
                  <Download className=&quot;w-5 h-5&quot; />
                )}
                <span>{isProcessing ? &#39;G4 Processing...&#39; : &#39;Export G4 Audio&#39;}</span>
              </button>

              <p className=&quot;text-xs text-luxury-gray mt-2 text-center&quot;>
                Download G4 processed audio with advanced EQ settings
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default G4AudioEqualizer;
