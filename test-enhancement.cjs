const enhanceCode = require('./ai-enhancer.cjs');

const codeSnippet = `
  function add(a, b) {
    return a + b;
  }
`;

enhanceCode(codeSnippet).then((enhancedCode) => {
  console.log('Enhanced Code:', enhancedCode);
});
