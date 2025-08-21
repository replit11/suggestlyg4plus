#!/usr/bin/env bash
set -euo pipefail
DOMAIN=${1:-"suggestlyg4plus.io"}

if ! command -v dig >/dev/null 2>&1; then
  echo "Please install 'dig' (bind-utils) to run DNS checks"; exit 1
fi

 echo "🔎 DNS check for $DOMAIN"
 echo "A/AAAA records:"; dig +short $DOMAIN A; dig +short $DOMAIN AAAA
 echo "CNAME (www):"; dig +short www.$DOMAIN CNAME
 echo "NS servers:"; dig +short $DOMAIN NS
 echo "TXT (verification):"; dig +short $DOMAIN TXT

# Basic HTTPS check
URL="https://$DOMAIN"
 echo "\n🌐 HTTP(S) check: $URL"
code=$(curl -s -o /dev/null -w "%{http_code}" --max-time 10 "$URL" || true)
 echo "Status: $code (200-399 expected)"
if [ "$code" -ge 200 ] && [ "$code" -lt 400 ]; then
  echo "✅ Reachable over HTTPS"
else
  echo "❌ Not reachable. Check DNS/hosting/SSL."
fi
