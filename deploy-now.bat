@echo off
setlocal enabledelayedexpansion

REM 🚀 Deploy Now - SuggestlyG4Plus
REM Quick deployment script for immediate deployment

echo.
echo 🚀 Deploy Now - SuggestlyG4Plus
echo ================================
echo.

REM Configuration
set PROJECT_NAME=suggestlyg4plus
set VERSION=3.0.0

echo Version: %VERSION%
echo Project: %PROJECT_NAME%
echo.

REM Check if we're in the right directory
if not exist "package.json" (
    echo ❌ package.json not found. Please run this script from the project root.
    pause
    exit /b 1
)

REM Check prerequisites
echo ℹ️  Checking prerequisites...

REM Check Node.js
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed
    pause
    exit /b 1
) else (
    echo ✅ Node.js is installed
)

REM Check npm
npm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ npm is not installed
    pause
    exit /b 1
) else (
    echo ✅ npm is installed
)

REM Check git
git --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ git is not installed
    pause
    exit /b 1
) else (
    echo ✅ git is installed
)

echo.

REM Install dependencies
echo ℹ️  Installing dependencies...
call npm install
if %errorlevel% neq 0 (
    echo ❌ Failed to install dependencies
    pause
    exit /b 1
) else (
    echo ✅ Dependencies installed successfully
)

echo.

REM Build the project
echo ℹ️  Building project...
call npm run build
if %errorlevel% neq 0 (
    echo ❌ Build failed
    pause
    exit /b 1
) else (
    echo ✅ Project built successfully
)

echo.

REM Deploy to platforms
echo 🚀 Starting deployments...
echo.

REM Function to deploy to a platform
:deploy_platform
set platform=%1
set command=%2
set description=%3

echo ℹ️  Deploying to %platform%...
echo ℹ️  Description: %description%

call %command%
if %errorlevel% equ 0 (
    echo ✅ Successfully deployed to %platform%!
) else (
    echo ⚠️  Failed to deploy to %platform% (this is normal if CLI is not installed)
)
echo.
goto :eof

REM Deploy to Vercel (most popular)
vercel --version >nul 2>&1
if %errorlevel% equ 0 (
    call :deploy_platform "Vercel" "vercel --prod" "React apps, static sites, serverless functions"
) else (
    echo ⚠️  Vercel CLI not installed. Install with: npm i -g vercel
    echo.
)

REM Deploy to Netlify
netlify --version >nul 2>&1
if %errorlevel% equ 0 (
    call :deploy_platform "Netlify" "netlify deploy --prod" "Static sites, JAMstack applications"
) else (
    echo ⚠️  Netlify CLI not installed. Install with: npm install -g netlify-cli
    echo.
)

REM Deploy to Railway
railway --version >nul 2>&1
if %errorlevel% equ 0 (
    call :deploy_platform "Railway" "railway up" "Full-stack applications, databases"
) else (
    echo ⚠️  Railway CLI not installed. Install with: npm install -g @railway/cli
    echo.
)

REM Deploy to Firebase
firebase --version >nul 2>&1
if %errorlevel% equ 0 (
    call :deploy_platform "Firebase" "firebase deploy" "Static sites, Progressive Web Apps"
) else (
    echo ⚠️  Firebase CLI not installed. Install with: npm install -g firebase-tools
    echo.
)

REM Deploy to Render (if render.yaml exists)
if exist "render.yaml" (
    render --version >nul 2>&1
    if %errorlevel% equ 0 (
        call :deploy_platform "Render" "render deploy" "Static sites, web services"
    ) else (
        echo ⚠️  Render CLI not installed. Install with: npm install -g @render/cli
        echo.
    )
)

echo.

REM Create deployment report
echo ℹ️  Creating deployment report...

(
echo SuggestlyG4Plus Deployment Report
echo ================================
echo.
echo Timestamp: %date% %time%
echo Version: %VERSION%
echo Project: %PROJECT_NAME%
echo.
echo Deployment Status:
vercel --version >nul 2>&1 && echo - Vercel: CLI Available || echo - Vercel: CLI Not Installed
netlify --version >nul 2>&1 && echo - Netlify: CLI Available || echo - Netlify: CLI Not Installed
railway --version >nul 2>&1 && echo - Railway: CLI Available || echo - Railway: CLI Not Installed
firebase --version >nul 2>&1 && echo - Firebase: CLI Available || echo - Firebase: CLI Not Installed
render --version >nul 2>&1 && echo - Render: CLI Available || echo - Render: CLI Not Installed
echo.
echo Next Steps:
echo 1. Install platform CLIs for platforms you want to deploy to
echo 2. Run: npm run deploy:everywhere for full deployment
echo 3. Set up environment variables for each platform
echo 4. Configure custom domains
echo 5. Set up monitoring and analytics
echo.
echo Platform URLs (after deployment):
echo - Vercel: https://suggestlyg4plus.vercel.app
echo - Netlify: https://suggestlyg4plus.netlify.app
echo - Railway: https://suggestlyg4plus.railway.app
echo - Firebase: https://suggestlyg4plus.web.app
echo - Render: https://suggestlyg4plus.onrender.com
echo.
echo For full deployment guide, see: DEPLOYMENT_GUIDE.md
) > deployment-report.txt

echo ✅ Deployment report created: deployment-report.txt

echo.

REM Summary
echo 🚀 Deployment Summary
echo ℹ️  Project built successfully!
echo ℹ️  Ready for deployment to your preferred platforms.

echo.

echo ℹ️  To deploy to all platforms, run:
echo   npm run deploy:everywhere

echo.

echo ℹ️  To install platform CLIs, run:
echo   npm i -g vercel netlify-cli @railway/cli firebase-tools @render/cli

echo.

echo ℹ️  For detailed instructions, see:
echo   DEPLOYMENT_GUIDE.md

echo.

echo 🎉 Ready to Deploy Everywhere!
echo ✅ Your SuggestlyG4Plus application is ready for deployment!
echo ℹ️  Choose your preferred platform and start deploying!

echo.

REM Show available deployment commands
echo ℹ️  Available deployment commands:
echo   npm run deploy:vercel      - Deploy to Vercel
echo   npm run deploy:netlify     - Deploy to Netlify
echo   npm run deploy:railway     - Deploy to Railway
echo   npm run deploy:firebase    - Deploy to Firebase
echo   npm run deploy:render      - Deploy to Render
echo   npm run deploy:heroku      - Deploy to Heroku
echo   npm run deploy:aws         - Deploy to AWS Amplify
echo   npm run deploy:cloudflare  - Deploy to Cloudflare Pages
echo   npm run deploy:everywhere  - Deploy to ALL platforms

echo.

echo ✅ Deployment script completed successfully!
echo.
pause
