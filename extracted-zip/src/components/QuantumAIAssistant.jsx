import React, { useState, useEffect, useCallback, useRef } from &#39;react&#39;;
import { motion } from &#39;framer-motion&#39;;
import {
  Brain,
  Sparkles,
  Mic,
  MicOff,
  Send,
  Bot,
  User,
  Zap,
  Settings,
  Cpu,
  Heart,
  BarChart3 } from &#39;lucide-react&#39;;
import toast from &#39;react-hot-toast&#39;;

const QuantumAIAssistant = ($2) => {
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState(&#39;&#39;);
  const [isListening, setIsListening] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [assistantMode, setAssistantMode] = useState(&#39;general&#39;);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [selectedPersonality, setSelectedPersonality] = useState(&#39;professional&#39;);
  const messagesEndRef = useRef(null);

  const personalities = [
    {
      id: &#39;professional&#39;,
      name: &#39;Professional&#39;,
      description: &#39;Business-focused and formal&#39;,
    },
    { id: &#39;friendly&#39;, name: &#39;Friendly&#39;, description: &#39;Warm and approachable&#39; },
    {
      id: &#39;creative&#39;,
      name: &#39;Creative&#39;,
      description: &#39;Imaginative and artistic&#39;,
    },
    { id: &#39;technical&#39;, name: &#39;Technical&#39;, description: &#39;Detailed and precise&#39; },
    { id: &#39;humorous&#39;, name: &#39;Humorous&#39;, description: &#39;Witty and entertaining&#39; },
  ];

  const assistantModes = [
    {
      id: &#39;general&#39;,
      name: &#39;General Assistant&#39;,
      icon: Bot,
      description: &#39;General help and conversation&#39;,
    },
    {
      id: &#39;coding&#39;,
      name: &#39;Code Assistant&#39;,
      icon: Code,
      description: &#39;Programming and development help&#39;,
    },
    {
      id: &#39;writing&#39;,
      name: &#39;Writing Assistant&#39;,
      icon: FileText,
      description: &#39;Content creation and editing&#39;,
    },
    {
      id: &#39;analysis&#39;,
      name: &#39;Data Analysis&#39;,
      icon: BarChart3,
      description: &#39;Data analysis and insights&#39;,
    },
    {
      id: &#39;creative&#39;,
      name: &#39;Creative Assistant&#39;,
      icon: Sparkles,
      description: &#39;Creative projects and ideas&#39;,
    },
  ];

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: &#39;smooth&#39; });
  }, [messages]);

  // Initialize with welcome message
  useEffect(() => {
    const welcomeMessage = {
      id: Date.now(),
      type: &#39;assistant&#39;,
      content: `Hello! I&#39;m your Quantum AI Assistant. I&#39;m here to help you with anything you need. I can assist with coding, writing, analysis, creative projects, and general conversation. How can I help you today?`,
      timestamp: new Date(),
      personality: selectedPersonality,
    };
    setMessages([welcomeMessage]);
  }, [selectedPersonality]);

  const sendMessage = useCallback(
    async (content) => {
      if (!content.trim()) return;

      const userMessage = {
        id: Date.now(),
        type: &#39;user&#39;,
        content: content,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, userMessage]);
      setInputMessage(&#39;&#39;);
      setIsTyping(true);

      // Simulate AI response
      setTimeout(() => {
        const responses = [
          `I understand you&#39;re asking about &quot;${content}&quot;. Let me help you with that. Based on my analysis, here&#39;s what I can tell you...`,
          `Great question! &quot;${content}&quot; is an interesting topic. Here&#39;s my perspective on this...`,
          `Regarding &quot;${content}&quot;, I can provide you with comprehensive information. Let me break this down for you...`,
          `I&#39;ve processed your request about &quot;${content}&quot;. Here are the key insights and recommendations...`,
          `Excellent inquiry! &quot;${content}&quot; is something I&#39;m well-versed in. Here&#39;s my detailed response...`,
        ];

        const randomResponse = responses[Math.floor(Math.random() * responses.length)];

        const assistantMessage = {
          id: Date.now() + 1,
          type: &#39;assistant&#39;,
          content: randomResponse,
          timestamp: new Date(),
          personality: selectedPersonality,
        };

        setMessages((prev) => [...prev, assistantMessage]);
        setIsTyping(false);
      }, 2000);
    },
    [selectedPersonality]
  );

  const handleSendMessage = useCallback(() => {
    if (inputMessage.trim()) {
      sendMessage(inputMessage);
    }
  }, [inputMessage, sendMessage]);

  const handleVoiceInput = useCallback(() => {
    if (!isListening) {
      setIsListening(true);
      toast.loading(&#39;Listening... Speak now!&#39;);

      // Simulate voice recognition
      setTimeout(() => {
        const voiceInput = &#39;Hello, can you help me with a coding problem?&#39;;
        setInputMessage(voiceInput);
        setIsListening(false);
        toast.success(&#39;Voice input captured!&#39;);
      }, 3000);
    } else {
      setIsListening(false);
      toast.dismiss();
    }
  }, [isListening]);

  const handleKeyPress = useCallback(
    (e) => {
      if (e.key === &#39;Enter&#39; && !e.shiftKey) {
        e.preventDefault();
        handleSendMessage();
      }
    },
    [handleSendMessage]
  );

  const MessageBubble = ($2) => {
    const isUser = message.type === &#39;user&#39;;

    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={`flex ${isUser ? &#39;justify-end&#39; : &#39;justify-start&#39;} mb-4`}
      >
        <div
          className={`flex items-start space-x-3 max-w-xs lg:max-w-md ${isUser ? &#39;flex-row-reverse space-x-reverse&#39; : &#39;&#39;}`}
        >
          <div
            className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
              isUser ? &#39;bg-blue-500&#39; : &#39;bg-purple-500&#39;
            }`}
          >
            {isUser ? (
              <User className=&quot;w-4 h-4 text-white&quot; />
            ) : (
              <Bot className=&quot;w-4 h-4 text-white&quot; />
            )}
          </div>

          <div className={`flex-1 ${isUser ? &#39;text-right&#39; : &#39;text-left&#39;}`}>
            <div
              className={`inline-block px-4 py-2 rounded-lg ${
                isUser ? &#39;bg-blue-500 text-white&#39; : &#39;bg-gray-100 text-gray-900&#39;
              }`}
            >
              <p className=&quot;text-sm&quot;>{message.content}</p>
            </div>
            <p className=&quot;text-xs text-gray-500 mt-1&quot;>{message.timestamp.toLocaleTimeString()}</p>
          </div>
        </div>
      </motion.div>
    );
  };

  return (
    <div className=&quot;min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50&quot;>
      {/* Header */}
      <div className=&quot;bg-white shadow-sm border-b border-gray-200&quot;>
        <div className=&quot;max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6&quot;>
          <div className=&quot;flex items-center justify-between&quot;>
            <div>
              <h1 className=&quot;text-3xl font-bold text-gray-900 flex items-center space-x-3&quot;>
                <Brain className=&quot;w-8 h-8 text-indigo-600&quot; />
                <span>Quantum AI Assistant</span>
                <div className=&quot;flex items-center space-x-2&quot;>
                  <div className=&quot;w-2 h-2 bg-green-500 rounded-full animate-pulse&quot;></div>
                  <span className=&quot;text-sm text-green-600 font-medium&quot;>Online</span>
                </div>
              </h1>
              <p className=&quot;text-gray-600 mt-1&quot;>
                Advanced AI assistant with quantum computing capabilities
              </p>
            </div>

            <div className=&quot;flex items-center space-x-4&quot;>
              <button
                onClick={() => setVoiceEnabled(!voiceEnabled)}
                className={`px-4 py-2 rounded-lg transition-colors flex items-center space-x-2 ${
                  voiceEnabled
                    ? &#39;bg-green-100 text-green-700 hover:bg-green-200&#39;
                    : &#39;bg-red-100 text-red-700 hover:bg-red-200&#39;
                }`}
              >
                {voiceEnabled ? <Mic className=&quot;w-4 h-4&quot; /> : <MicOff className=&quot;w-4 h-4&quot; />}
                <span>Voice {voiceEnabled ? &#39;On&#39; : &#39;Off&#39;}</span>
              </button>

              <button className=&quot;px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors flex items-center space-x-2&quot;>
                <Settings className=&quot;w-4 h-4&quot; />
                <span>Settings</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className=&quot;max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8&quot;>
        <div className=&quot;grid grid-cols-1 lg:grid-cols-4 gap-8&quot;>
          {/* Left Panel - Controls */}
          <div className=&quot;lg:col-span-1 space-y-6&quot;>
            {/* Assistant Mode */}
            <div className=&quot;bg-white rounded-xl shadow-lg p-6&quot;>
              <h3 className=&quot;text-lg font-semibold text-gray-900 mb-4&quot;>Assistant Mode</h3>
              <div className=&quot;space-y-3&quot;>
                {assistantModes.map((mode) => {
                  const Icon = mode.icon;
                  return (
                    <button
                      key={mode.id}
                      onClick={() => setAssistantMode(mode.id)}
                      className={`w-full p-4 rounded-lg border-2 transition-all duration-200 text-left ${
                        assistantMode === mode.id
                          ? &#39;border-indigo-500 bg-indigo-50&#39;
                          : &#39;border-gray-200 hover:border-gray-300&#39;
                      }`}
                    >
                      <div className=&quot;flex items-center space-x-3&quot;>
                        <Icon
                          className={`w-5 h-5 ${
                            assistantMode === mode.id ? &#39;text-indigo-600&#39; : &#39;text-gray-600&#39;
                          }`}
                        />
                        <div>
                          <h4
                            className={`font-medium ${
                              assistantMode === mode.id ? &#39;text-indigo-900&#39; : &#39;text-gray-900&#39;
                            }`}
                          >
                            {mode.name}
                          </h4>
                          <p
                            className={`text-xs ${
                              assistantMode === mode.id ? &#39;text-indigo-700&#39; : &#39;text-gray-600&#39;
                            }`}
                          >
                            {mode.description}
                          </p>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Personality */}
            <div className=&quot;bg-white rounded-xl shadow-lg p-6&quot;>
              <h3 className=&quot;text-lg font-semibold text-gray-900 mb-4&quot;>Personality</h3>
              <select
                value={selectedPersonality}
                onChange={(e) => setSelectedPersonality(e.target.value)}
                className=&quot;w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent&quot;
              >
                {personalities.map((personality) => (
                  <option key={personality.id} value={personality.id}>
                    {personality.name}
                  </option>
                ))}
              </select>
            </div>

            {/* AI Capabilities */}
            <div className=&quot;bg-white rounded-xl shadow-lg p-6&quot;>
              <h3 className=&quot;text-lg font-semibold text-gray-900 mb-4&quot;>AI Capabilities</h3>
              <div className=&quot;space-y-3&quot;>
                {[
                  {
                    name: &#39;Natural Language Processing&#39;,
                    status: &#39;active&#39;,
                    icon: Brain,
                  },
                  { name: &#39;Voice Recognition&#39;, status: &#39;active&#39;, icon: Mic },
                  { name: &#39;Quantum Computing&#39;, status: &#39;active&#39;, icon: Zap },
                  { name: &#39;Machine Learning&#39;, status: &#39;active&#39;, icon: Cpu },
                  { name: &#39;Computer Vision&#39;, status: &#39;active&#39;, icon: Eye },
                  { name: &#39;Emotion Detection&#39;, status: &#39;active&#39;, icon: Heart },
                ].map((capability) => {
                  const Icon = capability.icon;
                  return (
                    <div
                      key={capability.name}
                      className=&quot;bg-white rounded-lg p-4 border border-gray-200&quot;
                    >
                      <div className=&quot;flex items-center space-x-3&quot;>
                        <div
                          className={`p-2 rounded-lg ${
                            capability.status === &#39;active&#39; ? &#39;bg-green-100&#39; : &#39;bg-gray-100&#39;
                          }`}
                        >
                          <Icon
                            className={`w-5 h-5 ${
                              capability.status === &#39;active&#39; ? &#39;text-green-600&#39; : &#39;text-gray-600&#39;
                            }`}
                          />
                        </div>
                        <div>
                          <h4 className=&quot;font-medium text-gray-900&quot;>{capability.name}</h4>
                          <p
                            className={`text-sm ${
                              capability.status === &#39;active&#39; ? &#39;text-green-600&#39; : &#39;text-gray-600&#39;
                            }`}
                          >
                            {capability.status === &#39;active&#39; ? &#39;Active&#39; : &#39;Inactive&#39;}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Panel - Chat Interface */}
          <div className=&quot;lg:col-span-3&quot;>
            <div className=&quot;bg-white rounded-xl shadow-lg h-[600px] flex flex-col&quot;>
              {/* Chat Header */}
              <div className=&quot;p-6 border-b border-gray-200&quot;>
                <div className=&quot;flex items-center justify-between&quot;>
                  <div className=&quot;flex items-center space-x-3&quot;>
                    <div className=&quot;w-3 h-3 bg-green-500 rounded-full animate-pulse&quot;></div>
                    <h3 className=&quot;text-lg font-semibold text-gray-900&quot;>
                      {assistantModes.find((m) => m.id === assistantMode)?.name}
                    </h3>
                  </div>
                  <div className=&quot;flex items-center space-x-2&quot;>
                    <span className=&quot;text-sm text-gray-500&quot;>{messages.length} messages</span>
                  </div>
                </div>
              </div>

              {/* Messages */}
              <div className=&quot;flex-1 overflow-y-auto p-6&quot;>
                <div className=&quot;space-y-4&quot;>
                  {messages.map((message) => (
                    <MessageBubble key={message.id} message={message} />
                  ))}

                  {isTyping && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className=&quot;flex justify-start mb-4&quot;
                    >
                      <div className=&quot;flex items-start space-x-3&quot;>
                        <div className=&quot;flex-shrink-0 w-8 h-8 rounded-full bg-purple-500 flex items-center justify-center&quot;>
                          <Bot className=&quot;w-4 h-4 text-white&quot; />
                        </div>
                        <div className=&quot;flex-1&quot;>
                          <div className=&quot;inline-block px-4 py-2 rounded-lg bg-gray-100&quot;>
                            <div className=&quot;flex space-x-1&quot;>
                              <div className=&quot;w-2 h-2 bg-gray-400 rounded-full animate-bounce&quot;></div>
                              <div
                                className=&quot;w-2 h-2 bg-gray-400 rounded-full animate-bounce&quot;
                                style={{ animationDelay: &#39;0.1s&#39; }}
                              ></div>
                              <div
                                className=&quot;w-2 h-2 bg-gray-400 rounded-full animate-bounce&quot;
                                style={{ animationDelay: &#39;0.2s&#39; }}
                              ></div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </div>
                <div ref={messagesEndRef} />
              </div>

              {/* Input Area */}
              <div className=&quot;p-6 border-t border-gray-200&quot;>
                <div className=&quot;flex items-end space-x-4&quot;>
                  <div className=&quot;flex-1&quot;>
                    <textarea
                      value={inputMessage}
                      onChange={(e) => setInputMessage(e.target.value)}
                      onKeyPress={handleKeyPress}
                      placeholder=&quot;Type your message here...&quot;
                      className=&quot;w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none&quot;
                      rows=&quot;2&quot;
                    />
                  </div>

                  <div className=&quot;flex items-center space-x-2&quot;>
                    {voiceEnabled && (
                      <button
                        onClick={handleVoiceInput}
                        disabled={isListening}
                        className={`p-3 rounded-lg transition-colors ${
                          isListening
                            ? &#39;bg-red-500 text-white&#39;
                            : &#39;bg-gray-100 text-gray-600 hover:bg-gray-200&#39;
                        }`}
                      >
                        {isListening ? <MicOff className=&quot;w-5 h-5&quot; /> : <Mic className=&quot;w-5 h-5&quot; />}
                      </button>
                    )}

                    <button
                      onClick={handleSendMessage}
                      disabled={!inputMessage.trim() || isTyping}
                      className=&quot;p-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors disabled:opacity-50&quot;
                    >
                      <Send className=&quot;w-5 h-5&quot; />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Code icon component
const Code = ({ className }) => (
  <svg className={className} fill=&quot;none&quot; stroke=&quot;currentColor&quot; viewBox=&quot;0 0 24 24&quot;>
    <path
      strokeLinecap=&quot;round&quot;
      strokeLinejoin=&quot;round&quot;
      strokeWidth={2}
      d=&quot;M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4&quot;
    />
  </svg>
);

// FileText icon component
const FileText = ({ className }) => (
  <svg className={className} fill=&quot;none&quot; stroke=&quot;currentColor&quot; viewBox=&quot;0 0 24 24&quot;>
    <path
      strokeLinecap=&quot;round&quot;
      strokeLinejoin=&quot;round&quot;
      strokeWidth={2}
      d=&quot;M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z&quot;
    />
  </svg>
);

// Eye icon component
const Eye = ({ className }) => (
  <svg className={className} fill=&quot;none&quot; stroke=&quot;currentColor&quot; viewBox=&quot;0 0 24 24&quot;>
    <path
      strokeLinecap=&quot;round&quot;
      strokeLinejoin=&quot;round&quot;
      strokeWidth={2}
      d=&quot;M15 12a3 3 0 11-6 0 3 3 0 016 0z&quot;
    />
    <path
      strokeLinecap=&quot;round&quot;
      strokeLinejoin=&quot;round&quot;
      strokeWidth={2}
      d=&quot;M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z&quot;
    />
  </svg>
);

export default QuantumAIAssistant;
