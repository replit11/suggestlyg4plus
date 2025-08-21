const fs = require('fs');

// Read the file
let content = fs.readFileSync('./src/components/BusinessAnalyticsDashboard.jsx', 'utf8');

// Fix empty icon references
content = content.replace(/icon={}/g, 'icon={Target}');
content = content.replace(/icon={}/g, 'icon={Clock}');
content = content.replace(/icon={}/g, 'icon={AlertTriangle}');

// Write back
fs.writeFileSync('./src/components/BusinessAnalyticsDashboard.jsx', content, 'utf8');
console.log('✅ Fixed BusinessAnalyticsDashboard.jsx');
