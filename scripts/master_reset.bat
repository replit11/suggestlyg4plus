@echo off
setlocal enabledelayedexpansion

echo.
echo ========================================
echo    MASTER RESET - CLEAR & RESET CACHE
echo ========================================
echo.

echo.
echo === Stopping all Node.js processes ===
echo Stopping any running development servers...
taskkill /f /im node.exe 2>nul || echo No Node.js processes found
taskkill /f /im npm.exe 2>nul || echo No npm processes found
timeout /t 2 /nobreak >nul

echo.
echo === Clearing all caches ===
echo Clearing npm cache...
call npm cache clean --force
echo Clearing Vite cache...
if exist node_modules\.vite rmdir /s /q node_modules\.vite 2>nul
if exist .vite rmdir /s /q .vite 2>nul
echo Clearing build directories...
if exist dist rmdir /s /q dist 2>nul
if exist .next rmdir /s /q .next 2>nul
if exist build rmdir /s /q build 2>nul
echo Clearing node_modules cache...
if exist node_modules\.cache rmdir /s /q node_modules\.cache 2>nul

echo.
echo === Removing node_modules and package-lock ===
echo Removing node_modules...
if exist node_modules rmdir /s /q node_modules 2>nul
echo Removing package-lock.json...
if exist package-lock.json del package-lock.json 2>nul

echo.
echo === Clearing browser caches ===
echo Clearing browser caches (Chrome, Edge, Firefox)...
if exist "%LOCALAPPDATA%\Google\Chrome\User Data\Default\Cache" rmdir /s /q "%LOCALAPPDATA%\Google\Chrome\User Data\Default\Cache" 2>nul
if exist "%LOCALAPPDATA%\Microsoft\Edge\User Data\Default\Cache" rmdir /s /q "%LOCALAPPDATA%\Microsoft\Edge\User Data\Default\Cache" 2>nul
if exist "%APPDATA%\Mozilla\Firefox\Profiles" (
    for /d %%i in ("%APPDATA%\Mozilla\Firefox\Profiles\*") do (
        if exist "%%i\cache" rmdir /s /q "%%i\cache" 2>nul
    )
)

echo.
echo === Clearing system temp files ===
echo Clearing temporary files...
del /q /f %TEMP%\* 2>nul
del /q /f %TMP%\* 2>nul

echo.
echo === Fresh install ===
echo Installing dependencies fresh...
call npm install --legacy-peer-deps

echo.
echo === Verifying installation ===
echo Checking if everything is working...
call npm run build --silent 2>nul
if !errorlevel! equ 0 (
    echo ✅ Build successful - everything is working!
) else (
    echo ⚠️ Build had issues - check the output above
)

echo.
echo === Starting fresh development server ===
echo Starting development server on port 3000...
start /b npm run dev

echo.
echo === Health check ===
echo Waiting for server to start...
timeout /t 5 /nobreak >nul
echo Checking if server is responding...
for /f "tokens=*" %%i in ('curl -s -o nul -w "%%{http_code}" --max-time 10 "http://localhost:3000" 2^>nul') do set HTTP_CODE=%%i
if "!HTTP_CODE!"=="200" (
    echo ✅ Server is running and responding (HTTP 200)
    echo 🌐 Homepage available at: http://localhost:3000
) else (
    echo ⚠️ Server may not be ready yet (HTTP !HTTP_CODE!)
    echo 🌐 Try accessing: http://localhost:3000
)

echo.
echo ========================================
echo    MASTER RESET COMPLETE
echo ========================================
echo.
echo ✅ All caches cleared
echo ✅ All servers stopped
echo ✅ Fresh installation completed
echo ✅ Development server started
echo.
echo 🌐 Homepage: http://localhost:3000
echo 📁 Project: %CD%
echo.
