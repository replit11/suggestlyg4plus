import React from &#39;react&#39;;
import { motion } from &#39;framer-motion&#39;;
import { AlertTriangle, RefreshCw, Home, ArrowLeft } from &#39;lucide-react&#39;;

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
      retryCount: 0,
    };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    this.setState({
      error: error,
      errorInfo: errorInfo,
    });

    // Log error to console in development
    if (process.env.NODE_ENV === &#39;development&#39;) {
      }

    // In production, you would send this to your error reporting service
    // Example: Sentry.captureException(error, { extra: errorInfo });
  }

  handleRetry = () => {
    this.setState((prevState) => ({
      hasError: false,
      error: null,
      errorInfo: null,
      retryCount: prevState.retryCount + 1,
    }));
  };

  handleGoHome = () => {
    window.location.href = &#39;/&#39;;
  };

  handleGoBack = () => {
    window.history.back();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className=&quot;min-h-screen bg-gradient-to-br from-luxury-darker via-luxury-dark to-luxury-darker flex items-center justify-center p-6&quot;>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className=&quot;max-w-md w-full bg-glass backdrop-blur-md border border-luxury-gold/20 rounded-2xl p-8 text-center&quot;
          >
            <div className=&quot;w-16 h-16 bg-red-500/20 border border-red-500/30 rounded-2xl flex items-center justify-center mx-auto mb-6&quot;>
              <AlertTriangle className=&quot;w-8 h-8 text-red-400&quot; />
            </div>

            <h1 className=&quot;text-2xl font-display font-bold text-luxury-light mb-4&quot;>
              Something went wrong
            </h1>

            <p className=&quot;text-luxury-gray mb-6&quot;>
              We encountered an unexpected error. Our team has been notified and is working to
              resolve this issue.
            </p>

            {process.env.NODE_ENV === &#39;development&#39; && this.state.error && (
              <details className=&quot;mb-6 text-left&quot;>
                <summary className=&quot;text-sm text-luxury-gold cursor-pointer mb-2&quot;>
                  Error Details (Development)
                </summary>
                <div className=&quot;bg-luxury-dark/50 rounded-lg p-4 text-xs font-mono text-red-400 overflow-auto max-h-32&quot;>
                  <div className=&quot;mb-2&quot;>
                    <strong>Error:</strong> {this.state.error.toString()}
                  </div>
                  {this.state.errorInfo && (
                    <div>
                      <strong>Stack:</strong>
                      <pre className=&quot;whitespace-pre-wrap mt-1&quot;>
                        {this.state.errorInfo.componentStack}
                      </pre>
                    </div>
                  )}
                </div>
              </details>
            )}

            <div className=&quot;space-y-3&quot;>
              <button
                onClick={this.handleRetry}
                className=&quot;w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-luxury-gold to-yellow-500 text-black font-medium py-3 px-4 rounded-xl hover:scale-105 transition-transform duration-300&quot;
              >
                <RefreshCw className=&quot;w-4 h-4&quot; />
                <span>Try Again</span>
              </button>

              <div className=&quot;flex space-x-3&quot;>
                <button
                  onClick={this.handleGoBack}
                  className=&quot;flex-1 flex items-center justify-center space-x-2 bg-luxury-gold/20 border border-luxury-gold/30 text-luxury-gold font-medium py-3 px-4 rounded-xl hover:bg-luxury-gold/30 transition-colors duration-300&quot;
                >
                  <ArrowLeft className=&quot;w-4 h-4&quot; />
                  <span>Go Back</span>
                </button>

                <button
                  onClick={this.handleGoHome}
                  className=&quot;flex-1 flex items-center justify-center space-x-2 bg-luxury-gold/20 border border-luxury-gold/30 text-luxury-gold font-medium py-3 px-4 rounded-xl hover:bg-luxury-gold/30 transition-colors duration-300&quot;
                >
                  <Home className=&quot;w-4 h-4&quot; />
                  <span>Home</span>
                </button>
              </div>
            </div>

            {this.state.retryCount > 0 && (
              <p className=&quot;text-xs text-luxury-gray mt-4&quot;>
                Retry attempt: {this.state.retryCount}
              </p>
            )}
          </motion.div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
