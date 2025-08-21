const fs = require(&#39;fs&#39;);
const path = require(&#39;path&#39;);

// Common unused imports to remove
const unusedImports = [
  &#39;Trash2&#39;,
  &#39;ArrowLeft&#39;,
  &#39;Save&#39;,
  &#39;X&#39;,
  &#39;Settings&#39;,
  &#39;Filter&#39;,
  &#39;Zap&#39;,
  &#39;Video&#39;,
  &#39;AlertTriangle&#39;,
  &#39;Clock&#39;,
  &#39;Calendar&#39;,
  &#39;Target&#39;,
  &#39;Award&#39;,
  &#39;Trophy&#39;,
  &#39;Diamond&#39;,
  &#39;Infinity&#39;,
  &#39;Lightning&#39;,
  &#39;Chip&#39;,
  &#39;Microchip&#39;,
  &#39;Memory&#39;,
  &#39;Storage&#39;,
  &#39;BarChart3&#39;,
  &#39;PieChart&#39;,
  &#39;EyeIcon&#39;,
  &#39;SettingsIcon&#39;,
  &#39;Tool&#39;,
  &#39;GraduationCap&#39;,
  &#39;Home&#39;,
  &#39;Factory&#39;,
  &#39;Car&#39;,
  &#39;Camera&#39;,
  &#39;Headphones&#39;,
  &#39;Mic&#39;,
  &#39;Image&#39;,
  &#39;Film&#39;,
  &#39;Gamepad2&#39;,
  &#39;Bluetooth&#39;,
  &#39;WifiOff&#39;,
  &#39;HardDrive&#39;,
  &#39;Cable&#39;,
  &#39;Usb&#39;,
  &#39;Scissors&#39;,
  &#39;RotateCw&#39;,
  &#39;Volume2&#39;,
  &#39;VolumeX&#39;,
  &#39;EyeOff&#39;,
  &#39;Sliders&#39;,
  &#39;Type&#39;,
  &#39;BrainCircuit&#39;,
  &#39;MachineLearning&#39;,
  &#39;DeepLearning&#39;,
  &#39;Share2&#39;,
  &#39;Maximize&#39;,
  &#39;Minimize&#39;,
  &#39;Square&#39;,
  &#39;Circle&#39;,
  &#39;Triangle&#39;,
  &#39;StarIcon&#39;,
  &#39;Lock&#39;,
  &#39;Key&#39;,
  &#39;StopCircle&#39;,
  &#39;RotateCcw&#39;,
  &#39;Cog&#39;,
  &#39;Wrench&#39;,
  &#39;MessageSquare&#39;,
  &#39;Mail&#39;,
  &#39;Phone&#39;,
  &#39;Timer&#39;,
  &#39;CalendarDays&#39;,
  &#39;CodeIcon&#39;,
];

function removeUnusedImports($2) {
  try {
    let content = fs.readFileSync(filePath, &#39;utf8&#39;);
    let modified = false;

    // Remove unused imports
    unusedImports.forEach((importName) => {
      const importRegex = new RegExp(`\\b${importName}\\b`, &#39;g&#39;);
      if (content.includes(importName)) {
        content = content.replace(importRegex, &#39;&#39;);
        modified = true;
      }
    });

    // Clean up empty import lines
    content = content.replace(/import\s*{\s*}\s*from\s*[&#39;&quot;][^&#39;&quot;]*[&#39;&quot;];?\s*\n?/g, &#39;&#39;);
    content = content.replace(/import\s*{\s*,\s*}\s*from\s*[&#39;&quot;][^&#39;&quot;]*[&#39;&quot;];?\s*\n?/g, &#39;&#39;);

    if (modified) {
      fs.writeFileSync(filePath, content);
      }
  } catch (error) {
    }
}

// Process all JSX files
const srcDir = path.join(__dirname, &#39;src&#39;);
const componentsDir = path.join(srcDir, &#39;components&#39;);

if (fs.existsSync(componentsDir)) {
  const files = fs.readdirSync(componentsDir);
  files.forEach((file) => {
    if (file.endsWith(&#39;.jsx&#39;)) {
      removeUnusedImports(path.join(componentsDir, file));
    }
  });
}

