/**
 * Cache Clearing Script for Suggestly G4 Plus
 * Ensures fresh content loading after reset
 */

import fs from &#39;fs&#39;;
import path from &#39;path&#39;;
import { fileURLToPath } from &#39;url&#39;;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Clear Vite cache
const viteCachePath = path.join(__dirname, &#39;.vite&#39;);
if (fs.existsSync(viteCachePath)) {
  fs.rmSync(viteCachePath, { recursive: true, force: true });
  }

// Clear dist folder
const distPath = path.join(__dirname, &#39;dist&#39;);
if (fs.existsSync(distPath)) {
  fs.rmSync(distPath, { recursive: true, force: true });
  }

// Clear node_modules (optional - uncomment if needed)
// const nodeModulesPath = path.join(__dirname, &#39;node_modules&#39;);
// if (fs.existsSync(nodeModulesPath)) {
//   fs.rmSync(nodeModulesPath, { recursive: true, force: true });
//   // }

to clear browser cache&#39;);
