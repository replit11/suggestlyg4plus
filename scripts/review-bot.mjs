import { Octokit } from '@octokit/rest';
import OpenAI from 'openai';

const octokit = new Octokit({
  auth: process.env.GITHUB_TOKEN,
});

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const { GITHUB_REPOSITORY, GITHUB_EVENT_PATH } = process.env;
const [owner, repo] = GITHUB_REPOSITORY.split('/');
const event = JSON.parse(require('fs').readFileSync(GITHUB_EVENT_PATH, 'utf8'));
const prNumber = event.pull_request.number;

async function getPRFiles() {
  const { data } = await octokit.pulls.listFiles({
    owner,
    repo,
    pull_number: prNumber,
  });
  return data;
}

async function getPRDiff() {
  const { data } = await octokit.pulls.get({
    owner,
    repo,
    pull_number: prNumber,
    mediaType: {
      format: 'diff',
    },
  });
  return data;
}

async function postReview(comment) {
  await octokit.pulls.createReview({
    owner,
    repo,
    pull_number: prNumber,
    body: comment,
    event: 'COMMENT',
  });
}

async function main() {
  try {
    const files = await getPRFiles();
    const diff = await getPRDiff();

    const prompt = `Review this PR diff and provide 2-3 concise, actionable suggestions. Focus on:
    - Code quality and best practices
    - Potential bugs or issues
    - Performance improvements
    - Security considerations
    
    Keep suggestions brief and avoid conflicts with existing code. Format as markdown.
    
    Diff:
    ${diff}`;

    const completion = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 500,
    });

    const suggestions = completion.choices[0].message.content;

    if (suggestions && suggestions.trim()) {
      await postReview(
        `🤖 **AI Review Suggestions**\n\n${suggestions}\n\n*This is an automated review. Please consider these suggestions.*`,
      );
    }
  } catch (error) {
    console.error('AI Review failed:', error.message);
  }
}

main();
