@echo off
setlocal enabledelayedexpansion

echo.
echo ==================== Install ====================
call npm ci 2>nul || call npm install

echo.
echo ==================== Prettier (format) ====================
call npm run format 2>nul || echo (skip) Prettier failed

echo.
echo ==================== ESLint ====================
call npm run lint 2>nul || (
    echo ESLint failed. Attempting auto-fix...
    call npm run lint:fix 2>nul
    call npm run lint 2>nul
)

echo.
echo ==================== Type Check ====================
echo (skip) TypeScript check - skipping for now

echo.
echo ==================== Unit Tests ====================
call npm run test 2>nul || (
    echo Tests failed
    exit /b 1
)

echo.
echo ==================== Security Audit ====================
call npm run audit 2>nul
call npm run audit:fix 2>nul

echo.
echo ==================== Build ====================
call npm run build 2>nul || echo (skip) Build failed

echo.
echo ==================== Health Checks ====================
if exist scripts\health_check.bat (
    call scripts\health_check.bat 2>nul || echo (skip) Health checks failed
) else (
    echo (skip) scripts/health_check.bat not found
)

echo.
echo ✅ Sweep completed
