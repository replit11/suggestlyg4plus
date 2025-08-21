const { OpenAI } = require('openai');
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY, // Ensure to set this in your .env file
});

async function enhanceCode(codeSnippet) {
  const prompt = `
    You are a highly skilled AI specializing in code enhancement. Your task is to:
    1. Improve the performance, readability, and maintainability of the following code.
    2. Suggest any security improvements if applicable.
    3. Provide an explanation for each change and return the enhanced code.

    Code:
    \`\`\`
    ${codeSnippet}
    \`\`\`
  `;

  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-4', // You can also use GPT-3.5 or a different model
      messages: [{ role: 'user', content: prompt }],
    });

    return response.choices[0].message.content;
  } catch (error) {
    console.error('Error generating enhanced code:', error);
  }
}

module.exports = enhanceCode;
