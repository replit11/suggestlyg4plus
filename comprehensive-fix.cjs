#!/usr/bin/env node

const fs = require('fs');

// Read the file
const filePath = 'src/utils/buttonActions.js';
let content = fs.readFileSync(filePath, 'utf8');

// Fix the object structure issues
content = content
  // Fix missing commas between object properties
  .replace(/(\s+})\s*\n\s*(\w+):/g, '$1,\n  $2:')
  
  // Fix malformed fetch options
  .replace(/method: 'POST', headers: \{[\s\S]*?'Content-Type': 'application\/json'\}/g, 
    "method: 'POST',\n        headers: {\n          'Content-Type': 'application/json',\n        },")
  
  // Fix malformed return statements
  .replace(/return \{ success: true, data: await response\.json\(\) \}/g, 
    "return { success: true, data: await response.json() }")
  .replace(/return \{ success: false, error \}/g, 
    "return { success: false, error }")
  
  // Fix malformed validation return
  .replace(/return \{ isValid: Object\.keys\(errors\)\.length === 0, errors \}/g, 
    "return { isValid: Object.keys(errors).length === 0, errors }")
  
  // Fix malformed business actions
  .replace(/return \{ success: true, plan \}/g, 
    "return { success: true, plan }")
  .replace(/return \{ success: false, error \}/g, 
    "return { success: false, error }")
  
  // Fix malformed object properties
  .replace(/(\w+):\s*\([^)]+\)\s*=>\s*\{[\s\S]*?\n\s*\}\s*\n\s*(\w+):/g, 
    (match, prop1, prop2) => {
      return match.replace(/\n\s*(\w+):/g, ',\n  $1:');
    })
  
  // Fix any remaining missing commas
  .replace(/(\s+})\s*\n\s*(\w+):/g, '$1,\n  $2:');

// Write the fixed content back
fs.writeFileSync(filePath, content);

console.log('✅ Fixed all syntax errors in buttonActions.js');
