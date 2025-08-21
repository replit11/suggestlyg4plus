const fs = require('fs');
const path = require('path');

const homepagePath = path.join(__dirname, 'src', 'pages', 'Home.jsx'); // Adjust if using a different path
const indexHtmlPath = path.join(__dirname, 'public', 'index.html');

// 1. Check for missing <title> and meta tags
function patchIndexHtml() {
  let html = fs.readFileSync(indexHtmlPath, 'utf8');

  if (!html.includes('<title>')) {
    html = html.replace('<head>', `<head>\n  <title>SuggestLG4+</title>`);
    console.log('✅ Added <title> tag.');
  }

  if (!html.includes('viewport')) {
    html = html.replace(
      '<head>',
      `<head>\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">`,
    );
    console.log('✅ Added responsive <meta viewport>.');
  }

  fs.writeFileSync(indexHtmlPath, html);
}

// 2. Inject fallback content in case preview breaks
function patchHomePage() {
  if (!fs.existsSync(homepagePath)) {
    console.error('❌ Home.jsx not found.');
    return;
  }

  let code = fs.readFileSync(homepagePath, 'utf8');

  if (!code.includes('error boundary')) {
    const fallbackCode = `
import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error("Homepage Error:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return <h1>Something went wrong on the homepage.</h1>;
    }
    return this.props.children;
  }
}
`;

    code =
      fallbackCode +
      '\n\n' +
      code.replace(/export default function Home\(\)/, `function WrappedHome()`);

    code += `\n\nexport default function HomeWrapper() {\n  return (\n    <ErrorBoundary>\n      <WrappedHome />\n    </ErrorBoundary>\n  );\n}`;

    fs.writeFileSync(homepagePath, code);
    console.log('✅ Wrapped Home in ErrorBoundary.');
  }
}

// 3. Optimize images or assets
function optimizeAssets() {
  // Stub: Could use an image optimization tool or CDN rewrite.
  console.log('ℹ️  You can use tools like sharp or ImageKit for automatic asset optimization.');
}

// 4. Final suggestions
function finalSuggestions() {
  console.log(`
🎯 Final Suggestions for Completion:
- ✅ Make sure all routes work offline (use service worker or PWA setup).
- ✅ Ensure responsive layout: test on mobile/tablet using dev tools.
- ✅ Audit with Lighthouse (SEO, performance, accessibility).
- ✅ Add loading skeletons or spinners for slow components.
- ✅ Set favicon and social preview (meta og:image, og:title, etc).
- ✅ Final review: clean console.logs, unused deps, or TODOs.
  `);
}

// Run all tasks
patchIndexHtml();
patchHomePage();
optimizeAssets();
finalSuggestions();
