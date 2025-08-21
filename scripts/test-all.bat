@echo off
setlocal enabledelayedexpansion

echo.
echo ========================================
echo    COMPREHENSIVE FEATURE TESTING
echo ========================================
echo.

echo.
echo === Starting Development Server ===
echo Starting server for testing...
start /b npm run dev
timeout /t 5 /nobreak >nul

echo.
echo === Testing All Features ===
echo.

echo 1. Testing Homepage...
start http://localhost:3000
timeout /t 3 /nobreak >nul

echo 2. Testing Authentication...
start http://localhost:3000/login
timeout /t 2 /nobreak >nul
start http://localhost:3000/register
timeout /t 2 /nobreak >nul

echo 3. Testing Business Analytics...
start http://localhost:3000/business-analytics
timeout /t 2 /nobreak >nul

echo 4. Testing Stripe Checkout...
start http://localhost:3000/checkout
timeout /t 2 /nobreak >nul

echo 5. Testing File Upload & Deploy...
start http://localhost:3000/upload-deploy
timeout /t 2 /nobreak >nul

echo 6. Testing Original Design...
start http://localhost:3000/original
timeout /t 2 /nobreak >nul

echo 7. Testing New Design...
start http://localhost:3000/new-design
timeout /t 2 /nobreak >nul

echo 8. Testing Logo Test...
start http://localhost:3000/logo-test
timeout /t 2 /nobreak >nul

echo 9. Testing Debug Page...
start http://localhost:3000/debug
timeout /t 2 /nobreak >nul

echo.
echo ========================================
echo    FEATURE TESTING COMPLETE
echo ========================================
echo.
echo ✅ All test pages opened in browser
echo 🌐 Server running at: http://localhost:3000
echo.
echo Test the following features manually:
echo - Authentication (Login/Register)
echo - Business Analytics Dashboard
echo - Stripe Payment Integration
echo - File Upload & Deployment
echo - AI Assistant Bots (Lux & Orla)
echo - Responsive Design (mobile/desktop)
echo - Navigation between pages
echo.
