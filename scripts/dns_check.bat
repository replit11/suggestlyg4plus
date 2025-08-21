@echo off
setlocal enabledelayedexpansion

set DOMAIN=%1
if "%DOMAIN%"=="" set DOMAIN=suggestlyg4plus.io

echo 🔎 DNS check for %DOMAIN%

echo A/AAAA records:
nslookup %DOMAIN% 2>nul || echo (skip) nslookup not available

echo CNAME (www):
nslookup www.%DOMAIN% 2>nul || echo (skip) nslookup not available

echo NS servers:
nslookup -type=ns %DOMAIN% 2>nul || echo (skip) nslookup not available

echo TXT (verification):
nslookup -type=txt %DOMAIN% 2>nul || echo (skip) nslookup not available

echo.
echo 🌐 HTTP(S) check: https://%DOMAIN%
for /f "tokens=*" %%i in ('curl -s -o nul -w "%%{http_code}" --max-time 10 "https://%DOMAIN%" 2^>nul') do set code=%%i

echo Status: !code! (200-399 expected)
if !code! geq 200 if !code! lss 400 (
    echo ✅ Reachable over HTTPS
) else (
    echo ❌ Not reachable. Check DNS/hosting/SSL.
)

