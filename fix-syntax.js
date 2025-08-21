const fs = require('fs');
const path = require('path');
const glob = require('glob');

// Function to fix corrupted import statements
function fixImportStatements(content) {
  // Fix import statements with extra semicolons and commas
  let fixed = content;

  // Fix import {; pattern
  fixed = fixed.replace(
    /import \{;\s*\n\s*([^}]+);\s*\n\s*\} from ['"]([^'"]+)['"];?/g,
    (match, imports, source) => {
      // Clean up the imports by removing extra semicolons and commas
      const cleanImports = imports
        .split('\n')
        .map((line) => line.trim())
        .filter((line) => line && !line.startsWith(';'))
        .map((line) => line.replace(/;$/, '').replace(/,$/, ''))
        .filter((line) => line.length > 0)
        .join(',\n  ');

      return `import {\n  ${cleanImports}\n} from '${source}';`;
    },
  );

  // Fix other common syntax issues
  fixed = fixed.replace(/,\s*,/g, ','); // Remove double commas
  fixed = fixed.replace(/;\s*;/g, ';'); // Remove double semicolons
  fixed = fixed.replace(/\(\s*;/g, '('); // Remove semicolons after opening parentheses
  fixed = fixed.replace(/;\s*\)/g, ')'); // Remove semicolons before closing parentheses

  return fixed;
}

// Function to process a single file
function processFile(filePath) {
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    const fixedContent = fixImportStatements(content);

    if (content !== fixedContent) {
      fs.writeFileSync(filePath, fixedContent, 'utf8');
      console.log(`Fixed: ${filePath}`);
      return true;
    }
    return false;
  } catch (error) {
    console.error(`Error processing ${filePath}:`, error.message);
    return false;
  }
}

// Main execution
console.log('Starting syntax fix process...');

// Find all JSX files
const jsxFiles = glob.sync('src/**/*.jsx', { absolute: true });
console.log(`Found ${jsxFiles.length} JSX files to process`);

let fixedCount = 0;
for (const file of jsxFiles) {
  if (processFile(file)) {
    fixedCount++;
  }
}

console.log(`\nFixed ${fixedCount} files out of ${jsxFiles.length} total files.`);
console.log('Syntax fix process completed.');



