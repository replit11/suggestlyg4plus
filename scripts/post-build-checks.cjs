const fs = require('fs');
const path = require('path');

function checkBuildOutput() {
  const distPath = path.join(process.cwd(), 'dist');

  if (!fs.existsSync(distPath)) {
    console.error('❌ Build output not found');
    process.exit(1);
  }

  const files = fs.readdirSync(distPath);
  const hasIndex = files.some((f) => f.includes('index'));
  const hasAssets = files.some((f) => f.includes('assets'));

  if (!hasIndex) {
    console.error('❌ No index file in build output');
    process.exit(1);
  }

  if (!hasAssets) {
    console.warn('⚠️  No assets directory found');
  }

  console.log('✅ Build output verification passed');
}

function checkBundleSize() {
  const distPath = path.join(process.cwd(), 'dist');
  const files = fs.readdirSync(distPath);

  let totalSize = 0;
  files.forEach((file) => {
    const filePath = path.join(distPath, file);
    const stats = fs.statSync(filePath);
    totalSize += stats.size;
  });

  const sizeMB = (totalSize / 1024 / 1024).toFixed(2);
  console.log(`📦 Total bundle size: ${sizeMB}MB`);

  if (totalSize > 10 * 1024 * 1024) {
    // 10MB
    console.warn('⚠️  Bundle size is large (>10MB)');
  }
}

function main() {
  console.log('🔍 Running post-build checks...');

  try {
    checkBuildOutput();
    checkBundleSize();
    console.log('✅ All post-build checks passed');
  } catch (error) {
    console.error('❌ Post-build checks failed:', error.message);
    process.exit(1);
  }
}

main();
