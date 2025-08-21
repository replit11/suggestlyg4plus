#!/usr/bin/env node

const fs = require('fs');

// Read the file
const filePath = 'src/utils/buttonActions.js';
let content = fs.readFileSync(filePath, 'utf8');

// Fix the syntax errors
content = content
  // Remove stray semicolons after function declarations
  .replace(/\{;/g, '{')
  .replace(/\};/g, '}')

  // Fix malformed function calls with extra commas
  .replace(/trackButtonClick\('([^']+)',\s*,/g, "trackButtonClick('$1',")
  .replace(/,\s*,/g, ',')

  // Fix malformed object properties
  .replace(/,\s*}/g, '}')

  // Fix console.warn with extra comma
  .replace(
    /console\.warn\('Analytics tracking failed: ',\s*,/g,
    "console.warn('Analytics tracking failed: ', ",
  )

  // Fix malformed scrollIntoView
  .replace(/\{ behavior: 'smooth',\s*,/g, "{ behavior: 'smooth',")

  // Fix malformed CustomEvent
  .replace(/\{ detail: \{ modalId\s*,/g, '{ detail: { modalId')

  // Fix malformed return statements
  .replace(/return \{ success: true,\s*,/g, 'return { success: true,')
  .replace(/data: await response\.json\(\)\s*,/g, 'data: await response.json()')
  .replace(/return \{ success: false,\s*,/g, 'return { success: false,')

  // Fix malformed validation
  .replace(
    /return \{ isValid: Object\.keys\(errors\)\.length === 0,\s*,/g,
    'return { isValid: Object.keys(errors).length === 0,',
  )

  // Remove extra semicolons at end of lines
  .replace(/;\s*$/gm, '')

  // Fix malformed comments
  .replace(/\/\/ ([^;]+);/g, '// $1')

  // Fix malformed function parameters
  .replace(/\(([^)]+),\s*,/g, '($1,')
  .replace(/,\s*,([^)]+)\)/g, ',$1)');

// Write the fixed content back
fs.writeFileSync(filePath, content);

console.log('✅ Fixed syntax errors in buttonActions.js');
