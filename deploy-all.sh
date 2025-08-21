#!/bin/bash

# 🚀 SuggestlyG4Plus - Comprehensive Deployment Script
# This script deploys the application to all configured platforms

echo "🚀 Starting comprehensive deployment for SuggestlyG4Plus..."

# 1. Build the project
echo "📦 Building project..."
npm run build

if [ $? -eq 0 ]; then
    echo "✅ Build successful!"
else
    echo "❌ Build failed! Exiting..."
    exit 1
fi

# 2. Deploy to Vercel
echo "🌐 Deploying to Vercel..."
npm run deploy:vercel

# 3. Deploy to Netlify (if configured)
echo "🌐 Attempting Netlify deployment..."
if command -v netlify &> /dev/null; then
    npx netlify-cli deploy --prod --dir=dist
else
    echo "⚠️  Netlify CLI not found, skipping..."
fi

# 4. Deploy to Firebase (if configured)
echo "🔥 Attempting Firebase deployment..."
if command -v firebase &> /dev/null; then
    npm run deploy:firebase
else
    echo "⚠️  Firebase CLI not found, skipping..."
fi

# 5. Deploy to Railway (if configured)
echo "🚂 Attempting Railway deployment..."
npm run deploy:railway

# 6. Run tests
echo "🧪 Running tests..."
npm test

# 7. Generate deployment report
echo "📊 Generating deployment report..."
echo "Deployment completed at: $(date)" > deployment-report.txt
echo "Build size: $(du -sh dist/ | cut -f1)" >> deployment-report.txt

echo "🎉 Comprehensive deployment completed!"
echo "📋 Check deployment-report.txt for details"

