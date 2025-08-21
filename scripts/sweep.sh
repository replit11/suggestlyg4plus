#!/usr/bin/env bash
set -euo pipefail

section() { echo; echo "==================== $1 ===================="; }

ts_check() {
  if [ -f tsconfig.json ]; then
    section "Type Check"; npm run typecheck
  else
    echo "(skip) No tsconfig.json found"
  fi
}

build_cmd() {
  if [ -f package.json ] && jq -e '.scripts.build' package.json >/dev/null 2>&1; then
    section "Build"; npm run build
  else
    echo "(skip) No build script"
  fi
}

section "Install"; npm ci || npm install
section "Prettier (format)"; npm run format || true
section "ESLint"; npm run lint || (echo "ESLint failed. Attempting auto-fix..."; npm run lint:fix; npm run lint)

ts_check

section "Unit Tests"; npm run test || (echo "Tests failed" && exit 1)

section "Security Audit"; npm run audit; npm run audit:fix

build_cmd

section "Health Checks"
if [ -f ./scripts/health_check.sh ]; then
  bash ./scripts/health_check.sh || true
else
  echo "(skip) scripts/health_check.sh not found"
fi

echo
echo "✅ Sweep completed"
