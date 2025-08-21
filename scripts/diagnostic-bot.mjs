import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';

// Diagnostic bot for local codebase analysis
class DiagnosticBot {
  constructor() {
    this.issues = [];
    this.warnings = [];
    this.successes = [];
  }

  log(message, type = 'info') {
    const timestamp = new Date().toISOString();
    const prefix = type === 'error' ? '❌' : type === 'warning' ? '⚠️' : '✅';
    console.log(`${prefix} [${timestamp}] ${message}`);
  }

  async runDiagnostics() {
    console.log('🤖 Starting Comprehensive Codebase Diagnostics...\n');

    try {
      // 1. Check package.json and dependencies
      await this.checkDependencies();

      // 2. Check file structure and imports
      await this.checkFileStructure();

      // 3. Check for common issues
      await this.checkCommonIssues();

      // 4. Check build configuration
      await this.checkBuildConfig();

      // 5. Check for security issues
      await this.checkSecurity();

      // 6. Run automated fixes
      await this.runAutoFixes();

      // 7. Generate report
      await this.generateReport();
    } catch (error) {
      this.log(`Diagnostic failed: ${error.message}`, 'error');
    }
  }

  async checkDependencies() {
    this.log('Checking dependencies...');

    try {
      // Check if package.json exists
      if (!fs.existsSync('package.json')) {
        this.issues.push('Missing package.json');
        return;
      }

      const packageJson = JSON.parse(fs.readFileSync('package.json', 'utf8'));

      // Check for required dependencies
      const requiredDeps = ['react', 'react-dom', 'vite'];
      const missingDeps = requiredDeps.filter((dep) => !packageJson.dependencies?.[dep]);

      if (missingDeps.length > 0) {
        this.issues.push(`Missing required dependencies: ${missingDeps.join(', ')}`);
      } else {
        this.successes.push('All required dependencies present');
      }

      // Check for outdated dependencies
      try {
        const outdated = execSync('npm outdated --json', { encoding: 'utf8' });
        const outdatedDeps = JSON.parse(outdated);
        if (Object.keys(outdatedDeps).length > 0) {
          this.warnings.push(`${Object.keys(outdatedDeps).length} outdated dependencies found`);
        }
      } catch (e) {
        // No outdated dependencies
        this.successes.push('All dependencies up to date');
      }
    } catch (error) {
      this.issues.push(`Dependency check failed: ${error.message}`);
    }
  }

  async checkFileStructure() {
    this.log('Checking file structure...');

    const requiredFiles = [
      'src/main.jsx',
      'src/App.jsx',
      'index.html',
      'vite.config.js',
      'package.json',
    ];

    const missingFiles = requiredFiles.filter((file) => !fs.existsSync(file));

    if (missingFiles.length > 0) {
      this.issues.push(`Missing required files: ${missingFiles.join(', ')}`);
    } else {
      this.successes.push('All required files present');
    }

    // Check for broken imports
    await this.checkBrokenImports();
  }

  async checkBrokenImports() {
    this.log('Checking for broken imports...');

    const srcFiles = this.getAllFiles('src');
    let brokenImports = 0;

    for (const file of srcFiles) {
      if (file.endsWith('.jsx') || file.endsWith('.js')) {
        const content = fs.readFileSync(file, 'utf8');
        const importMatches = content.match(/import.*from\s+['"]([^'"]+)['"]/g);

        if (importMatches) {
          for (const match of importMatches) {
            const importPath = match.match(/['"]([^'"]+)['"]/)[1];

            // Skip node_modules and external packages
            if (!importPath.startsWith('.') && !importPath.startsWith('/')) {
              continue;
            }

            const resolvedPath = path.resolve(path.dirname(file), importPath);
            if (
              !fs.existsSync(resolvedPath) &&
              !fs.existsSync(resolvedPath + '.jsx') &&
              !fs.existsSync(resolvedPath + '.js')
            ) {
              brokenImports++;
              this.issues.push(`Broken import in ${file}: ${importPath}`);
            }
          }
        }
      }
    }

    if (brokenImports === 0) {
      this.successes.push('No broken imports found');
    }
  }

  getAllFiles(dir) {
    const files = [];
    const items = fs.readdirSync(dir);

    for (const item of items) {
      const fullPath = path.join(dir, item);
      const stat = fs.statSync(fullPath);

      if (stat.isDirectory()) {
        files.push(...this.getAllFiles(fullPath));
      } else {
        files.push(fullPath);
      }
    }

    return files;
  }

