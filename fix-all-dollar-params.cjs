#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

function findJsxFiles(dir, files = []) {
  const items = fs.readdirSync(dir);

  for (const item of items) {
    const fullPath = path.join(dir, item);
    const stat = fs.statSync(fullPath);

    if (stat.isDirectory() && !item.includes('node_modules')) {
      findJsxFiles(fullPath, files);
    } else if (item.endsWith('.jsx')) {
      files.push(fullPath);
    }
  }

  return files;
}

function fixAllDollarParams() {
  console.log('🔧 Fixing all invalid $2 parameters in function declarations...');

  try {
    // Find all JSX files
    const jsxFiles = findJsxFiles('src');

    let totalFixed = 0;

    for (const file of jsxFiles) {
      let content = fs.readFileSync(file, 'utf8');
      let originalContent = content;

      // Fix function declarations with $2 parameters
      // Match patterns like: function ComponentName($2) { or export default function ComponentName($2) {
      content = content.replace(
        /(export\s+default\s+)?function\s+([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\(\s*\$2\s*\)\s*{/g,
        '$1function $2() {',
      );

      // Fix arrow functions with $2 parameters
      content = content.replace(
        /const\s+([a-zA-Z_$][a-zA-Z0-9_$]*)\s*=\s*\(\s*\$2\s*\)\s*=>/g,
        'const $1 = () =>',
      );

      // Fix function expressions with $2 parameters
      content = content.replace(/function\s*\(\s*\$2\s*\)\s*{/g, 'function() {');

      if (content !== originalContent) {
        fs.writeFileSync(file, content, 'utf8');
        console.log(`✅ Fixed: ${file}`);
        totalFixed++;
      }
    }

    console.log(`\n🎉 Fixed ${totalFixed} files with invalid $2 parameters`);

    // Also check for any remaining $2 references that might cause issues
    const remainingDollarRefs = findJsxFiles('src');
    let remainingIssues = 0;

    for (const file of remainingDollarRefs) {
      const content = fs.readFileSync(file, 'utf8');
      const dollarMatches = content.match(/\$2/g);
      if (dollarMatches) {
        console.log(`⚠️  Warning: ${file} still contains ${dollarMatches.length} $2 references`);
        remainingIssues += dollarMatches.length;
      }
    }

    if (remainingIssues > 0) {
      console.log(`\n⚠️  Total remaining $2 references: ${remainingIssues}`);
    } else {
      console.log('\n✅ All $2 parameter issues resolved!');
    }
  } catch (error) {
    console.error('❌ Error fixing dollar parameters:', error.message);
  }
}

// Run the fix
fixAllDollarParams();
