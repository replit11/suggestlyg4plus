@echo off
setlocal enabledelayedexpansion

set BASE_URL=%BASE_URL%
if "%BASE_URL%"=="" set BASE_URL=http://localhost:3000

echo Checking health endpoints...

for %%e in ("/" "/api/health") do (
    set url=%BASE_URL%%%~e
    echo Checking: !url!
    
    for /f "tokens=*" %%i in ('curl -s -o nul -w "%%{http_code}" --max-time 10 "!url!" 2^>nul') do set code=%%i
    
    echo [!code!] !url!
    if !code! geq 500 (
        echo Server error at !url!
        exit /b 1
    )
)

echo Health checks completed
