const fs = require('fs');
const path = require('path');

// Function to fix common parsing errors
function fixParsingErrors(filePath) {
  try {
    let content = fs.readFileSync(filePath, 'utf8');
    let modified = false;

    // Fix missing semicolons
    content = content.replace(/([^;])\n\s*}/g, '$1;\n}');
    content = content.replace(/([^;])\n\s*\)/g, '$1;\n)');

    // Fix duplicate imports
    const importRegex = /import\s*{([^}]+)}\s*from\s*['"][^'"]+['"];?/g;
    const imports = new Set();
    content = content.replace(importRegex, (match, importList) => {
      const items = importList.split(',').map(item => item.trim()).filter(Boolean);
      const uniqueItems = [...new Set(items)];
      return `import {${uniqueItems.join(', ')}} from 'lucide-react';`;
    });

    // Fix missing RefreshCw import
    if (content.includes('RefreshCw') && !content.includes("import.*RefreshCw")) {
      content = content.replace(
        /import\s*{([^}]+)}\s*from\s*['"]lucide-react['"];?/,
        (match, importList) => {
          if (!importList.includes('RefreshCw')) {
            return `import {${importList}, RefreshCw} from 'lucide-react';`;
          }
          return match;
        }
      );
    }

    // Fix unescaped entities
    content = content.replace(/'/g, "&apos;");

    // Fix empty arrow functions
    content = content.replace(/\(\)\s*=>\s*\{\s*\}/g, '() => {}');

    // Fix missing dependencies in useEffect
    content = content.replace(
      /useEffect\(\s*\(\)\s*=>\s*\{([^}]+)\},\s*\[\]\s*\)/g,
      (match, body) => {
        // Add common dependencies that might be missing
        return `useEffect(() => {${body}}, [])`;
      }
    );

    if (modified) {
      fs.writeFileSync(filePath, content, 'utf8');
      console.log(`✅ Fixed parsing errors in ${filePath}`);
    }
  } catch (error) {
    console.error(`❌ Error fixing ${filePath}:`, error.message);
  }
}

// Function to remove unused imports
function removeUnusedImports(filePath) {
  try {
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Remove unused lucide-react imports
    const unusedIcons = [
      'FolderOpen', 'FolderPlus', 'FolderMinus', 'Archive', 'Trash2', 'Trash',
      'Save', 'SaveAll', 'Edit', 'Edit2', 'Edit3', 'PenTool', 'Type', 'Bold',
      'Italic', 'Underline', 'Strikethrough', 'AlignLeft', 'AlignCenter',
      'AlignRight', 'AlignJustify', 'List', 'Indent', 'Outdent', 'Quote',
      'Terminal', 'Command', 'Power', 'PowerOff', 'Volume', 'Volume1',
      'MonitorOff', 'Smartphone', 'Tablet', 'Laptop', 'Tv', 'Image', 'ImageOff',
      'Film', 'Music', 'Music2', 'PlayCircle', 'PauseCircle', 'SkipBack',
      'SkipForward', 'Rewind', 'FastForward', 'Shuffle', 'Repeat', 'Radio',
      'RadioTower', 'Satellite', 'SatelliteDish', 'Antenna', 'WifiOff',
      'BluetoothOff', 'BluetoothSearching', 'BluetoothConnected', 'Usb',
      'Cable', 'Plug', 'PlugZap', 'Menu', 'Grid', 'Layout', 'Compass'
    ];

    // Remove unused imports from lucide-react
    const importRegex = /import\s*{([^}]+)}\s*from\s*['"]lucide-react['"];?/g;
    content = content.replace(importRegex, (match, importList) => {
      const items = importList.split(',').map(item => item.trim()).filter(Boolean);
      const usedItems = items.filter(item => {
        // Check if the item is actually used in the file
        const itemName = item.split(' as ')[0].trim();
        return !unusedIcons.includes(itemName) || content.includes(`<${itemName}`) || content.includes(`${itemName}.`) || content.includes(`icon: ${itemName}`);
      });
      return `import {${usedItems.join(', ')}} from 'lucide-react';`;
    });

    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`✅ Removed unused imports from ${filePath}`);
  } catch (error) {
    console.error(`❌ Error removing unused imports from ${filePath}:`, error.message);
  }
}

// Function to fix specific component issues
function fixComponentIssues(filePath) {
  try {
    let content = fs.readFileSync(filePath, 'utf8');
    let modified = false;

    // Fix SalesEnquiryBot missing RefreshCw import
    if (filePath.includes('SalesEnquiryBot.jsx')) {
      if (content.includes('RefreshCw') && !content.includes("import.*RefreshCw")) {
        content = content.replace(
          /import\s*{([^}]+)}\s*from\s*['"]lucide-react['"];?/,
          (match, importList) => {
            if (!importList.includes('RefreshCw')) {
              return `import {${importList}, RefreshCw} from 'lucide-react';`;
            }
            return match;
          }
        );
        modified = true;
      }
    }

    // Fix MobileCallIntegration unused variables
    if (filePath.includes('MobileCallIntegration.jsx')) {
      content = content.replace(
        /const \[showSitemap, setShowSitemap\] = useState\(false\);/g,
        '// const [showSitemap, setShowSitemap] = useState(false);'
      );
      content = content.replace(
        /const \[showNavigation, setShowNavigation\] = useState\(false\);/g,
        '// const [showNavigation, setShowNavigation] = useState(false);'
      );
      content = content.replace(
        /const \[isCharging, setIsCharging\] = useState\(false\);/g,
        '// const [isCharging, setIsCharging] = useState(false);'
      );
      content = content.replace(
        /const \[callerInfo, setCallerInfo\] = useState/g,
        'const [callerInfo] = useState'
      );
      modified = true;
    }

    if (modified) {
      fs.writeFileSync(filePath, content, 'utf8');
      console.log(`✅ Fixed component issues in ${filePath}`);
    }
  } catch (error) {
    console.error(`❌ Error fixing component issues in ${filePath}:`, error.message);
  }
}

// Main function to run all fixes
function runHealthCheck() {
  console.log('🔍 Starting comprehensive codebase health check...\n');

  const srcDir = path.join(__dirname, 'src');
  const componentsDir = path.join(srcDir, 'components');
  const servicesDir = path.join(srcDir, 'services');

  // Fix components
  if (fs.existsSync(componentsDir)) {
    const componentFiles = fs.readdirSync(componentsDir, { recursive: true })
      .filter(file => file.endsWith('.jsx') || file.endsWith('.tsx'))
      .map(file => path.join(componentsDir, file));

    console.log('📁 Fixing component files...');
    componentFiles.forEach(file => {
      fixParsingErrors(file);
      removeUnusedImports(file);
      fixComponentIssues(file);
    });
  }

  // Fix services
  if (fs.existsSync(servicesDir)) {
    const serviceFiles = fs.readdirSync(servicesDir)
      .filter(file => file.endsWith('.js'))
      .map(file => path.join(servicesDir, file));

    console.log('🔧 Fixing service files...');
    serviceFiles.forEach(file => {
      fixParsingErrors(file);
    });
  }

  console.log('\n✅ Codebase health check completed!');
  console.log('📝 Run "npm run lint" again to verify fixes.');
}

// Run the health check
runHealthCheck();
