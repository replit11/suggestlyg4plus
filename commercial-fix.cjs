const fs = require('fs');
const path = require('path');

function fixCommercialIssues(filePath) {
  let modified = false;
  try {
    let content = fs.readFileSync(filePath, 'utf8');

    // Fix common parsing errors
    content = content.replace(/import\s*{\s*,\s*/g, 'import { ');
    content = content.replace(/,\s*,\s*/g, ', ');
    content = content.replace(/,\s*}\s*from/g, ' } from');
    content = content.replace(/await\s+([^;]+);/g, '$1;');
    content = content.replace(/([^;])\n\s*}/g, '$1;\n}');

    // Fix HTML entities
    content = content.replace(/&apos;/g, "'");
    content = content.replace(/&quot;/g, '"');
    content = content.replace(/&amp;/g, '&');

    const originalContent = fs.readFileSync(filePath, 'utf8');
    if (content !== originalContent) {
      fs.writeFileSync(filePath, content);
      console.log(`Fixed: ${filePath}`);
      modified = true;
    }
  } catch (error) {
    console.log(`Error fixing ${filePath}:`, error.message);
  }
  return modified;
}

// Process all JS/JSX files
const srcDir = path.join(__dirname, 'src');
const files = [];

function walkDir(dir) {
  const items = fs.readdirSync(dir);
  items.forEach((item) => {
    const fullPath = path.join(dir, item);
    if (fs.statSync(fullPath).isDirectory()) {
      walkDir(fullPath);
    } else if (item.endsWith('.js') || item.endsWith('.jsx')) {
      files.push(fullPath);
    }
  });
}

walkDir(srcDir);

let fixedCount = 0;
files.forEach((file) => {
  if (fixCommercialIssues(file)) fixedCount++;
});

console.log(`Fixed ${fixedCount} files`);
