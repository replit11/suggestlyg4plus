const fs = require('fs');
const path = require('path');

// Function to fix common syntax errors
function fixFile(filePath) {
  try {
    let content = fs.readFileSync(filePath, 'utf8');
    let modified = false;

    // Fix 1: Replace HTML entities
    content = content.replace(/&#39;/g, "'");
    content = content.replace(/&quot;/g, '"');
    content = content.replace(/&lt;/g, '<');
    content = content.replace(/&gt;/g, '>');
    content = content.replace(/&amp;/g, '&');

    // Fix 2: Fix malformed try-catch blocks
    content = content.replace(/} catch \(error\) { console\.error\(error\); }/g, '');
    content = content.replace(/} catch \(error\) { console\.error\(error\); };/g, '');

    // Fix 3: Fix missing function declarations
    const functionPatterns = [
      {
        pattern: /\/\/ const (\w+) = \(\) => \{[\s\S]*?return \([\s\S]*?\);[\s\S]*?\};/g,
        replacement: (match, funcName) => {
          return match.replace(`// const ${funcName} = () => {`, `const ${funcName} = () => {`);
        },
      },
      {
        pattern: /\/\/ const (\w+) = \(\) => \{[\s\S]*?\};/g,
        replacement: (match, funcName) => {
          return match.replace(`// const ${funcName} = () => {`, `const ${funcName} = () => {`);
        },
      },
    ];

    functionPatterns.forEach(({ pattern, replacement }) => {
      const newContent = content.replace(pattern, replacement);
      if (newContent !== content) {
        content = newContent;
        modified = true;
      }
    });

    // Fix 4: Fix export default const syntax
    content = content.replace(/export default const (\w+) = \(\) => \{/g, 'const $1 = () => {');

    // Fix 5: Fix missing semicolons in object literals
    content = content.replace(/(\w+): ([^,}]+)(?=\s*[,}])/g, '$1: $2,');

    // Fix 6: Fix broken object properties
    content = content.replace(/icon: ,/g, 'icon: null,');
    content = content.replace(/\/\* \*\/: '([^']+)'/g, 'plan: "$1"');
    content = content.replace(/\/\* amount \*\/: ([^,]+)/g, 'amount: $1');

    // Fix 7: Fix malformed headers
    content = content.replace(
      /Content-: 'application\/json'/g,
      "'Content-Type': 'application/json'",
    );

    // Fix 8: Fix broken regex patterns
    content = content.replace(
      /`\$\{this\.endpoints\.auth\}\/login`/g,
      '`${this.endpoints.auth}/login`',
    );

    if (modified) {
      fs.writeFileSync(filePath, content, 'utf8');
      console.log(`✅ Fixed: ${filePath}`);
    }
  } catch (error) {
    console.error(`❌ Error fixing ${filePath}:`, error.message);
  }
}

// Function to recursively find and fix files
function fixDirectory(dirPath) {
  const files = fs.readdirSync(dirPath);

  files.forEach((file) => {
    const filePath = path.join(dirPath, file);
    const stat = fs.statSync(filePath);

    if (stat.isDirectory() && !file.startsWith('.') && file !== 'node_modules') {
      fixDirectory(filePath);
    } else if (file.endsWith('.js') || file.endsWith('.jsx')) {
      fixFile(filePath);
    }
  });
}

// Start fixing from src directory
console.log('🔧 Starting critical error fixes...');
fixDirectory('./src');
console.log('✅ Critical error fixes completed!');
