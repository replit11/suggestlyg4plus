@echo off
setlocal enabledelayedexpansion

echo 🎯 SuggestlyG4Plus Server Manager
echo =================================

if "%1"=="" goto :help
if "%1"=="start" goto :start
if "%1"=="start-prod" goto :start-prod
if "%1"=="kill" goto :kill
if "%1"=="status" goto :status
if "%1"=="restart" goto :restart
if "%1"=="clean" goto :clean
goto :help

:start
echo 🚀 Starting development server...
echo 🔄 Killing existing processes...
taskkill /F /IM node.exe >nul 2>&1
timeout /t 2 /nobreak >nul
echo ✅ Starting fresh development server...
npm run dev
goto :end

:start-prod
echo 🚀 Starting production server...
echo 🔄 Killing existing processes...
taskkill /F /IM node.exe >nul 2>&1
timeout /t 2 /nobreak >nul
echo 🔨 Building production version...
npm run build
echo ✅ Starting production server...
npm run preview
goto :end

:kill
echo 🔄 Killing all Node.js processes...
taskkill /F /IM node.exe
echo ✅ All Node.js processes terminated
goto :end

:status
echo 📊 Server Status Report
echo =====================
echo.
echo Checking ports 3000-3008 and 4173...
for /L %%i in (3000,1,3008) do (
    netstat -ano | findstr :%%i >nul
    if !errorlevel! equ 0 (
        echo Port %%i: 🔴 In Use
    ) else (
        echo Port %%i: 🟢 Available
    )
)
netstat -ano | findstr :4173 >nul
if !errorlevel! equ 0 (
    echo Port 4173: 🔴 In Use
) else (
    echo Port 4173: 🟢 Available
)
goto :end

:restart
echo 🔄 Restarting development server...
taskkill /F /IM node.exe >nul 2>&1
timeout /t 3 /nobreak >nul
echo ✅ Starting fresh development server...
npm run dev
goto :end

:clean
echo 🧹 Cleaning up all processes...
taskkill /F /IM node.exe >nul 2>&1
echo ✅ Cleaned up all processes
goto :end

:help
echo.
echo Usage: server-manager.bat [command]
echo.
echo Commands:
echo   start       - Start development server
echo   start-prod  - Start production server
echo   kill        - Kill all Node.js processes
echo   status      - Show server status
echo   restart     - Restart development server
echo   clean       - Clean up all processes
echo.
echo Examples:
echo   server-manager.bat start
echo   server-manager.bat status
echo   server-manager.bat restart
echo.

:end
endlocal
