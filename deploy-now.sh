#!/bin/bash

# 🚀 Deploy Now - SuggestlyG4Plus
# Quick deployment script for immediate deployment

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Logging functions
log_info() {
    echo -e "${BLUE}ℹ️  $1${NC}"
}

log_success() {
    echo -e "${GREEN}✅ $1${NC}"
}

log_warning() {
    echo -e "${YELLOW}⚠️  $1${NC}"
}

log_error() {
    echo -e "${RED}❌ $1${NC}"
}

log_title() {
    echo -e "${BLUE}🚀 $1${NC}"
}

# Configuration
PROJECT_NAME="suggestlyg4plus"
VERSION="3.0.0"

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    log_error "package.json not found. Please run this script from the project root."
    exit 1
fi

log_title "Deploy Now - SuggestlyG4Plus"
log_info "Version: $VERSION"
log_info "Project: $PROJECT_NAME"
echo ""

# Check prerequisites
log_info "Checking prerequisites..."

# Check Node.js
if ! command -v node &> /dev/null; then
    log_error "Node.js is not installed"
    exit 1
else
    log_success "Node.js is installed"
fi

# Check npm
if ! command -v npm &> /dev/null; then
    log_error "npm is not installed"
    exit 1
else
    log_success "npm is installed"
fi

# Check git
if ! command -v git &> /dev/null; then
    log_error "git is not installed"
    exit 1
else
    log_success "git is installed"
fi

echo ""

# Install dependencies
log_info "Installing dependencies..."
if npm install; then
    log_success "Dependencies installed successfully"
else
    log_error "Failed to install dependencies"
    exit 1
fi

echo ""

# Build the project
log_info "Building project..."
if npm run build; then
    log_success "Project built successfully"
else
    log_error "Build failed"
    exit 1
fi

echo ""

# Deploy to platforms
log_title "Starting deployments..."

# Function to deploy to a platform
deploy_to_platform() {
    local platform=$1
    local command=$2
    local description=$3
    
    log_info "Deploying to $platform..."
    log_info "Description: $description"
    
    if eval "$command"; then
        log_success "Successfully deployed to $platform!"
        return 0
    else
        log_warning "Failed to deploy to $platform (this is normal if CLI is not installed)"
        return 1
    fi
}

# Deploy to Vercel (most popular)
if command -v vercel &> /dev/null; then
    deploy_to_platform "Vercel" "vercel --prod" "React apps, static sites, serverless functions"
else
    log_warning "Vercel CLI not installed. Install with: npm i -g vercel"
fi

# Deploy to Netlify
if command -v netlify &> /dev/null; then
    deploy_to_platform "Netlify" "netlify deploy --prod" "Static sites, JAMstack applications"
else
    log_warning "Netlify CLI not installed. Install with: npm install -g netlify-cli"
fi

# Deploy to Railway
if command -v railway &> /dev/null; then
    deploy_to_platform "Railway" "railway up" "Full-stack applications, databases"
else
    log_warning "Railway CLI not installed. Install with: npm install -g @railway/cli"
fi

# Deploy to Firebase
if command -v firebase &> /dev/null; then
    deploy_to_platform "Firebase" "firebase deploy" "Static sites, Progressive Web Apps"
else
    log_warning "Firebase CLI not installed. Install with: npm install -g firebase-tools"
fi

# Deploy to Render (if render.yaml exists)
if [ -f "render.yaml" ]; then
    if command -v render &> /dev/null; then
        deploy_to_platform "Render" "render deploy" "Static sites, web services"
    else
        log_warning "Render CLI not installed. Install with: npm install -g @render/cli"
    fi
fi

echo ""

# Create deployment report
log_info "Creating deployment report..."
cat > deployment-report.txt << EOF
SuggestlyG4Plus Deployment Report
================================

Timestamp: $(date)
Version: $VERSION
Project: $PROJECT_NAME

Deployment Status:
- Vercel: $(if command -v vercel &> /dev/null; then echo "CLI Available"; else echo "CLI Not Installed"; fi)
- Netlify: $(if command -v netlify &> /dev/null; then echo "CLI Available"; else echo "CLI Not Installed"; fi)
- Railway: $(if command -v railway &> /dev/null; then echo "CLI Available"; else echo "CLI Not Installed"; fi)
- Firebase: $(if command -v firebase &> /dev/null; then echo "CLI Available"; else echo "CLI Not Installed"; fi)
- Render: $(if command -v render &> /dev/null; then echo "CLI Available"; else echo "CLI Not Installed"; fi)

Next Steps:
1. Install platform CLIs for platforms you want to deploy to
2. Run: npm run deploy:everywhere for full deployment
3. Set up environment variables for each platform
4. Configure custom domains
5. Set up monitoring and analytics

Platform URLs (after deployment):
- Vercel: https://suggestlyg4plus.vercel.app
- Netlify: https://suggestlyg4plus.netlify.app
- Railway: https://suggestlyg4plus.railway.app
- Firebase: https://suggestlyg4plus.web.app
- Render: https://suggestlyg4plus.onrender.com

For full deployment guide, see: DEPLOYMENT_GUIDE.md
EOF

log_success "Deployment report created: deployment-report.txt"

echo ""

# Summary
log_title "Deployment Summary"
log_info "Project built successfully!"
log_info "Ready for deployment to your preferred platforms."

echo ""

log_info "To deploy to all platforms, run:"
echo "  npm run deploy:everywhere"

echo ""

log_info "To install platform CLIs, run:"
echo "  npm i -g vercel netlify-cli @railway/cli firebase-tools @render/cli"

echo ""

log_info "For detailed instructions, see:"
echo "  DEPLOYMENT_GUIDE.md"

echo ""

log_title "🎉 Ready to Deploy Everywhere!"
log_success "Your SuggestlyG4Plus application is ready for deployment!"
log_info "Choose your preferred platform and start deploying!"

echo ""

# Show available deployment commands
log_info "Available deployment commands:"
echo "  npm run deploy:vercel      - Deploy to Vercel"
echo "  npm run deploy:netlify     - Deploy to Netlify"
echo "  npm run deploy:railway     - Deploy to Railway"
echo "  npm run deploy:firebase    - Deploy to Firebase"
echo "  npm run deploy:render      - Deploy to Render"
echo "  npm run deploy:heroku      - Deploy to Heroku"
echo "  npm run deploy:aws         - Deploy to AWS Amplify"
echo "  npm run deploy:cloudflare  - Deploy to Cloudflare Pages"
echo "  npm run deploy:everywhere  - Deploy to ALL platforms"

echo ""

log_success "Deployment script completed successfully!"
