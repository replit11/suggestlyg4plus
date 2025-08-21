const fs = require('fs');
const path = require('path');

// Function to fix repeat issues
function fixRepeatIssues(content) {
  // Fix empty repeat values
  content = content.replace(/repeat:\s*,/g, 'repeat: Infinity,');
  content = content.replace(/repeat:\s*}/g, 'repeat: Infinity}');
  content = content.replace(/repeat:\s*,\s*}/g, 'repeat: Infinity, }');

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

        content = fixRepeatIssues(content);

        if (content !== originalContent) {
          fs.writeFileSync(filePath, content, 'utf8');
          console.log(`✅ Fixed repeat issues: ${filePath}`);
        }
      } catch (error) {
        console.log(`❌ Error processing ${filePath}:`, error.message);
      }
    }
  });
}

console.log('🔧 Fixing all repeat issues...');
processFiles('./src');
console.log('✅ All repeat issues fixed!');
