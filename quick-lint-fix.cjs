const fs = require('fs');
const path = require('path');

// Common unused imports to remove
const unusedImports = [
  'Trash2',
  'ArrowLeft',
  'Save',
  'X',
  'Settings',
  'Filter',
  'Zap',
  'Video',
  'AlertTriangle',
  'Clock',
  'Calendar',
  'Target',
  'Award',
  'Trophy',
  'Diamond',
  'Infinity',
  'Lightning',
  'Chip',
  'Microchip',
  'Memory',
  'Storage',
  'BarChart3',
  'PieChart',
  'EyeIcon',
  'SettingsIcon',
  'Tool',
  'GraduationCap',
  'Home',
  'Factory',
  'Car',
  'Camera',
  'Headphones',
  'Mic',
  'Image',
  'Film',
  'Gamepad2',
  'Bluetooth',
  'WifiOff',
  'HardDrive',
  'Cable',
  'Usb',
  'Scissors',
  'RotateCw',
  'Volume2',
  'VolumeX',
  'EyeOff',
  'Sliders',
  'Type',
  'BrainCircuit',
  'MachineLearning',
  'DeepLearning',
  'Share2',
  'Maximize',
  'Minimize',
  'Square',
  'Circle',
  'Triangle',
  'StarIcon',
  'Lock',
  'Key',
  'StopCircle',
  'RotateCcw',
  'Cog',
  'Wrench',
  'MessageSquare',
  'Mail',
  'Phone',
  'Timer',
  'CalendarDays',
  'CodeIcon',
];

function removeUnusedImports(filePath) {
  try {
    let content = fs.readFileSync(filePath, 'utf8');
    let modified = false;

    // Remove unused imports
    unusedImports.forEach((importName) => {
      const importRegex = new RegExp(`\\b${importName}\\b`, 'g');
      if (content.includes(importName)) {
        content = content.replace(importRegex, '');
        modified = true;
      }
    });

    // Clean up empty import lines
    content = content.replace(/import\s*{\s*}\s*from\s*['"][^'"]*['"];?\s*\n?/g, '');
    content = content.replace(/import\s*{\s*,\s*}\s*from\s*['"][^'"]*['"];?\s*\n?/g, '');

    if (modified) {
      fs.writeFileSync(filePath, content);
      console.log(`✅ Fixed: ${filePath}`);
    }
  } catch (error) {
    console.log(`❌ Error processing ${filePath}:`, error.message);
  }
}

// Process all JSX files
const srcDir = path.join(__dirname, 'src');
const componentsDir = path.join(srcDir, 'components');

if (fs.existsSync(componentsDir)) {
  const files = fs.readdirSync(componentsDir);
  files.forEach((file) => {
    if (file.endsWith('.jsx')) {
      removeUnusedImports(path.join(componentsDir, file));
    }
  });
}

console.log('🎯 Quick linting fixes applied!');
console.log('💡 Run "npm run lint" to see remaining issues');
