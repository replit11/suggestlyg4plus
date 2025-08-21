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

function fixRemainingDollarRefs() {
  console.log('🔧 Fixing remaining $2 references...');

  try {
    const jsxFiles = findJsxFiles('src');
    let totalFixed = 0;

    for (const file of jsxFiles) {
      let content = fs.readFileSync(file, 'utf8');
      let originalContent = content;

      // Fix $2 references in various contexts

      // Fix $2 in object properties (e.g., $2: value)
      content = content.replace(/\$2\s*:/g, 'value:');

      // Fix $2 in destructuring (e.g., const { $2 } = props)
      content = content.replace(/\{\s*\$2\s*\}/g, '{ value }');

      // Fix $2 in function calls (e.g., function($2))
      content = content.replace(/function\s*\(\s*\$2\s*\)/g, 'function(value)');

      // Fix $2 in arrow functions (e.g., ($2) =>)
      content = content.replace(/\(\s*\$2\s*\)\s*=>/g, '(value) =>');

      // Fix $2 in variable assignments (e.g., const $2 = ...)
      content = content.replace(/const\s+\$2\s*=/g, 'const value =');

      // Fix $2 in parameter lists (e.g., function test($2, other))
      content = content.replace(/\(\s*([^)]*),\s*\$2\s*\)/g, '($1, value)');
      content = content.replace(/\(\s*\$2\s*,\s*([^)]*)\s*\)/g, '(value, $1)');

      // Fix $2 in JSX props (e.g., <Component $2={...} />)
      content = content.replace(/\$2\s*=/g, 'value=');

      // Fix $2 in template literals or strings
      content = content.replace(/\$2/g, 'value');

      if (content !== originalContent) {
        fs.writeFileSync(file, content, 'utf8');
        console.log(`✅ Fixed: ${file}`);
        totalFixed++;
      }
    }

    console.log(`\n🎉 Fixed ${totalFixed} files with remaining $2 references`);

    // Check for any remaining $2 references
    const remainingFiles = findJsxFiles('src');
    let remainingIssues = 0;

    for (const file of remainingFiles) {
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
      console.log('\n✅ All $2 references resolved!');
    }
  } catch (error) {
    console.error('❌ Error fixing remaining dollar references:', error.message);
  }
}

// Run the fix
fixRemainingDollarRefs();
