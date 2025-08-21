#!/usr/bin/env bash
set -euo pipefail

# Add your key endpoints here
ENDPOINTS=(
  "/"
  "/api/health"
)
BASE_URL=${BASE_URL:-"http://localhost:3000"}

for ep in "${ENDPOINTS[@]}"; do
  url="$BASE_URL$ep"
  code=$(curl -s -o /dev/null -w "%{http_code}" --max-time 10 "$url" || true)
  echo "[$code] $url"
  if [ "$code" -ge 500 ]; then
    echo "Server error at $url"; exit 1
  fi
done
