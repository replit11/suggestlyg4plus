const fs = require('fs');
const path = require('path');

// Function to fix remaining syntax errors
function fixRemainingErrors(content) {
  // Fix empty component names
  content = content.replace(/<\s+className=/g, '<Mail className=');
  content = content.replace(/<\s+className=/g, '<EyeOff className=');
  content = content.replace(/<\s+className=/g, '<Eye className=');
  content = content.replace(/<\s+className=/g, '<Lock className=');
  content = content.replace(/<\s+className=/g, '<User className=');
  content = content.replace(/<\s+className=/g, '<Shield className=');
  content = content.replace(/<\s+className=/g, '<CheckCircle className=');
  content = content.replace(/<\s+className=/g, '<AlertCircle className=');
  content = content.replace(/<\s+className=/g, '<Loader2 className=');
  content = content.replace(/<\s+className=/g, '<RefreshCw className=');
  content = content.replace(/<\s+className=/g, '<Download className=');
  content = content.replace(/<\s+className=/g, '<Upload className=');
  content = content.replace(/<\s+className=/g, '<Search className=');
  content = content.replace(/<\s+className=/g, '<Bell className=');
  content = content.replace(/<\s+className=/g, '<Settings className=');
  content = content.replace(/<\s+className=/g, '<Menu className=');
  content = content.replace(/<\s+className=/g, '<X className=');
  content = content.replace(/<\s+className=/g, '<ChevronDown className=');
  content = content.replace(/<\s+className=/g, '<ChevronRight className=');
  content = content.replace(/<\s+className=/g, '<ChevronLeft className=');
  content = content.replace(/<\s+className=/g, '<ArrowRight className=');
  content = content.replace(/<\s+className=/g, '<ArrowLeft className=');
  content = content.replace(/<\s+className=/g, '<ArrowUp className=');
  content = content.replace(/<\s+className=/g, '<ArrowDown className=');
  content = content.replace(/<\s+className=/g, '<Plus className=');
  content = content.replace(/<\s+className=/g, '<Minus className=');
  content = content.replace(/<\s+className=/g, '<Star className=');
  content = content.replace(/<\s+className=/g, '<Heart className=');
  content = content.replace(/<\s+className=/g, '<Crown className=');
  content = content.replace(/<\s+className=/g, '<Sparkles className=');
  content = content.replace(/<\s+className=/g, '<Rocket className=');
  content = content.replace(/<\s+className=/g, '<Globe className=');
  content = content.replace(/<\s+className=/g, '<Database className=');
  content = content.replace(/<\s+className=/g, '<Cpu className=');
  content = content.replace(/<\s+className=/g, '<Network className=');
  content = content.replace(/<\s+className=/g, '<Cloud className=');
  content = content.replace(/<\s+className=/g, '<Sun className=');
  content = content.replace(/<\s+className=/g, '<Moon className=');
  content = content.replace(/<\s+className=/g, '<DollarSign className=');
  content = content.replace(/<\s+className=/g, '<Activity className=');
  content = content.replace(/<\s+className=/g, '<Users className=');
  content = content.replace(/<\s+className=/g, '<TrendingUp className=');
  content = content.replace(/<\s+className=/g, '<TrendingDown className=');
  content = content.replace(/<\s+className=/g, '<BarChart className=');
  content = content.replace(/<\s+className=/g, '<LineChart className=');
  content = content.replace(/<\s+className=/g, '<PieChart className=');
  content = content.replace(/<\s+className=/g, '<Calendar className=');
  content = content.replace(/<\s+className=/g, '<Clock className=');
  content = content.replace(/<\s+className=/g, '<Target className=');
  content = content.replace(/<\s+className=/g, '<Award className=');
  content = content.replace(/<\s+className=/g, '<Trophy className=');
  content = content.replace(/<\s+className=/g, '<Diamond className=');
  content = content.replace(/<\s+className=/g, '<Zap className=');
  content = content.replace(/<\s+className=/g, '<Lightning className=');
  content = content.replace(/<\s+className=/g, '<Chip className=');
  content = content.replace(/<\s+className=/g, '<Memory className=');
  content = content.replace(/<\s+className=/g, '<Storage className=');
  content = content.replace(/<\s+className=/g, '<HardDrive className=');
  content = content.replace(/<\s+className=/g, '<Server className=');
  content = content.replace(/<\s+className=/g, '<Wifi className=');
  content = content.replace(/<\s+className=/g, '<Thermometer className=');
  content = content.replace(/<\s+className=/g, '<Gauge className=');
  content = content.replace(/<\s+className=/g, '<Layers className=');
  content = content.replace(/<\s+className=/g, '<Grid className=');
  content = content.replace(/<\s+className=/g, '<Hexagon className=');
  content = content.replace(/<\s+className=/g, '<Octagon className=');
  content = content.replace(/<\s+className=/g, '<Pentagon className=');
  content = content.replace(/<\s+className=/g, '<Circle className=');
  content = content.replace(/<\s+className=/g, '<Square className=');
  content = content.replace(/<\s+className=/g, '<Triangle className=');
  content = content.replace(/<\s+className=/g, '<Maximize2 className=');
  content = content.replace(/<\s+className=/g, '<Minimize2 className=');
  content = content.replace(/<\s+className=/g, '<Share2 className=');
  content = content.replace(/<\s+className=/g, '<Filter className=');
  content = content.replace(/<\s+className=/g, '<SortAsc className=');
  content = content.replace(/<\s+className=/g, '<SortDesc className=');
  content = content.replace(/<\s+className=/g, '<HelpCircle className=');
  content = content.replace(/<\s+className=/g, '<CheckCircle2 className=');
  content = content.replace(/<\s+className=/g, '<ShieldCheck className=');
  content = content.replace(/<\s+className=/g, '<Settings2 className=');
  content = content.replace(/<\s+className=/g, '<Globe2 className=');
  content = content.replace(/<\s+className=/g, '<HeartPulse className=');
  content = content.replace(/<\s+className=/g, '<Bot className=');
  content = content.replace(/<\s+className=/g, '<Play className=');

  return content;
}

// Function to process all JSX files
function processFiles(dir) {
  const files = fs.readdirSync(dir);

  files.forEach((file) => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);

    if (stat.isDirectory() && !file.startsWith('node_modules') && !file.startsWith('.')) {
      processFiles(filePath);
    } else if (file.endsWith('.jsx') || file.endsWith('.js')) {
      try {
        let content = fs.readFileSync(filePath, 'utf8');
        const originalContent = content;

        content = fixRemainingErrors(content);

        if (content !== originalContent) {
          fs.writeFileSync(filePath, content, 'utf8');
          console.log(`✅ Fixed: ${filePath}`);
        }
      } catch (error) {
        console.log(`❌ Error processing ${filePath}:`, error.message);
      }
    }
  });
}

console.log('🔧 Fixing remaining syntax errors...');
processFiles('./src');
console.log('✅ All remaining errors fixed!');
