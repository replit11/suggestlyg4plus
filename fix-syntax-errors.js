const fs = require('fs');
const path = require('path');

// Function to fix malformed import statements
function fixImportStatements(content) {
  // Fix import statements with extra semicolons and empty lines
  let fixed = content;

  // Fix patterns like: import {; ; ; TrendingUp,; ; ; } from 'lucide-react';
  fixed = fixed.replace(
    /import\s*\{\s*;\s*;\s*;\s*([^}]+)\s*;\s*;\s*;\s*\}\s*from\s*['"]([^'"]+)['"];?/g,
    (match, imports, source) => {
      // Clean up the imports by removing extra semicolons and empty lines
      const cleanImports = imports
        .split(',')
        .map((imp) =>
          imp
            .trim()
            .replace(/^;+\s*/, '')
            .replace(/\s*;+$/, ''),
        )
        .filter((imp) => imp.length > 0)
        .join(', ');
      return `import { ${cleanImports} } from '${source}';`;
    },
  );

  // Fix patterns like: import React, { useState,  useEffect,  useCallback } from 'react';
  fixed = fixed.replace(
    /import\s+([^,]+),\s*\{\s*([^}]+)\s*\}\s*from\s*['"]([^'"]+)['"];?/g,
    (match, defaultImport, namedImports, source) => {
      const cleanNamedImports = namedImports
        .split(',')
        .map((imp) => imp.trim())
        .filter((imp) => imp.length > 0)
        .join(', ');
      return `import ${defaultImport}, { ${cleanNamedImports} } from '${source}';`;
    },
  );

  // Fix patterns like: const [aiInsights,  setAiInsights] = useState([]);
  fixed = fixed.replace(
    /const\s*\[\s*([^\]]+)\s*\]\s*=\s*useState\s*\(\s*([^)]+)\s*\);/g,
    (match, destructuring, initialValue) => {
      const cleanDestructuring = destructuring
        .split(',')
        .map((item) => item.trim())
        .filter((item) => item.length > 0)
        .join(', ');
      return `const [${cleanDestructuring}] = useState(${initialValue});`;
    },
  );

  // Fix patterns like: { id: 1, , type: 'performance', , title: '...' }
  fixed = fixed.replace(/\{\s*([^}]+)\s*\}/g, (match, content) => {
    const cleanContent = content
      .split(',')
      .map((item) => item.trim())
      .filter((item) => item.length > 0 && item !== ',')
      .join(', ');
    return `{ ${cleanContent} }`;
  });

  return fixed;
}

// Function to process a file
function processFile(filePath) {
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    const fixed = fixImportStatements(content);

    if (content !== fixed) {
      fs.writeFileSync(filePath, fixed, 'utf8');
      console.log(`✅ Fixed: ${filePath}`);
      return true;
    }
    return false;
  } catch (error) {
    console.error(`❌ Error processing ${filePath}:`, error.message);
    return false;
  }
}

// Function to recursively find and process JSX files
function processDirectory(dir) {
  const files = fs.readdirSync(dir);
  let fixedCount = 0;

  for (const file of files) {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);

    if (stat.isDirectory()) {
      fixedCount += processDirectory(filePath);
    } else if (file.endsWith('.jsx') || file.endsWith('.js')) {
      if (processFile(filePath)) {
        fixedCount++;
      }
    }
  }

  return fixedCount;
}

// Main execution
console.log('🔧 Starting systematic syntax error fixes...');
const srcDir = path.join(__dirname, 'src');
const fixedCount = processDirectory(srcDir);
console.log(`\n🎉 Fixed ${fixedCount} files with syntax errors!`);



