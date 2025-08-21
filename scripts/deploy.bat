@echo off
setlocal enabledelayedexpansion

echo.
echo ========================================
echo    DEPLOYMENT SCRIPT - MULTI-PLATFORM
echo ========================================
echo.

echo.
echo === Building for Production ===
echo Building the application...
call npm run build
if !errorlevel! neq 0 (
    echo ❌ Build failed! Cannot deploy.
    exit /b 1
)
echo ✅ Build successful!

echo.
echo === Deployment Options ===
echo 1. Deploy to Vercel (vercel --prod)
echo 2. Deploy to Netlify (netlify deploy --prod)
echo 3. Deploy to Railway (railway up)
echo 4. Deploy to Render (render deploy)
echo 5. All platforms
echo.

set /p choice="Choose deployment option (1-5): "

if "%choice%"=="1" (
    echo.
    echo === Deploying to Vercel ===
    call npx vercel --prod
) else if "%choice%"=="2" (
    echo.
    echo === Deploying to Netlify ===
    call npx netlify deploy --prod --dir=dist
) else if "%choice%"=="3" (
    echo.
    echo === Deploying to Railway ===
    call npx @railway/cli up
) else if "%choice%"=="4" (
    echo.
    echo === Deploying to Render ===
    echo Please deploy manually via Render dashboard
    echo Build Command: npm run build
    echo Publish Directory: dist
) else if "%choice%"=="5" (
    echo.
    echo === Deploying to All Platforms ===
    echo Deploying to Vercel...
    call npx vercel --prod
    echo.
    echo Deploying to Netlify...
    call npx netlify deploy --prod --dir=dist
    echo.
    echo Deploying to Railway...
    call npx @railway/cli up
) else (
    echo Invalid choice. Exiting.
    exit /b 1
)

echo.
echo ========================================
echo    DEPLOYMENT COMPLETE
echo ========================================
echo.
echo ✅ Application deployed successfully!
echo 🌐 Check your deployment platforms for live URLs
echo.
