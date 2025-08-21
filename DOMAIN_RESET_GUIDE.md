# 🔄 Domain Reset Guide - SUGGESTLY ELITE

## Overview

This guide explains how to completely reset all domain configurations in your SUGGESTLY ELITE project. The domain reset process removes all references to `suggestlyg4plus.io` and prepares your project for a fresh domain configuration.

## 🚨 Important Warning

**This process will:**

- Remove all domain-related files
- Update all configuration files
- Clean documentation files
- Create a backup before making changes
- Reset to localhost:3000 for development

**This action cannot be undone!** Always review the backup before proceeding.

## 🛠️ Quick Reset Options

### Option 1: Windows (Recommended)

```bash
# Double-click or run:
reset-domain.bat
```

### Option 2: Unix/Linux/Mac

```bash
# Make executable (if needed):
chmod +x reset-domain.sh

# Run the script:
./reset-domain.sh
```

### Option 3: Direct Node.js

```bash
# Run directly with Node.js:
node reset-domain.js
```

## 📋 What Gets Reset

### Files Removed

- `add-domain-programmatically.js`
- `add-domain-simple.js`
- `domain-setup-complete.cjs`
- `domain-setup-report.json`
- `domain-setup-summary.md`
- `domain-resolution-guide.md`
- `verify-domain-status.js`
- `vercel-domain-verification.txt`
- `QUICK_DOMAIN_SETUP.py`

### Files Updated

- `env.example` - Environment configuration
- `src/config/runtime.js` - Runtime configuration
- `api-keys-config.json` - API configuration
- `advanced-config.json` - Advanced settings
- `app.json` - App configuration
- `package.json` - Package settings
- `vercel.json` - Vercel deployment
- `netlify.toml` - Netlify deployment
- `firebase.json` - Firebase configuration
- `railway.json` - Railway deployment
- `render.yaml` - Render deployment
- `app.yaml` - App platform config

### Documentation Cleaned

- `README.md`
- `DEPLOYMENT_GUIDE.md`
- `DOMAIN_SETUP.md`
- `LIVE_DEPLOYMENT_GUIDE.md`
- `DEMO_SITES.md`
- `API_KEY_GUIDE.md`
- And many more...

## 🔄 Domain Changes

### Before Reset

- **Domain**: `suggestlyg4plus.io`
- **API**: `https://api.suggestlyg4plus.io`
- **CDN**: `https://cdn.suggestlyg4plus.io`
- **Email**: `support@suggestlyg4plus.io`

### After Reset

- **Domain**: `localhost:3000`
- **API**: `http://localhost:3000/api`
- **CDN**: `http://localhost:3000`
- **Email**: `support@example.com`

## 📦 Backup System

The reset script automatically creates a backup before making any changes:

```
backup/
└── domain-reset-YYYY-MM-DDTHH-MM-SS-sssZ/
    ├── env.example
    ├── src/config/runtime.js
    ├── api-keys-config.json
    ├── README.md
    └── ... (all modified files)
```

## 📊 Reset Report

After completion, a detailed report is generated:

```json
{
  "timestamp": "2025-01-XX...",
  "oldDomain": "suggestlyg4plus.io",
  "newDomain": "localhost:3000",
  "backupLocation": "./backup/domain-reset-...",
  "filesUpdated": [...],
  "filesCleaned": [...],
  "filesRemoved": [...],
  "nextSteps": [...]
}
```

## 🎯 After Reset - Next Steps

### 1. Review Backup

```bash
# Check what was backed up:
ls -la backup/domain-reset-*/
```

### 2. Update Environment

```bash
# Copy the new environment template:
cp .env.example .env

# Edit with your actual values:
nano .env  # or use your preferred editor
```

### 3. Test Application

```bash
# Install dependencies:
npm install

# Start development server:
npm run dev

# Test at: http://localhost:3000
```

### 4. Update Deployment Settings

#### Vercel

1. Go to Vercel Dashboard
2. Select your project
3. Go to Settings → Domains
4. Remove old domain
5. Add new domain

#### Netlify

1. Go to Netlify Dashboard
2. Select your site
3. Go to Domain Management
4. Remove old domain
5. Add new domain

#### Other Platforms

- Update domain settings in respective dashboards
- Update DNS records if needed
- Verify SSL certificates

### 5. Update External Services

#### Email Services

- Update sender domains
- Update webhook URLs
- Update authentication settings

#### Analytics Platforms

- Update Google Analytics domains
- Update tracking codes
- Update conversion goals

#### Payment Processors

- Update Stripe webhook URLs
- Update PayPal return URLs
- Update payment success/failure URLs

### 6. Verify Everything Works

#### Test Checklist

- [ ] Homepage loads correctly
- [ ] All pages are accessible
- [ ] API endpoints respond
- [ ] Forms submit properly
- [ ] Authentication works
- [ ] Payments process correctly
- [ ] Analytics track properly
- [ ] Email notifications send
- [ ] External integrations work

## 🔧 Manual Reset (Advanced)

If you prefer to reset manually:

### 1. Create Backup

```bash
mkdir -p backup/manual-reset-$(date +%Y%m%d-%H%M%S)
cp -r * backup/manual-reset-$(date +%Y%m%d-%H%M%S)/
```

### 2. Remove Domain Files

```bash
rm -f add-domain-*.js
rm -f domain-*.{cjs,json,md}
rm -f verify-domain-status.js
rm -f QUICK_DOMAIN_SETUP.py
```

### 3. Update Configuration Files

```bash
# Use sed to replace domain references:
sed -i 's/suggestlyg4plus\.io/localhost:3000/g' env.example
sed -i 's/suggestlyg4plus\.io/localhost:3000/g' src/config/runtime.js
# ... repeat for other files
```

### 4. Update Documentation

```bash
# Clean documentation files:
find . -name "*.md" -exec sed -i 's/suggestlyg4plus\.io/localhost:3000/g' {} \;
```

## 🚨 Troubleshooting

### Reset Failed

```bash
# Check if Node.js is installed:
node --version

# Check if files exist:
ls -la reset-domain.*

# Run with verbose output:
node reset-domain.js 2>&1 | tee reset-log.txt
```

### Backup Issues

```bash
# Check backup directory:
ls -la backup/

# Restore from backup:
cp -r backup/domain-reset-*/env.example ./
```

### Configuration Issues

```bash
# Check current domain references:
grep -r "suggestlyg4plus.io" . --exclude-dir=node_modules --exclude-dir=backup

# Manual cleanup:
find . -name "*.js" -exec sed -i 's/suggestlyg4plus\.io/localhost:3000/g' {} \;
```

## 📞 Support

If you encounter issues:

1. **Check the backup folder** - Original files are preserved
2. **Review the reset report** - Detailed information about changes
3. **Check the logs** - Error messages and warnings
4. **Manual restoration** - Copy files back from backup if needed

## 🎉 Success Indicators

Your domain reset is successful when:

- ✅ All domain files are removed
- ✅ Configuration files updated to localhost:3000
- ✅ Documentation cleaned of old domain references
- ✅ Backup created successfully
- ✅ Reset report generated
- ✅ Application runs on localhost:3000
- ✅ No errors in console

---

**🔄 Your project is now ready for a fresh domain configuration!**


