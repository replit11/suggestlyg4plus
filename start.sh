#!/bin/sh

# Railway Start Script
echo "🚀 Starting SUGGESTLY ELITE app on port $PORT"

# Use Railway's PORT environment variable or default to 3000
PORT=${PORT:-3000}

# Build the application first
echo "📦 Building the application..."
npm run build

# Check if build was successful
if [ $? -eq 0 ]; then
    echo "✅ Build successful, serving from dist directory"
    # Serve the built files from dist directory
    npx http-server dist -p $PORT -a 0.0.0.0
else
    echo "❌ Build failed"
    exit 1
fi