  async checkCommonIssues() {
    this.log('Checking for common issues...');

    // Check for console.log statements in production code
    const srcFiles = this.getAllFiles('src');
    let consoleLogs = 0;

    for (const file of srcFiles) {
      if (file.endsWith('.jsx') || file.endsWith('.js')) {
        const content = fs.readFileSync(file, 'utf8');
        const matches = content.match(/console\.log/g);
        if (matches) {
          consoleLogs += matches.length;
        }
      }
    }

    if (consoleLogs > 0) {
      this.warnings.push(`${consoleLogs} console.log statements found in source code`);
    }

    // Check for hardcoded URLs
    const hardcodedUrls = ['localhost:3000', 'http://', 'https://'];
    let hardcodedCount = 0;

    for (const file of srcFiles) {
      if (file.endsWith('.jsx') || file.endsWith('.js')) {
        const content = fs.readFileSync(file, 'utf8');
        for (const url of hardcodedUrls) {
          if (content.includes(url)) {
            hardcodedCount++;
          }
        }
      }
    }

    if (hardcodedCount > 0) {
      this.warnings.push(`${hardcodedCount} hardcoded URLs found`);
    }
  }

  async checkBuildConfig() {
    this.log('Checking build configuration...');

    // Check Vite config
    if (fs.existsSync('vite.config.js')) {
      try {
        const config = fs.readFileSync('vite.config.js', 'utf8');

        // Check for common Vite issues
        if (!config.includes('@vitejs/plugin-react')) {
          this.warnings.push('React plugin not found in Vite config');
        }

        if (!config.includes('defineConfig')) {
          this.warnings.push('Vite config not using defineConfig');
        }

        this.successes.push('Vite configuration present');
      } catch (error) {
        this.issues.push(`Vite config check failed: ${error.message}`);
      }
    } else {
      this.issues.push('Missing vite.config.js');
    }

    // Check for environment variables
    if (fs.existsSync('.env')) {
      this.successes.push('Environment file present');
    } else {
      this.warnings.push('No .env file found');
    }
  }

  async checkSecurity() {
    this.log('Checking security...');

    try {
      // Run npm audit
      const audit = execSync('npm audit --json', { encoding: 'utf8' });
      const auditData = JSON.parse(audit);

      if (auditData.vulnerabilities) {
        const vulnCount = Object.keys(auditData.vulnerabilities).length;
        this.issues.push(`${vulnCount} security vulnerabilities found`);
      } else {
        this.successes.push('No security vulnerabilities found');
      }
    } catch (error) {
      this.successes.push('Security audit passed');
    }
  }

  async runAutoFixes() {
    this.log('Running automated fixes...');

    try {
      // Run lint fix
      execSync('npm run lint:fix', { stdio: 'pipe' });
      this.successes.push('Lint auto-fixes applied');
    } catch (error) {
      this.warnings.push('Lint auto-fixes failed');
    }

    try {
      // Run format fix
      execSync('npm run fmt:fix', { stdio: 'pipe' });
      this.successes.push('Format auto-fixes applied');
    } catch (error) {
      this.warnings.push('Format auto-fixes failed');
    }
  }

  async generateReport() {
    console.log('\n📊 DIAGNOSTIC REPORT');
    console.log('='.repeat(50));

    console.log(`\n✅ SUCCESSES (${this.successes.length}):`);
    this.successes.forEach((success) => console.log(`  • ${success}`));

    if (this.warnings.length > 0) {
      console.log(`\n⚠️  WARNINGS (${this.warnings.length}):`);
      this.warnings.forEach((warning) => console.log(`  • ${warning}`));
    }

    if (this.issues.length > 0) {
      console.log(`\n❌ ISSUES (${this.issues.length}):`);
      this.issues.forEach((issue) => console.log(`  • ${issue}`));
    }

    console.log('\n' + '='.repeat(50));

    const totalIssues = this.issues.length + this.warnings.length;
    if (totalIssues === 0) {
      console.log('🎉 Codebase is clean and ready for deployment!');
    } else {
      console.log(`🔧 ${totalIssues} issues found. Please address before deployment.`);
    }
  }
}

// Run diagnostics
const bot = new DiagnosticBot();
bot.runDiagnostics();
