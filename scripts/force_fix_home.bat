@echo off
setlocal enabledelayedexpansion

if not exist logs mkdir logs
if not exist backup mkdir backup
set REPORT=logs\force_fix_report.txt
echo. > "%REPORT%"

echo Force-Fix run: %date% %time% >> "%REPORT%"

section() (
    echo.
    echo === %~1 ===
    echo === %~1 === >> "%REPORT%"
)

section "Install"
if exist package-lock.json (
    call npm ci 2>&1 >> "%REPORT%" || call npm install 2>&1 >> "%REPORT%"
) else (
    call npm install 2>&1 >> "%REPORT%"
)

section "Clean build folders"
if exist .next (
    move .next backup\.next_%time:~0,2%%time:~3,2%%time:~6,2% 2>nul && echo backed up .next >> "%REPORT%"
)
if exist dist (
    move dist backup\dist_%time:~0,2%%time:~3,2%%time:~6,2% 2>nul && echo backed up dist >> "%REPORT%"
)
if exist node_modules\.cache rmdir /s /q node_modules\.cache 2>nul

section "Prettier: format"
call npm run format 2>&1 >> "%REPORT%" || echo Prettier failed >> "%REPORT%"

section "ESLint: auto-fix"
call npm run lint:fix 2>&1 >> "%REPORT%" || echo ESLint fix failed >> "%REPORT%"

section "Typecheck"
if exist tsconfig.json (
    call npm run typecheck 2>&1 >> "%REPORT%" || echo Typecheck failed >> "%REPORT%"
) else (
    echo No tsconfig.json — skipping typecheck >> "%REPORT%"
)

section "Run Unit Tests"
call npm run test --silent 2>&1 >> "%REPORT%"
if !errorlevel! equ 0 (
    echo Tests ok >> "%REPORT%"
) else (
    echo Tests had failures — continuing to diagnostics >> "%REPORT%"
)

section "Targeted diagnostics (homepage blockers)"
echo Searching for window / document usage (SSR risk)... >> "%REPORT%"
findstr /s /i "window\|document" src\*.* 2>nul || echo No window/document usage found >> "%REPORT%"

echo. >> "%REPORT%"
echo Searching for .add( and .push( occurrences... >> "%REPORT%"
findstr /s /i "\.add(\|\.push(" src\*.* 2>nul || echo No .add(/.push( usage found >> "%REPORT%"

if exist next.config.js (
    echo. >> "%REPORT%"
    echo Detected Next.js project — checking pages/ entries >> "%REPORT%"
    for /r pages %%f in (*.tsx *.jsx *.ts *.js) do (
        findstr /c:"export default" "%%f" >nul 2>&1 || (
            echo MISSING default export: %%f >> "%REPORT%"
            copy "%%f" "backup\%%~nxf.bak" >nul 2>&1
            findstr /c:"function Home" "%%f" >nul 2>&1 && (
                echo Attempting to add 'export default Home' to %%f >> "%REPORT%"
                echo. >> "%%f"
                echo export default Home; >> "%%f"
            )
        )
    )
)

section "Build"
call npm run build 2>&1 >> "%REPORT%"
if !errorlevel! equ 0 (
    echo Build succeeded >> "%REPORT%"
) else (
    echo Build failed — see above for TypeScript/ESLint/build errors >> "%REPORT%"
)

section "Start local dev server (brief)"
set PORT=3000
tasklist /fi "imagename eq node.exe" 2>nul | find /i "node.exe" >nul
if !errorlevel! equ 0 (
    echo Dev server already running — skipping start >> "%REPORT%"
) else (
    start /b npm run dev
    timeout /t 5 /nobreak >nul
)

section "Health check"
set BASE_URL=http://localhost:%PORT%
for /f "tokens=*" %%i in ('curl -s -o nul -w "%%{http_code}" --max-time 10 "%BASE_URL%" 2^>nul') do set HTTP_CODE=%%i
echo Homepage HTTP status: !HTTP_CODE! >> "%REPORT%"

section "Summary"
echo Logs saved to %REPORT% >> "%REPORT%"
echo Backups saved to backup\ >> "%REPORT%"

echo.
echo ✅ Force-fix script finished. If homepage still fails, copy the last 400 lines of %REPORT% and paste them here and I will produce exact code fixes. >> "%REPORT%"
