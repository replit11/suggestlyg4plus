const { Octokit } = require('@octokit/rest');
const octokit = new Octokit({
  auth: process.env.GITHUB_TOKEN, // Make sure to set your GitHub token in .env
});

async function createPR(baseBranch, enhancedCode, filePath) {
  const branchName = `enhance-code-${Date.now()}`;
  const baseSha = await octokit.rest.git.getRef({
    owner: 'your-github-username',
    repo: 'your-repo-name',
    ref: `heads/${baseBranch}`,
  });

  // Create a new branch
  await octokit.rest.git.createRef({
    owner: 'your-github-username',
    repo: 'your-repo-name',
    ref: `refs/heads/${branchName}`,
    sha: baseSha.data.object.sha,
  });

  // Commit enhanced code to the new branch
  await octokit.rest.repos.createOrUpdateFileContents({
    owner: 'your-github-username',
    repo: 'your-repo-name',
    path: filePath,
    message: 'Enhance code using AI',
    content: Buffer.from(enhancedCode).toString('base64'),
    branch: branchName,
  });

  // Create the Pull Request
  const pr = await octokit.rest.pulls.create({
    owner: 'your-github-username',
    repo: 'your-repo-name',
    title: 'AI-enhanced code',
    head: branchName,
    base: baseBranch,
  });

  return pr.data;
}

module.exports = { createPR };
