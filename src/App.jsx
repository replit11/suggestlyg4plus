import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Toaster } from 'react-hot-toast';
import HomePage from './pages/HomePage';

const App = () => {
  return (
    <>
      <Helmet>
        <title>SuggestlyG4+ - AI-Powered Business Platform | Transform Your Business</title>
        <meta
          name="description"
          content="Transform your business with AI-powered automation, real-time analytics, and intelligent insights. Start your free trial today."
        />
        <meta
          name="keywords"
          content="AI business platform, business automation, real-time analytics, AI insights, business intelligence, enterprise software"
        />
        <meta name="author" content="SuggestlyG4+" />
        <meta property="og:title" content="SuggestlyG4+ - AI-Powered Business Platform" />
        <meta property="og:description" content="Transform your business with AI-powered automation and real-time analytics." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://suggestlyg4plus.io" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="SuggestlyG4+ - AI-Powered Business Platform" />
        <meta name="twitter:description" content="Transform your business with AI-powered automation and real-time analytics." />
        <link rel="icon" type="image/svg+xml" href="/logo.svg" />
        <link rel="canonical" href="https://suggestlyg4plus.io" />
      </Helmet>

      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-violet-900">
        <HomePage />
        
        {/* Toast notifications */}
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: '#1F2937',
              color: '#fff',
              border: '1px solid #374151',
            },
            success: {
              duration: 3000,
              iconTheme: {
                primary: '#10B981',
                secondary: '#fff',
              },
            },
            error: {
              duration: 5000,
              iconTheme: {
                primary: '#EF4444',
                secondary: '#fff',
              },
            },
          }}
        />
      </div>
    </>
  );
};

export default App;
