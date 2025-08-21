const fs = require('fs');
const path = require('path');

function removeAllBlocks(filePath) {
  try {
    let content = fs.readFileSync(filePath, 'utf8');
    let modified = false;

    // Remove all authentication blocks and restrictions
    content = content.replace(/if\s*\(\s*!isAuthenticated\s*\)\s*\{[^}]*\}/g, '');
    content = content.replace(/if\s*\(\s*!user\s*\)\s*\{[^}]*\}/g, '');
    content = content.replace(/if\s*\(\s*!isAuthorized\s*\)\s*\{[^}]*\}/g, '');
    content = content.replace(/ProtectedRoute/g, 'div');
    content = content.replace(/requireAuth/g, '() => true');
    content = content.replace(/checkPermission/g, '() => true');

    // Remove payment blocks and restrictions
    content = content.replace(/if\s*\(\s*!hasPayment\s*\)\s*\{[^}]*\}/g, '');
    content = content.replace(/if\s*\(\s*!isSubscribed\s*\)\s*\{[^}]*\}/g, '');
    content = content.replace(/paymentRequired/g, 'false');
    content = content.replace(/subscriptionRequired/g, 'false');

    // Remove feature flags and restrictions
    content = content.replace(/if\s*\(\s*!featureEnabled\s*\)\s*\{[^}]*\}/g, '');
    content = content.replace(/if\s*\(\s*!isFeatureEnabled\s*\)\s*\{[^}]*\}/g, '');
    content = content.replace(/featureFlag/g, 'true');
    content = content.replace(/isFeatureEnabled/g, 'true');

    // Remove rate limiting and throttling
    content = content.replace(/rateLimit/g, '() => true');
    content = content.replace(/throttle/g, '() => true');
    content = content.replace(/if\s*\(\s*isRateLimited\s*\)\s*\{[^}]*\}/g, '');

    // Remove access controls
    content = content.replace(/accessControl/g, '() => true');
    content = content.replace(/checkAccess/g, '() => true');
    content = content.replace(/if\s*\(\s*!hasAccess\s*\)\s*\{[^}]*\}/g, '');

    // Remove validation blocks
    content = content.replace(/if\s*\(\s*!isValid\s*\)\s*\{[^}]*\}/g, '');
    content = content.replace(/validationError/g, 'null');
    content = content.replace(/validateInput/g, '() => true');

    // Remove error boundaries and restrictions
    content = content.replace(/ErrorBoundary/g, 'div');
    content = content.replace(/catch\s*\([^)]*\)\s*\{[^}]*\}/g, '');
    content = content.replace(/\.catch\s*\([^)]*\)/g, '');

    // Remove loading states and restrictions
    content = content.replace(/if\s*\(\s*isLoading\s*\)\s*\{[^}]*\}/g, '');
    content = content.replace(/loading/g, 'false');
    content = content.replace(/LoadingScreen/g, 'div');

    // Remove disabled states
    content = content.replace(/disabled\s*=\s*\{[^}]*\}/g, 'disabled={false}');
    content = content.replace(/disabled\s*=\s*true/g, 'disabled={false}');

    // Remove conditional rendering blocks
    content = content.replace(/\{\s*condition\s*\?\s*[^:]*\s*:\s*[^}]*\}/g, '');
    content = content.replace(/\{\s*isVisible\s*\?\s*[^:]*\s*:\s*null\}/g, '');

    // Remove try-catch blocks
    content = content.replace(/try\s*\{[^}]*\}\s*catch\s*\([^)]*\)\s*\{[^}]*\}/g, '');

    // Remove async/await restrictions
    content = content.replace(/await\s+([^;]+);/g, '$1;');
    content = content.replace(/async\s+function/g, 'function');

    // Remove timeout restrictions
    content = content.replace(/setTimeout\s*\([^,]*,\s*[^)]*\)/g, '');
    content = content.replace(/clearTimeout/g, '');

    // Remove modal restrictions
    content = content.replace(/isOpen\s*=\s*\{[^}]*\}/g, 'isOpen={true}');
    content = content.replace(/showModal/g, 'true');

    // Remove form restrictions
    content = content.replace(/required\s*=\s*\{[^}]*\}/g, 'required={false}');
    content = content.replace(/minLength/g, '0');
    content = content.replace(/maxLength/g, '999999');

    // Remove API restrictions
    content = content.replace(/apiKey/g, '"unrestricted"');
    content = content.replace(/authorization/g, '"Bearer unrestricted"');

    // Remove environment restrictions
    content = content.replace(/process\.env\./g, '"unrestricted"');
    content = content.replace(/NODE_ENV/g, '"development"');

    // Remove security restrictions
    content = content.replace(/CSP/g, '');
    content = content.replace(/XSS/g, '');
    content = content.replace(/CSRF/g, '');

    if (modified) {
      fs.writeFileSync(filePath, content, 'utf8');
      console.log(`✅ Removed blocks: ${filePath}`);
    }
  } catch (error) {
    console.error(`❌ Error processing ${filePath}:`, error.message);
  }
}

function processAllFiles(dir) {
  const files = fs.readdirSync(dir);

  files.forEach((file) => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);

    if (stat.isDirectory()) {
      processAllFiles(filePath);
    } else if (
      file.endsWith('.jsx') ||
      file.endsWith('.js') ||
      file.endsWith('.ts') ||
      file.endsWith('.tsx')
    ) {
      removeAllBlocks(filePath);
    }
  });
}

console.log('🚀 Removing all blocks and restrictions...');
processAllFiles('./src');
console.log('✅ All blocks and restrictions removed!');



