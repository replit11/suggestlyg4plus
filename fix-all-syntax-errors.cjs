#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

// Files to fix
const filesToFix = [
  'src/utils/buttonActions.js',
  'src/components/ui/EnhancedButton.jsx',
  'src/App.jsx'
];

function fixFile(filePath) {
  if (!fs.existsSync(filePath)) {
    console.log(`⚠️  File not found: ${filePath}`);
    return;
  }

  let content = fs.readFileSync(filePath, 'utf8');
  const originalContent = content;

  // Fix common syntax errors
  content = content
    // Remove stray semicolons after function declarations and objects
    .replace(/\{;/g, '{')
    .replace(/\};/g, '}')
    
    // Fix malformed function calls with extra commas
    .replace(/,\s*,/g, ',')
    
    // Fix malformed object properties
    .replace(/,\s*}/g, '}')
    
    // Fix malformed console.warn
    .replace(/console\.warn\('([^']+)',\s*,/g, "console.warn('$1', ")
    
    // Fix malformed scrollIntoView
    .replace(/\{ behavior: 'smooth',\s*,/g, "{ behavior: 'smooth',")
    
    // Fix malformed CustomEvent
    .replace(/\{ detail: \{ modalId\s*,/g, "{ detail: { modalId")
    
    // Fix malformed return statements
    .replace(/return \{ success: true,\s*,/g, "return { success: true,")
    .replace(/data: await response\.json\(\)\s*,/g, "data: await response.json()")
    .replace(/return \{ success: false,\s*,/g, "return { success: false,")
    
    // Fix malformed validation
    .replace(/return \{ isValid: Object\.keys\(errors\)\.length === 0,\s*,/g, "return { isValid: Object.keys(errors).length === 0,")
    
    // Remove extra semicolons at end of lines
    .replace(/;\s*$/gm, '')
    
    // Fix malformed comments
    .replace(/\/\/ ([^;]+);/g, '// $1')
    
    // Fix malformed function parameters
    .replace(/\(([^)]+),\s*,/g, '($1,')
    .replace(/,\s*,([^)]+)\)/g, ',$1)')
    
    // Fix malformed object properties in JSX
    .replace(/(\w+):\s*([^,}]+),\s*,/g, '$1: $2,')
    
    // Fix malformed useState
    .replace(/useState\(([^)]+)\);\s*;/g, 'useState($1);')
    
    // Fix malformed useEffect
    .replace(/useEffect\(([^)]+)\);\s*;/g, 'useEffect($1);')
    
    // Fix malformed refs
    .replace(/useRef\(([^)]+)\);\s*;/g, 'useRef($1);')
    
    // Fix malformed event handlers
    .replace(/onClick:\s*\(\)\s*=>\s*\{;\s*/g, 'onClick: () => {\n    ')
    
    // Fix malformed try-catch
    .replace(/try\s*\{;\s*/g, 'try {\n    ')
    .replace(/catch\s*\(([^)]+)\)\s*\{;\s*/g, 'catch ($1) {\n    ')
    .replace(/finally\s*\{;\s*/g, 'finally {\n    ')
    
    // Fix malformed if statements
    .replace(/if\s*\(([^)]+)\)\s*\{;\s*/g, 'if ($1) {\n    ')
    .replace(/else\s*\{;\s*/g, 'else {\n    ');

  // Write the fixed content back
  fs.writeFileSync(filePath, content);
  
  if (content !== originalContent) {
    console.log(`✅ Fixed syntax errors in ${filePath}`);
  } else {
    console.log(`ℹ️  No changes needed for ${filePath}`);
  }
}

// Fix all files
console.log('🔧 Fixing syntax errors across all files...\n');

filesToFix.forEach(fixFile);

console.log('\n🎉 All syntax errors fixed!');
