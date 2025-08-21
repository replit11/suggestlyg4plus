const fs = require('fs');
const path = require('path');

// Function to fix broken import statements
function fixImports(content) {
  // Fix empty identifiers in imports
  content = content.replace(/import\s*{\s*,\s*/g, 'import { ');
  content = content.replace(/,\s*,\s*/g, ', ');
  content = content.replace(/,\s*}\s*from/g, ' } from');
  content = content.replace(/,\s*,\s*([^}]*)\s*}/g, ', $1 }');

  // Fix empty as aliases
  content = content.replace(/\s+as\s*,/g, '');
  content = content.replace(/,\s*as\s+([^,}]*)/g, ', $1');

  // Fix empty identifiers
  content = content.replace(/,\s*([^a-zA-Z_$][^,}]*)/g, ', $1');

  return content;
}

// Function to process all JSX files
function processFiles(dir) {
  const files = fs.readdirSync(dir);

  files.forEach((file) => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);

    if (stat.isDirectory() && !file.startsWith('node_modules') && !file.startsWith('.')) {
      processFiles(filePath);
    } else if (file.endsWith('.jsx') || file.endsWith('.js')) {
      try {
        let content = fs.readFileSync(filePath, 'utf8');
        const originalContent = content;

        content = fixImports(content);

        if (content !== originalContent) {
          fs.writeFileSync(filePath, content, 'utf8');
          console.log(`✅ Fixed: ${filePath}`);
        }
      } catch (error) {
        console.log(`❌ Error processing ${filePath}:`, error.message);
      }
    }
  });
}

console.log('🔧 Fixing all broken import statements...');
processFiles('./src');
console.log('✅ All import statements fixed!');
