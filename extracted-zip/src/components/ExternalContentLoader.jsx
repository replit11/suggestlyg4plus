import React, { useState, useRef } from &#39;react&#39;;
import { motion, AnimatePresence } from &#39;framer-motion&#39;;
import {
  Globe,
  ExternalLink,
  RefreshCw,
  Loader2,
  AlertTriangle,
  Maximize2,
  Minimize2,
  X,
  Download,
  Share2,
  EyeOff } from &#39;lucide-react&#39;;

const ExternalContentLoader = ($2) => {
  const [url, setUrl] = useState(&#39;&#39;);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(&#39;&#39;);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [content, setContent] = useState(&#39;&#39;);
  const [contentType, setContentType] = useState(&#39;html&#39;);
  const [history, setHistory] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(-1);
  const iframeRef = useRef(null);

  // Predefined external sites
  const predefinedSites = [
    { name: &#39;Homepage Preview&#39;, url: &#39;/homepage-preview.html&#39;, icon: Globe },
    { name: &#39;Homepage View&#39;, url: &#39;/homepage-view.html&#39;, icon: Eye },
    { name: &#39;Google&#39;, url: &#39;https://www.google.com&#39;, icon: ExternalLink },
    { name: &#39;GitHub&#39;, url: &#39;https://github.com&#39;, icon: ExternalLink },
    {
      name: &#39;Stack Overflow&#39;,
      url: &#39;https://stackoverflow.com&#39;,
      icon: ExternalLink,
    },
    {
      name: &#39;MDN Web Docs&#39;,
      url: &#39;https://developer.mozilla.org&#39;,
      icon: ExternalLink,
    },
  ];

  const loadContent = async (targetUrl) => {
    if (!targetUrl) return;

    setIsLoading(true);
    setError(&#39;&#39;);

    try {
      // Add to history
      const newHistory = [...history, targetUrl];
      setHistory(newHistory);
      setCurrentIndex(newHistory.length - 1);

      // Check if it&#39;s a local file
      if (targetUrl.startsWith(&#39;/&#39;)) {
        const response = await fetch(targetUrl);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const text = await response.text();
        setContent(text);
        setContentType(&#39;html&#39;);
        setUrl(targetUrl);
      } else {
        // For external URLs, we&#39;ll use an iframe
        setUrl(targetUrl);
        setContent(&#39;&#39;);
        setContentType(&#39;iframe&#39;);
      }
    } catch (err) {
      setError(`Failed to load content: ${err.message}`);
      } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    loadContent(url);
  };

  const goBack = () => {
    if (currentIndex > 0) {
      const newIndex = currentIndex - 1;
      setCurrentIndex(newIndex);
      loadContent(history[newIndex]);
    }
  };

  const goForward = () => {
    if (currentIndex < history.length - 1) {
      const newIndex = currentIndex + 1;
      setCurrentIndex(newIndex);
      loadContent(history[newIndex]);
    }
  };

  const refresh = () => {
    if (url) {
      loadContent(url);
    }
  };

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  const toggleControls = () => {
    setShowControls(!showControls);
  };

  const downloadContent = () => {
    if (content) {
      const blob = new Blob([content], { type: &#39;text/html&#39; });
      const url = URL.createObjectURL(blob);
      const a = document.createElement(&#39;a&#39;);
      a.href = url;
      a.download = &#39;downloaded-content.html&#39;;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }
  };

  const shareContent = () => {
    if (navigator.share) {
      navigator.share({
        title: &#39;External Content&#39;,
        url: url,
      });
    } else {
      navigator.clipboard.writeText(url);
      // You could add a toast notification here
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className={`${isFullscreen ? &#39;fixed inset-0 z-50 bg-white&#39; : &#39;w-full max-w-7xl mx-auto p-6&#39;}`}
    >
      {/* Header */}
      <div className=&quot;flex items-center justify-between mb-6&quot;>
        <div className=&quot;flex items-center space-x-3&quot;>
          <div className=&quot;p-2 bg-blue-100 rounded-lg&quot;>
            <Globe className=&quot;w-6 h-6 text-blue-600&quot; />
          </div>
          <div>
            <h1 className=&quot;text-2xl font-bold text-gray-900&quot;>External Content Loader</h1>
            <p className=&quot;text-sm text-gray-500&quot;>
              Load and view external websites and local content
            </p>
          </div>
        </div>

        <div className=&quot;flex items-center space-x-2&quot;>
          <button
            onClick={toggleControls}
            className=&quot;p-2 text-gray-500 hover:text-gray-700 transition-colors&quot;
            title=&quot;Toggle Controls&quot;
          >
            {showControls ? <EyeOff className=&quot;w-5 h-5&quot; /> : <Eye className=&quot;w-5 h-5&quot; />}
          </button>
          <button
            onClick={toggleFullscreen}
            className=&quot;p-2 text-gray-500 hover:text-gray-700 transition-colors&quot;
            title=&quot;Toggle Fullscreen&quot;
          >
            {isFullscreen ? <Minimize2 className=&quot;w-5 h-5&quot; /> : <Maximize2 className=&quot;w-5 h-5&quot; />}
          </button>
          {isFullscreen && (
            <button
              onClick={() => setIsFullscreen(false)}
              className=&quot;p-2 text-gray-500 hover:text-gray-700 transition-colors&quot;
              title=&quot;Close Fullscreen&quot;
            >
              <X className=&quot;w-5 h-5&quot; />
            </button>
          )}
        </div>
      </div>

      <AnimatePresence>
        {showControls && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: &#39;auto&#39; }}
            exit={{ opacity: 0, height: 0 }}
            className=&quot;mb-6&quot;
          >
            {/* URL Input */}
            <form onSubmit={handleSubmit} className=&quot;mb-4&quot;>
              <div className=&quot;flex space-x-2&quot;>
                <input
                  type=&quot;url&quot;
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder=&quot;Enter URL to load (e.g., https://example.com or /local-file.html)&quot;
                  className=&quot;flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500&quot;
                />
                <button
                  type=&quot;submit&quot;
                  disabled={isLoading}
                  className=&quot;px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors&quot;
                >
                  {isLoading ? <Loader2 className=&quot;w-5 h-5 animate-spin&quot; /> : &#39;Load&#39;}
                </button>
              </div>
            </form>

            {/* Navigation Controls */}
            <div className=&quot;flex items-center justify-between mb-4&quot;>
              <div className=&quot;flex items-center space-x-2&quot;>
                <button
                  onClick={goBack}
                  disabled={currentIndex <= 0}
                  className=&quot;px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors&quot;
                >
                  ← Back
                </button>
                <button
                  onClick={goForward}
                  disabled={currentIndex >= history.length - 1}
                  className=&quot;px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors&quot;
                >
                  Forward →
                </button>
                <button
                  onClick={refresh}
                  disabled={!url}
                  className=&quot;px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors&quot;
                >
                  <RefreshCw className=&quot;w-4 h-4&quot; />
                </button>
              </div>

              <div className=&quot;flex items-center space-x-2&quot;>
                <button
                  onClick={downloadContent}
                  disabled={!content}
                  className=&quot;px-3 py-1 text-sm bg-green-100 text-green-700 rounded hover:bg-green-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors&quot;
                  title=&quot;Download Content&quot;
                >
                  <Download className=&quot;w-4 h-4&quot; />
                </button>
                <button
                  onClick={shareContent}
                  disabled={!url}
                  className=&quot;px-3 py-1 text-sm bg-purple-100 text-purple-700 rounded hover:bg-purple-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors&quot;
                  title=&quot;Share URL&quot;
                >
                  <Share2 className=&quot;w-4 h-4&quot; />
                </button>
              </div>
            </div>

            {/* Predefined Sites */}
            <div className=&quot;mb-4&quot;>
              <h3 className=&quot;text-sm font-medium text-gray-700 mb-2&quot;>Quick Load:</h3>
              <div className=&quot;flex flex-wrap gap-2&quot;>
                {predefinedSites.map((site, index) => {
                  const Icon = site.icon;
                  return (
                    <button
                      key={index}
                      onClick={() => loadContent(site.url)}
                      className=&quot;flex items-center space-x-2 px-3 py-2 text-sm bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors&quot;
                    >
                      <Icon className=&quot;w-4 h-4&quot; />
                      <span>{site.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Error Display */}
      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className=&quot;mb-4 p-4 bg-red-50 border border-red-200 rounded-lg&quot;
          >
            <div className=&quot;flex items-center space-x-2&quot;>
              <AlertTriangle className=&quot;w-5 h-5 text-red-500&quot; />
              <span className=&quot;text-red-700&quot;>{error}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Content Display */}
      <div className=&quot;relative&quot;>
        {isLoading && (
          <div className=&quot;absolute inset-0 bg-white bg-opacity-75 flex items-center justify-center z-10&quot;>
            <div className=&quot;text-center&quot;>
              <Loader2 className=&quot;w-8 h-8 animate-spin text-blue-600 mx-auto mb-2&quot; />
              <p className=&quot;text-gray-600&quot;>Loading content...</p>
            </div>
          </div>
        )}

        {contentType === &#39;iframe&#39; && url && (
          <iframe
            ref={iframeRef}
            src={url}
            className=&quot;w-full border border-gray-200 rounded-lg&quot;
            style={{ height: isFullscreen ? &#39;calc(100vh - 200px)&#39; : &#39;600px&#39; }}
            title=&quot;External Content&quot;
            sandbox=&quot;allow-same-origin allow-scripts allow-forms allow-popups&quot;
          />
        )}

        {contentType === &#39;html&#39; && content && (
          <div
            className=&quot;w-full border border-gray-200 rounded-lg bg-white p-4 overflow-auto&quot;
            style={{ height: isFullscreen ? &#39;calc(100vh - 200px)&#39; : &#39;600px&#39; }}
          >
            <div dangerouslySetInnerHTML={{ __html: content }} />
          </div>
        )}

        {!url && !isLoading && (
          <div className=&quot;w-full h-96 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center&quot;>
            <div className=&quot;text-center&quot;>
              <Globe className=&quot;w-16 h-16 text-gray-400 mx-auto mb-4&quot; />
              <p className=&quot;text-gray-500&quot;>Enter a URL above to load content</p>
              <p className=&quot;text-sm text-gray-400 mt-2&quot;>
                Try one of the quick load options or enter a custom URL
              </p>
            </div>
          </div>
        )}
      </div>

      {/* History */}
      {history.length > 0 && showControls && (
        <div className=&quot;mt-6&quot;>
          <h3 className=&quot;text-sm font-medium text-gray-700 mb-2&quot;>History:</h3>
          <div className=&quot;flex flex-wrap gap-2&quot;>
            {history.map((item, index) => (
              <button
                key={index}
                onClick={() => {
                  setCurrentIndex(index);
                  loadContent(item);
                }}
                className={`px-3 py-1 text-xs rounded ${
                  index === currentIndex
                    ? &#39;bg-blue-100 text-blue-700&#39;
                    : &#39;bg-gray-100 text-gray-600 hover:bg-gray-200&#39;
                } transition-colors`}
              >
                {new URL(item, window.location.origin).hostname || item}
              </button>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default ExternalContentLoader;
