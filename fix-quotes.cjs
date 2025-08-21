const fs = require('fs');
const path = require('path');

// Function to recursively find all JSX and JS files
function findJsxFiles(dir) {
  const files = [];
  const items = fs.readdirSync(dir);

  for (const item of items) {
    const fullPath = path.join(dir, item);
    const stat = fs.statSync(fullPath);

    if (stat.isDirectory() && !item.startsWith('.') && item !== 'node_modules') {
      files.push(...findJsxFiles(fullPath));
    } else if (item.endsWith('.jsx') || item.endsWith('.js')) {
      files.push(fullPath);
    }
  }

  return files;
}

// Function to fix over-escaped quotes
function fixQuotes(filePath) {
  try {
    let content = fs.readFileSync(filePath, 'utf8');

    // Fix over-escaped quotes in import statements
    const originalContent = content;
    content = content.replace(/&apos;/g, "'");
    content = content.replace(/&quot;/g, '"');

    // Fix over-escaped quotes in JSX attributes
    content = content.replace(/className=&quot;/g, 'className="');
    content = content.replace(/&quot;/g, '"');

    // Fix any remaining over-escaped entities
    content = content.replace(/&lt;/g, '<');
    content = content.replace(/&gt;/g, '>');
    content = content.replace(/&amp;/g, '&');

    if (content !== originalContent) {
      fs.writeFileSync(filePath, content, 'utf8');
      console.log(`Fixed quotes: ${filePath}`);
      return true;
    }
    return false;
  } catch (error) {
    console.error(`Error fixing ${filePath}:`, error.message);
    return false;
  }
}

// Main execution
console.log('🔧 Starting quote fix...');

const jsxFiles = findJsxFiles('./src');
console.log(`Found ${jsxFiles.length} files to process`);

let fixedCount = 0;
jsxFiles.forEach((file) => {
  try {
    if (fixQuotes(file)) {
      fixedCount++;
    }
  } catch (error) {
    console.error(`Failed to process ${file}:`, error.message);
  }
});

console.log(`✅ Fixed ${fixedCount} files`);
console.log('🎉 Quote fix complete!');
