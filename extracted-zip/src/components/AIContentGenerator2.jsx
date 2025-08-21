import React, { useState, useEffect, useCallback } from &#39;react&#39;;
import { motion, AnimatePresence } from &#39;framer-motion&#39;;
import {
  Brain,
  Sparkles,
  Type,
  Image as ImageIcon,
  Video,
  Music,
  Globe,
  Download,
  Share2,
  Copy,
  RefreshCw,
  Settings,
  Zap,
  Crown,
  Star,
  Award,
  Trophy,
  Target,
  EyeOff,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize,
  Minimize,
  RotateCw,
  RotateCcw,
  ZoomIn,
  ZoomOut,
  Palette,
  Wand2,
  Magic,
  Lightbulb,
  BookOpen,
  FileText,
  MessageSquare,
  Send,
  Loader2,
  CheckCircle,
  AlertTriangle,
  XCircle,
  Plus,
  Minus,
  ChevronDown,
  ChevronUp,
  Filter,
  Search,
  Calendar,
  Clock,
  User,
  Users,
  Heart,
  ThumbsUp,
  ThumbsDown,
  Bookmark,
  Flag,
  MoreHorizontal,
  Edit,
  Trash2,
  Save,
  FolderOpen,
  Upload,
  Camera,
  Mic,
  Headphones,
  Monitor,
  Smartphone,
  Tablet,
  Laptop,
  Desktop,
  Server,
  Database,
  Cloud,
  Wifi,
  Bluetooth,
  Usb,
  HardDrive,
  Memory,
  Cpu,
  Gpu,
  Motherboard,
  Power,
  Battery,
  BatteryCharging,
  Plug,
  Wrench,
  Cog,
  Tool,
  Hammer,
  Screwdriver,
  Ruler,
  Scissors,
  Paperclip,
  Link,
  Unlink,
  Lock,
  Unlock,
  Key,
  Shield,
  AlertCircle,
  Info,
  HelpCircle,
  ExternalLink,
  ArrowRight,
  ArrowLeft,
  ArrowUp,
  ArrowDown,
  Home,
  Menu,
  X,
  Check,
  Plus as PlusIcon,
  Minus as MinusIcon,
  ChevronDown as ChevronDownIcon,
  ChevronUp as ChevronUpIcon,
  Filter as FilterIcon,
  Search as SearchIcon,
  Calendar as CalendarIcon,
  Clock as ClockIcon,
  User as UserIcon,
  Users as UsersIcon,
  Heart as HeartIcon,
  ThumbsUp as ThumbsUpIcon,
  ThumbsDown as ThumbsDownIcon,
  Bookmark as BookmarkIcon,
  Flag as FlagIcon,
  MoreHorizontal as MoreHorizontalIcon,
  Edit as EditIcon,
  Trash2 as Trash2Icon,
  Save as SaveIcon,
  FolderOpen as FolderOpenIcon,
  Upload as UploadIcon,
  Camera as CameraIcon,
  Mic as MicIcon,
  Headphones as HeadphonesIcon,
  Monitor as MonitorIcon,
  Smartphone as SmartphoneIcon,
  Tablet as TabletIcon,
  Laptop as LaptopIcon,
  Desktop as DesktopIcon,
  Server as ServerIcon,
  Database as DatabaseIcon,
  Cloud as CloudIcon,
  Wifi as WifiIcon,
  Bluetooth as BluetoothIcon,
  Usb as UsbIcon,
  HardDrive as HardDriveIcon,
  Memory as MemoryIcon,
  Cpu as CpuIcon,
  Gpu as GpuIcon,
  Motherboard as MotherboardIcon,
  Power as PowerIcon,
  Battery as BatteryIcon,
  BatteryCharging as BatteryChargingIcon,
  Plug as PlugIcon,
  Wrench as WrenchIcon,
  Cog as CogIcon,
  Tool as ToolIcon,
  Hammer as HammerIcon,
  Screwdriver as ScrewdriverIcon,
  Ruler as RulerIcon,
  Scissors as ScissorsIcon,
  Paperclip as PaperclipIcon,
  Link as LinkIcon,
  Unlink as UnlinkIcon,
  Lock as LockIcon,
  Unlock as UnlockIcon,
  Key as KeyIcon,
  Shield as ShieldIcon,
  AlertCircle as AlertCircleIcon,
  Info as InfoIcon,
  HelpCircle as HelpCircleIcon,
  ExternalLink as ExternalLinkIcon,
  ArrowRight as ArrowRightIcon,
  ArrowLeft as ArrowLeftIcon,
  ArrowUp as ArrowUpIcon,
  ArrowDown as ArrowDownIcon,
  Home as HomeIcon,
  Menu as MenuIcon,
  X as XIcon,
  Check as CheckIcon,
  Mail } from &#39;lucide-react&#39;;
