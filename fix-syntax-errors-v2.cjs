const fs = require('fs');
const path = require('path');

// Function to fix malformed import statements and syntax errors
function fixSyntaxErrors(content) {
  let fixed = content;
  
  // Fix import statements with multiple semicolons and empty lines
  fixed = fixed.replace(/import\s*\{\s*;?\s*;?\s*;?\s*;?\s*([^}]+)\s*;?\s*;?\s*;?\s*;?\s*\}\s*from\s*['"]([^'"]+)['"];?/g, 
    (match, imports, source) => {
      // Clean up the imports by removing all semicolons and empty lines
      const cleanImports = imports
        .split(',')
        .map(imp => imp.trim().replace(/^;+\s*/, '').replace(/\s*;+$/, ''))
        .filter(imp => imp.length > 0 && imp !== ';' && imp !== ',')
        .join(', ');
      return `import { ${cleanImports} } from '${source}';`;
    }
  );
  
  // Fix patterns like: const [aiInsights, setAiInsights] = useState([]);
  fixed = fixed.replace(/const\s*\[\s*([^\]]+)\s*\]\s*=\s*useState\s*\(\s*([^)]+)\s*\);/g,
    (match, destructuring, initialValue) => {
      const cleanDestructuring = destructuring
        .split(',')
        .map(item => item.trim())
        .filter(item => item.length > 0)
        .join(', ');
      return `const [${cleanDestructuring}] = useState(${initialValue});`;
    }
  );
  
  // Fix patterns like: { id: 1, type: 'performance', title: '...' }
  fixed = fixed.replace(/\{\s*([^}]+)\s*\}/g,
    (match, content) => {
      const cleanContent = content
        .split(',')
        .map(item => item.trim())
        .filter(item => item.length > 0 && item !== ',' && item !== ';')
        .join(', ');
      return `{ ${cleanContent} }`;
    }
  );
  
  // Fix patterns like: const insights = [; {; id: 1, ; type: 'performance' ; }];
  fixed = fixed.replace(/\[\s*;?\s*\{/g, '[{');
  fixed = fixed.replace(/\}\s*;?\s*\]/g, '}]');
  
  // Fix patterns like: useEffect(() => { ;
  fixed = fixed.replace(/useEffect\s*\(\s*\(\)\s*=>\s*\{\s*;/g, 'useEffect(() => {');
  
  // Fix patterns like: const interval = setInterval(() => {;
  fixed = fixed.replace(/setInterval\s*\(\s*\(\)\s*=>\s*\{;/g, 'setInterval(() => {');
  
  // Fix patterns like: setRealTimeData({;
  fixed = fixed.replace(/setRealTimeData\s*\(\s*\{;/g, 'setRealTimeData({');
  
  // Fix patterns like: setPredictions({;
  fixed = fixed.replace(/setPredictions\s*\(\s*\{;/g, 'setPredictions({');
  
  // Fix patterns like: setAiInsights(insights);
  fixed = fixed.replace(/setAiInsights\s*\(\s*insights\s*\);/g, 'setAiInsights(insights);');
  
  // Fix patterns like: return () => clearInterval(interval);
  fixed = fixed.replace(/return\s*\(\s*\)\s*=>\s*clearInterval\s*\(\s*interval\s*\);/g, 'return () => clearInterval(interval);');
  
  // Fix patterns like: generateInsights();
  fixed = fixed.replace(/generateInsights\s*\(\s*\);/g, 'generateInsights();');
  
  // Fix patterns like: const interval = setInterval(generateInsights, 30000);
  fixed = fixed.replace(/const\s+interval\s*=\s*setInterval\s*\(\s*generateInsights,\s*30000\s*\);/g, 'const interval = setInterval(generateInsights, 30000);');
  
  // Fix patterns like: return () => clearInterval(interval);
  fixed = fixed.replace(/return\s*\(\s*\)\s*=>\s*clearInterval\s*\(\s*interval\s*\);/g, 'return () => clearInterval(interval);');
  
  // Fix patterns like: }, []);
  fixed = fixed.replace(/,\s*\[\s*\]\s*\);/g, ', []);');
  
  // Fix patterns like: const AIAnalyticsDashboard = () => { ;
  fixed = fixed.replace(/const\s+(\w+)\s*=\s*\(\)\s*=>\s*\{\s*;/g, 'const $1 = () => {');
  
  // Fix patterns like: const generateInsights = () => {;
  fixed = fixed.replace(/const\s+(\w+)\s*=\s*\(\)\s*=>\s*\{;/g, 'const $1 = () => {');
  
  // Fix patterns like: const insights = [;
  fixed = fixed.replace(/const\s+(\w+)\s*=\s*\[;/g, 'const $1 = [');
  
  // Fix patterns like: setRealTimeData({;
  fixed = fixed.replace(/setRealTimeData\s*\(\s*\{;/g, 'setRealTimeData({');
  
  // Fix patterns like: activeUsers: Math.floor(Math.random() * 1000) + 500, requestsPerSecond: (Math.random() * 50 + 20).toFixed(2), responseTime: (Math.random() * 200 + 50).toFixed(0), errorRate: (Math.random() * 2).toFixed(2), cpuUsage: (Math.random() * 30 + 40).toFixed(1), memoryUsage: (Math.random() * 20 + 60).toFixed(1), networkTraffic: (Math.random() * 100 + 200).toFixed(0) });
  fixed = fixed.replace(/activeUsers:\s*Math\.floor\s*\(\s*Math\.random\s*\(\s*\)\s*\*\s*1000\s*\)\s*\+\s*500,\s*requestsPerSecond:\s*\(\s*Math\.random\s*\(\s*\)\s*\*\s*50\s*\+\s*20\s*\)\.toFixed\s*\(\s*2\s*\),\s*responseTime:\s*\(\s*Math\.random\s*\(\s*\)\s*\*\s*200\s*\+\s*50\s*\)\.toFixed\s*\(\s*0\s*\),\s*errorRate:\s*\(\s*Math\.random\s*\(\s*\)\s*\*\s*2\s*\)\.toFixed\s*\(\s*2\s*\),\s*cpuUsage:\s*\(\s*Math\.random\s*\(\s*\)\s*\*\s*30\s*\+\s*40\s*\)\.toFixed\s*\(\s*1\s*\),\s*memoryUsage:\s*\(\s*Math\.random\s*\(\s*\)\s*\*\s*20\s*\+\s*60\s*\)\.toFixed\s*\(\s*1\s*\),\s*networkTraffic:\s*\(\s*Math\.random\s*\(\s*\)\s*\*\s*100\s*\+\s*200\s*\)\.toFixed\s*\(\s*0\s*\)\s*\);/g, 
    'activeUsers: Math.floor(Math.random() * 1000) + 500, requestsPerSecond: (Math.random() * 50 + 20).toFixed(2), responseTime: (Math.random() * 200 + 50).toFixed(0), errorRate: (Math.random() * 2).toFixed(2), cpuUsage: (Math.random() * 30 + 40).toFixed(1), memoryUsage: (Math.random() * 20 + 60).toFixed(1), networkTraffic: (Math.random() * 100 + 200).toFixed(0) });');
  
  return fixed;
}

// Function to process a file
function processFile(filePath) {
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    const fixed = fixSyntaxErrors(content);
    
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
console.log('🔧 Starting comprehensive syntax error fixes...');
const srcDir = path.join(__dirname, 'src');
const fixedCount = processDirectory(srcDir);
console.log(`\n🎉 Fixed ${fixedCount} files with syntax errors!`);



