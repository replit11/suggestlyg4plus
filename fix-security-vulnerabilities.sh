#!/bin/bash

# 🔒 Security Vulnerability Fix Script
# For SUGGESTLY ELITE Business Platform

echo "🔍 SUGGESTLY ELITE - Security Vulnerability Fix"
echo "================================================"

# Check current vulnerabilities
echo "📊 Current security status:"
npm audit --audit-level=moderate --format=table

echo ""
echo "🔧 Attempting to fix vulnerabilities..."

# Try safe fixes first
echo "1️⃣  Running safe fixes..."
npm audit fix

# Check if issues remain
echo ""
echo "📊 Status after safe fixes:"
npm audit --audit-level=moderate --format=table

# Ask about force fixes
echo ""
echo "⚠️  Some vulnerabilities may require breaking changes."
echo "🔧 To apply all fixes (including breaking changes), run:"
echo "   npm audit fix --force"
echo ""
echo "📋 Current vulnerable packages:"
npm audit --json | jq -r '.advisories | to_entries[] | "   - \(.value.module_name) (\(.value.severity))"' 2>/dev/null || echo "   Unable to parse vulnerability details"

echo ""
echo "🎯 Recommended actions:"
echo "   1. Review the vulnerabilities above"
echo "   2. Test your application after fixes"
echo "   3. Update your CI workflow if needed"
echo "   4. Consider manual dependency updates"

echo ""
echo "✅ Security fix script completed!"