import toast from &#39;react-hot-toast&#39;;

const AIContentGenerator2 = () => {
  const [contentType, setContentType] = useState(&#39;text&#39;);
  const [prompt, setPrompt] = useState(&#39;&#39;);
  const [generatedContent, setGeneratedContent] = useState(&#39;&#39;);
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState(&#39;en&#39;);
  const [tone, setTone] = useState(&#39;professional&#39;);
  const [length, setLength] = useState(&#39;medium&#39;);
  const [generatedImages, setGeneratedImages] = useState([]);
  const [generatedVideos, setGeneratedVideos] = useState([]);
  const [history, setHistory] = useState([]);
  const [selectedTemplate, setSelectedTemplate] = useState(null);

  const contentTypes = [
    {
      id: &#39;text&#39;,
      name: &#39;Text Content&#39;,
      icon: Type,
      description: &#39;Articles, blogs, social media posts&#39;,
    },
    {
      id: &#39;image&#39;,
      name: &#39;Image Generation&#39;,
      icon: ImageIcon,
      description: &#39;AI-generated images and graphics&#39;,
    },
    { id: &#39;video&#39;, name: &#39;Video Content&#39;, icon: Video, description: &#39;Short videos and animations&#39; },
    { id: &#39;audio&#39;, name: &#39;Audio Content&#39;, icon: Music, description: &#39;Voice-overs and podcasts&#39; },
  ];

  const languages = [
    { code: &#39;en&#39;, name: &#39;English&#39;, flag: &#39;🇺🇸&#39; },
    { code: &#39;es&#39;, name: &#39;Spanish&#39;, flag: &#39;🇪🇸&#39; },
    { code: &#39;fr&#39;, name: &#39;French&#39;, flag: &#39;🇫🇷&#39; },
    { code: &#39;de&#39;, name: &#39;German&#39;, flag: &#39;🇩🇪&#39; },
    { code: &#39;it&#39;, name: &#39;Italian&#39;, flag: &#39;🇮🇹&#39; },
    { code: &#39;pt&#39;, name: &#39;Portuguese&#39;, flag: &#39;🇵🇹&#39; },
    { code: &#39;ru&#39;, name: &#39;Russian&#39;, flag: &#39;🇷🇺&#39; },
    { code: &#39;ja&#39;, name: &#39;Japanese&#39;, flag: &#39;🇯🇵&#39; },
    { code: &#39;ko&#39;, name: &#39;Korean&#39;, flag: &#39;🇰🇷&#39; },
    { code: &#39;zh&#39;, name: &#39;Chinese&#39;, flag: &#39;🇨🇳&#39; },
  ];

  const tones = [
    { id: &#39;professional&#39;, name: &#39;Professional&#39;, description: &#39;Formal and business-like&#39; },
    { id: &#39;casual&#39;, name: &#39;Casual&#39;, description: &#39;Friendly and relaxed&#39; },
    { id: &#39;creative&#39;, name: &#39;Creative&#39;, description: &#39;Imaginative and artistic&#39; },
    { id: &#39;technical&#39;, name: &#39;Technical&#39;, description: &#39;Detailed and precise&#39; },
    { id: &#39;persuasive&#39;, name: &#39;Persuasive&#39;, description: &#39;Convincing and compelling&#39; },
  ];

  const templates = [
    {
      id: &#39;blog-post&#39;,
      name: &#39;Blog Post&#39;,
      description: &#39;Engaging blog article with SEO optimization&#39;,
      icon: FileText,
      prompt:
        &#39;Write a comprehensive blog post about [topic] that includes an introduction, main points, and conclusion.&#39;,
    },
    {
      id: &#39;social-media&#39;,
      name: &#39;Social Media Post&#39;,
      description: &#39;Captivating social media content&#39;,
      icon: Share2,
      prompt:
        &#39;Create an engaging social media post about [topic] that encourages interaction and sharing.&#39;,
    },
    {
      id: &#39;email&#39;,
      name: &#39;Email Campaign&#39;,
      description: &#39;Professional email marketing content&#39;,
      icon: Mail,
      prompt: &#39;Write a compelling email about [topic] that drives action and engagement.&#39;,
    },
    {
      id: &#39;product-description&#39;,
      name: &#39;Product Description&#39;,
      description: &#39;Persuasive product marketing copy&#39;,
      icon: Target,
      prompt:
        &#39;Create a compelling product description for [product] that highlights benefits and features.&#39;,
    },
  ];

  const generateContent = useCallback(async () => {
    if (!prompt.trim()) {
      toast.error(&#39;Please enter a prompt&#39;);
      return;
    }

    setIsGenerating(true);
    toast.loading(&#39;Generating content with AI...&#39;);

    try {
      // Simulate AI generation
      await new Promise((resolve) => setTimeout(resolve, 3000));

      let content = &#39;&#39;;
      if (contentType === &#39;text&#39;) {
        content = `Generated ${tone} content in ${languages.find((l) => l.code === selectedLanguage)?.name}:

${prompt}

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.

Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.

Key points:
• Point 1: Important information
• Point 2: Additional details
• Point 3: Supporting evidence

This content has been optimized for ${tone} tone and ${length} length.`;
      } else if (contentType === &#39;image&#39;) {
        const newImage = {
          id: Date.now(),
          url: `https://picsum.photos/400/300?random=${Date.now()}`,
          prompt: prompt,
          timestamp: new Date(),
        };
        setGeneratedImages((prev) => [newImage, ...prev]);
        content = &#39;Image generated successfully!&#39;;
      } else if (contentType === &#39;video&#39;) {
        const newVideo = {
          id: Date.now(),
          url: &#39;https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4&#39;,
          prompt: prompt,
          timestamp: new Date(),
        };
        setGeneratedVideos((prev) => [newVideo, ...prev]);
        content = &#39;Video generated successfully!&#39;;
      }

      setGeneratedContent(content);

      // Add to history
      const historyItem = {
        id: Date.now(),
        type: contentType,
        prompt: prompt,
        content: content,
        timestamp: new Date(),
        language: selectedLanguage,
        tone: tone,
      };
      setHistory((prev) => [historyItem, ...prev]);

      toast.success(&#39;Content generated successfully!&#39;);
    } catch (error) {
      toast.error(&#39;Failed to generate content&#39;);
    } finally {
      setIsGenerating(false);
    }
  }, [prompt, contentType, selectedLanguage, tone, length]);

  const handleTemplateSelect = useCallback((
    setSelectedTemplate(template);
    setPrompt(template.prompt);
  ) => {$2}, []);

  const handleCopyContent = useCallback(() => {
    navigator.clipboard.writeText(generatedContent);
    toast.success(&#39;Content copied to clipboard!&#39;);
  }, [generatedContent]);

  const handleSaveContent = useCallback(() => {
    const blob = new Blob([generatedContent], { type: &#39;text/plain&#39; });
    const url = URL.createObjectURL(blob);
    const a = document.createElement(&#39;a&#39;);
    a.href = url;
    a.download = `ai-generated-content-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success(&#39;Content saved successfully!&#39;);
  }, [generatedContent]);

  const ContentTypeCard = ($2) => {
    const Icon = type.icon;
    return (
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => setContentType(type.id)}
        className={`p-6 rounded-xl border-2 transition-all duration-200 ${
          contentType === type.id
            ? &#39;border-blue-500 bg-blue-50&#39;
            : &#39;border-gray-200 hover:border-gray-300&#39;
        }`}
      >
        <div className=&quot;flex items-center space-x-4&quot;>
          <div
            className={`p-3 rounded-lg ${contentType === type.id ? &#39;bg-blue-100&#39; : &#39;bg-gray-100&#39;}`}
          >
            <Icon
              className={`w-6 h-6 ${contentType === type.id ? &#39;text-blue-600&#39; : &#39;text-gray-600&#39;}`}
            />
          </div>
          <div className=&quot;text-left&quot;>
            <h3
              className={`font-semibold ${
                contentType === type.id ? &#39;text-blue-900&#39; : &#39;text-gray-900&#39;
              }`}
            >
              {type.name}
            </h3>
            <p className={`text-sm ${contentType === type.id ? &#39;text-blue-700&#39; : &#39;text-gray-600&#39;}`}>
              {type.description}
            </p>
          </div>
        </div>
      </motion.button>
    );
  };

  const TemplateCard = ($2) => {
    const Icon = template.icon;
    return (
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => handleTemplateSelect(template)}
        className={`p-4 rounded-lg border-2 transition-all duration-200 ${
          selectedTemplate?.id === template.id
            ? &#39;border-purple-500 bg-purple-50&#39;
            : &#39;border-gray-200 hover:border-gray-300&#39;
        }`}
      >
        <div className=&quot;flex items-center space-x-3&quot;>
          <Icon
            className={`w-5 h-5 ${
              selectedTemplate?.id === template.id ? &#39;text-purple-600&#39; : &#39;text-gray-600&#39;
            }`}
          />
          <div className=&quot;text-left&quot;>
            <h4
              className={`font-medium ${
                selectedTemplate?.id === template.id ? &#39;text-purple-900&#39; : &#39;text-gray-900&#39;
              }`}
            >
              {template.name}
            </h4>
            <p
              className={`text-xs ${
                selectedTemplate?.id === template.id ? &#39;text-purple-700&#39; : &#39;text-gray-600&#39;
              }`}
            >
              {template.description}
            </p>
          </div>
        </div>
      </motion.button>
    );
  };

  return (
    <div className=&quot;min-h-screen bg-gradient-to-br from-purple-50 to-blue-50&quot;>
      {/* Header */}
      <div className=&quot;bg-white shadow-sm border-b border-gray-200&quot;>
        <div className=&quot;max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6&quot;>
          <div className=&quot;flex items-center justify-between&quot;>
            <div>
              <h1 className=&quot;text-3xl font-bold text-gray-900 flex items-center space-x-3&quot;>
                <Brain className=&quot;w-8 h-8 text-purple-600&quot; />
                <span>AI Content Generator 2.0</span>
                <div className=&quot;flex items-center space-x-2&quot;>
                  <Sparkles className=&quot;w-5 h-5 text-yellow-500&quot; />
                  <span className=&quot;text-sm text-yellow-600 font-medium&quot;>Powered by GPT-4</span>
                </div>
              </h1>
              <p className=&quot;text-gray-600 mt-1&quot;>
                Advanced AI-powered content creation with multi-language support
              </p>
            </div>

            <div className=&quot;flex items-center space-x-4&quot;>
              <button
                onClick={handleCopyContent}
                disabled={!generatedContent}
                className=&quot;px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors disabled:opacity-50 flex items-center space-x-2&quot;
              >
                <Copy className=&quot;w-4 h-4&quot; />
                <span>Copy</span>
              </button>

              <button
                onClick={handleSaveContent}
                disabled={!generatedContent}
                className=&quot;px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 flex items-center space-x-2&quot;
              >
                <Download className=&quot;w-4 h-4&quot; />
                <span>Save</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className=&quot;max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8&quot;>
        <div className=&quot;grid grid-cols-1 lg:grid-cols-3 gap-8&quot;>
          {/* Left Panel - Controls */}
          <div className=&quot;lg:col-span-1 space-y-6&quot;>
            {/* Content Type Selection */}
            <div className=&quot;bg-white rounded-xl shadow-lg p-6&quot;>
              <h3 className=&quot;text-lg font-semibold text-gray-900 mb-4&quot;>Content Type</h3>
              <div className=&quot;space-y-3&quot;>
                {contentTypes.map((type) => (
                  <ContentTypeCard key={type.id} type={type} />
                ))}
              </div>
            </div>

            {/* Templates */}
            <div className=&quot;bg-white rounded-xl shadow-lg p-6&quot;>
              <h3 className=&quot;text-lg font-semibold text-gray-900 mb-4&quot;>Templates</h3>
              <div className=&quot;space-y-3&quot;>
                {templates.map((template) => (
                  <TemplateCard key={template.id} template={template} />
                ))}
              </div>
            </div>

            {/* Settings */}
            <div className=&quot;bg-white rounded-xl shadow-lg p-6&quot;>
              <h3 className=&quot;text-lg font-semibold text-gray-900 mb-4&quot;>Settings</h3>

              {/* Language */}
              <div className=&quot;mb-4&quot;>
                <label className=&quot;block text-sm font-medium text-gray-700 mb-2&quot;>Language</label>
                <select
                  value={selectedLanguage}
                  onChange={(e) => setSelectedLanguage(e.target.value)}
                  className=&quot;w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent&quot;
                >
                  {languages.map((lang) => (
                    <option key={lang.code} value={lang.code}>
                      {lang.flag} {lang.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Tone */}
              <div className=&quot;mb-4&quot;>
                <label className=&quot;block text-sm font-medium text-gray-700 mb-2&quot;>Tone</label>
                <select
                  value={tone}
                  onChange={(e) => setTone(e.target.value)}
                  className=&quot;w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent&quot;
                >
                  {tones.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Length */}
              <div className=&quot;mb-4&quot;>
                <label className=&quot;block text-sm font-medium text-gray-700 mb-2&quot;>Length</label>
                <select
                  value={length}
                  onChange={(e) => setLength(e.target.value)}
                  className=&quot;w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent&quot;
                >
                  <option value=&quot;short&quot;>Short</option>
                  <option value=&quot;medium&quot;>Medium</option>
                  <option value=&quot;long&quot;>Long</option>
                </select>
              </div>
            </div>
          </div>

          {/* Right Panel - Content Generation */}
          <div className=&quot;lg:col-span-2 space-y-6&quot;>
            {/* Prompt Input */}
            <div className=&quot;bg-white rounded-xl shadow-lg p-6&quot;>
              <h3 className=&quot;text-lg font-semibold text-gray-900 mb-4&quot;>Prompt</h3>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder=&quot;Describe what you want to generate...&quot;
                className=&quot;w-full h-32 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none&quot;
              />

              <div className=&quot;mt-4 flex items-center justify-between&quot;>
                <span className=&quot;text-sm text-gray-500&quot;>{prompt.length} characters</span>

                <button
                  onClick={generateContent}
                  disabled={isGenerating || !prompt.trim()}
                  className=&quot;px-6 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all duration-200 disabled:opacity-50 flex items-center space-x-2&quot;
                >
                  {isGenerating ? (
                    <Loader2 className=&quot;w-4 h-4 animate-spin&quot; />
                  ) : (
                    <Zap className=&quot;w-4 h-4&quot; />
                  )}
                  <span>{isGenerating ? &#39;Generating...&#39; : &#39;Generate Content&#39;}</span>
                </button>
              </div>
            </div>

            {/* Generated Content */}
            {generatedContent && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className=&quot;bg-white rounded-xl shadow-lg p-6&quot;
              >
                <div className=&quot;flex items-center justify-between mb-4&quot;>
                  <h3 className=&quot;text-lg font-semibold text-gray-900&quot;>Generated Content</h3>
                  <div className=&quot;flex items-center space-x-2&quot;>
                    <button
                      onClick={handleCopyContent}
                      className=&quot;p-2 text-gray-600 hover:text-gray-900 transition-colors&quot;
                    >
                      <Copy className=&quot;w-4 h-4&quot; />
                    </button>
                    <button
                      onClick={handleSaveContent}
                      className=&quot;p-2 text-gray-600 hover:text-gray-900 transition-colors&quot;
                    >
                      <Download className=&quot;w-4 h-4&quot; />
                    </button>
                  </div>
                </div>

                <div className=&quot;bg-gray-50 rounded-lg p-4 max-h-96 overflow-y-auto&quot;>
                  {contentType === &#39;text&#39; ? (
                    <pre className=&quot;whitespace-pre-wrap text-gray-900 font-sans&quot;>
                      {generatedContent}
                    </pre>
                  ) : (
                    <div className=&quot;text-center&quot;>
                      <CheckCircle className=&quot;w-12 h-12 text-green-500 mx-auto mb-4&quot; />
                      <p className=&quot;text-gray-900&quot;>{generatedContent}</p>
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {/* Generated Images */}
            {contentType === &#39;image&#39; && generatedImages.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className=&quot;bg-white rounded-xl shadow-lg p-6&quot;
              >
                <h3 className=&quot;text-lg font-semibold text-gray-900 mb-4&quot;>Generated Images</h3>
                <div className=&quot;grid grid-cols-1 md:grid-cols-2 gap-4&quot;>
                  {generatedImages.map((image) => (
                    <div key={image.id} className=&quot;relative group&quot;>
                      <img
                        src={image.url}
                        alt={image.prompt}
                        className=&quot;w-full h-48 object-cover rounded-lg&quot;
                      />
                      <div className=&quot;absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-200 rounded-lg flex items-center justify-center&quot;>
                        <div className=&quot;opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex space-x-2&quot;>
                          <button className=&quot;p-2 bg-white rounded-lg&quot;>
                            <Download className=&quot;w-4 h-4&quot; />
                          </button>
                          <button className=&quot;p-2 bg-white rounded-lg&quot;>
                            <Share2 className=&quot;w-4 h-4&quot; />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Generated Videos */}
            {contentType === &#39;video&#39; && generatedVideos.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className=&quot;bg-white rounded-xl shadow-lg p-6&quot;
              >
                <h3 className=&quot;text-lg font-semibold text-gray-900 mb-4&quot;>Generated Videos</h3>
                <div className=&quot;space-y-4&quot;>
                  {generatedVideos.map((video) => (
                    <div key={video.id} className=&quot;relative&quot;>
                      <video src={video.url} controls className=&quot;w-full rounded-lg&quot; />
                      <div className=&quot;mt-2 flex items-center justify-between&quot;>
                        <span className=&quot;text-sm text-gray-600&quot;>{video.prompt}</span>
                        <div className=&quot;flex space-x-2&quot;>
                          <button className=&quot;p-2 text-gray-600 hover:text-gray-900 transition-colors&quot;>
                            <Download className=&quot;w-4 h-4&quot; />
                          </button>
                          <button className=&quot;p-2 text-gray-600 hover:text-gray-900 transition-colors&quot;>
                            <Share2 className=&quot;w-4 h-4&quot; />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* History */}
            {history.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className=&quot;bg-white rounded-xl shadow-lg p-6&quot;
              >
                <h3 className=&quot;text-lg font-semibold text-gray-900 mb-4&quot;>Generation History</h3>
                <div className=&quot;space-y-3 max-h-64 overflow-y-auto&quot;>
                  {history.slice(0, 10).map((item) => (
                    <div
                      key={item.id}
                      className=&quot;flex items-center justify-between p-3 bg-gray-50 rounded-lg&quot;
                    >
                      <div className=&quot;flex-1&quot;>
                        <p className=&quot;text-sm font-medium text-gray-900 truncate&quot;>{item.prompt}</p>
                        <p className=&quot;text-xs text-gray-600&quot;>
                          {item.type} • {item.language} • {item.tone} •{&#39; &#39;}
                          {item.timestamp.toLocaleTimeString()}
                        </p>
                      </div>
                      <button className=&quot;p-2 text-gray-600 hover:text-gray-900 transition-colors&quot;>
                        <RefreshCw className=&quot;w-4 h-4&quot; />
                      </button>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIContentGenerator2;
