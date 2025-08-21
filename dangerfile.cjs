const { danger, warn, fail, message } = require('danger');
const fetch = require('node-fetch');

const changed = [...danger.git.created_files, ...danger.git.modified_files];

if (changed.some((f) => /(^|\/)dist\//.test(f))) {
  fail('Do not commit compiled output (dist).');
}

const additions = danger.github.pr.additions ?? 0;
if (additions > 1000) warn(`Large PR (${additions} additions). Consider splitting.`);

if (changed.some((f) => f.startsWith('src/'))) {
  const hasTests = changed.some((f) => /(__tests__|\.test\.[tj]sx?$)/.test(f));
  if (!hasTests) warn('Files in src/ changed without tests.');
}

// Homepage availability check (Vercel deployment URL)
(async () => {
  const url = process.env.VERCEL_PREVIEW_URL;
  if (url) {
    try {
      const res = await fetch(url);
      if (!res.ok) {
        fail(`Homepage check failed: ${url} returned ${res.status}`);
      }
    } catch (err) {
      warn(`Homepage health check could not be verified: ${err.message}`);
    }
  }
})();

message('Auto checks by Danger complete ✅');
