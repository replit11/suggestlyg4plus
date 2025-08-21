@echo off
REM 🚀 SuggestlyG4Plus - Windows Deployment Script

echo 🚀 Starting comprehensive deployment for SuggestlyG4Plus...

REM 1. Build the project
echo 📦 Building project...
call npm run build

if %errorlevel% neq 0 (
    echo ❌ Build failed! Exiting...
    exit /b 1
)

echo ✅ Build successful!

REM 2. Deploy to Vercel
echo 🌐 Deploying to Vercel...
call npm run deploy:vercel

REM 3. Deploy to Netlify (if configured)
echo 🌐 Attempting Netlify deployment...
call npx netlify-cli deploy --prod --dir=dist

REM 4. Deploy to Firebase (if configured)
echo 🔥 Attempting Firebase deployment...
call npm run deploy:firebase

REM 5. Deploy to Railway (if configured)
echo 🚂 Attempting Railway deployment...
call npm run deploy:railway

REM 6. Run tests
echo 🧪 Running tests...
call npm test

REM 7. Generate deployment report
echo 📊 Generating deployment report...
echo Deployment completed at: %date% %time% > deployment-report.txt

echo 🎉 Comprehensive deployment completed!
echo 📋 Check deployment-report.txt for details

pause

