#!/usr/bin/env node

import fs from &#39;fs&#39;;
import path from &#39;path&#39;;
import { execSync } from &#39;child_process&#39;;
import { fileURLToPath } from &#39;url&#39;;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Create dist directory
const distDir = path.join(__dirname, &#39;dist&#39;);
if (!fs.existsSync(distDir)) {
  fs.mkdirSync(distDir, { recursive: true });
  }

// Copy main HTML files
const htmlFiles = [
  &#39;index.html&#39;,
  &#39;ultra-cutting-edge.html&#39;,
  &#39;homepage-view.html&#39;,
  &#39;homepage-preview.html&#39;,
];

htmlFiles.forEach((file) => {
  if (fs.existsSync(file)) {
    fs.copyFileSync(file, path.join(distDir, file));
    }
});

// Copy static assets
const staticDirs = [&#39;public&#39;, &#39;src/assets&#39;];
staticDirs.forEach((dir) => {
  if (fs.existsSync(dir)) {
    // Use cross-platform copy
    const copyDir = (src, dest) => {
      if (!fs.existsSync(dest)) {
        fs.mkdirSync(dest, { recursive: true });
      }
      const items = fs.readdirSync(src);
      items.forEach((item) => {
        const srcPath = path.join(src, item);
        const destPath = path.join(dest, item);
        if (fs.statSync(srcPath).isDirectory()) {
          copyDir(srcPath, destPath);
        } else {
          fs.copyFileSync(srcPath, destPath);
        }
      });
    };
    copyDir(dir, path.join(distDir, dir));
    }
});

// Copy CSS files
const cssFiles = [&#39;styles.css&#39;];
cssFiles.forEach((file) => {
  if (fs.existsSync(file)) {
    fs.copyFileSync(file, path.join(distDir, file));
    }
});

// Copy JS files
const jsFiles = [&#39;app.js&#39;, &#39;server.js&#39;];
jsFiles.forEach((file) => {
  if (fs.existsSync(file)) {
    fs.copyFileSync(file, path.join(distDir, file));
    }
});

// Copy configuration files
const configFiles = [
  &#39;package.json&#39;,
  &#39;vercel.json&#39;,
  &#39;netlify.toml&#39;,
  &#39;firebase.json&#39;,
  &#39;railway.json&#39;,
  &#39;manifest.json&#39;,
  &#39;sw.js&#39;,
];

configFiles.forEach((file) => {
  if (fs.existsSync(file)) {
    fs.copyFileSync(file, path.join(distDir, file));
    }
});

// Create _redirects for Netlify
const redirectsContent = `/*    /index.html   200`;
fs.writeFileSync(path.join(distDir, &#39;_redirects&#39;), redirectsContent);
// Create _headers for Netlify
const headersContent = `/*
  X-Frame-Options: DENY
  X-XSS-Protection: 1; mode=block
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()
  Content-Security-Policy: default-src &#39;self&#39;; script-src &#39;self&#39; &#39;unsafe-inline&#39; &#39;unsafe-eval&#39; https://cdnjs.cloudflare.com https://cdn.jsdelivr.net; style-src &#39;self&#39; &#39;unsafe-inline&#39; https://fonts.googleapis.com; font-src &#39;self&#39; https://fonts.gstatic.com; img-src &#39;self&#39; data: https:; connect-src &#39;self&#39; https: wss:; frame-src &#39;self&#39;; object-src &#39;none&#39;; base-uri &#39;self&#39;; form-action &#39;self&#39;;`;
fs.writeFileSync(path.join(distDir, &#39;_headers&#39;), headersContent);
// Create robots.txt
const robotsContent = `User-agent: *
Allow: /

Sitemap: https://suggestlyelite.com/sitemap.xml`;
fs.writeFileSync(path.join(distDir, &#39;robots.txt&#39;), robotsContent);
// Create sitemap.xml
const sitemapContent = `<?xml version=&quot;1.0&quot; encoding=&quot;UTF-8&quot;?>
<urlset xmlns=&quot;http://www.sitemaps.org/schemas/sitemap/0.9&quot;>
  <url>
    <loc>https://suggestlyelite.com/</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://suggestlyelite.com/ultra-cutting-edge.html</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://suggestlyelite.com/homepage-view.html</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
</urlset>`;
fs.writeFileSync(path.join(distDir, &#39;sitemap.xml&#39;), sitemapContent);
// Create runtime-config.json for production
const runtimeConfig = {
  wsUrl: process.env.VITE_LIVE_FEED_URL || &#39;wss://live.suggestlyelite.com/ws&#39;,
  apiOrigin: process.env.VITE_API_ORIGIN || &#39;https://api.suggestlyelite.com&#39;,
  heroVideo: process.env.HERO_VIDEO || &#39;https://assets.suggestlyelite.com/hero.mp4&#39;,
  heroPoster: process.env.HERO_POSTER || &#39;https://assets.suggestlyelite.com/hero-poster.jpg&#39;,
};
fs.writeFileSync(path.join(distDir, &#39;runtime-config.json&#39;), JSON.stringify(runtimeConfig, null, 2));
