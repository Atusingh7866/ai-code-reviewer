const { GoogleGenerativeAI } = require("@google/generative-ai");

// initialize Gemini
const genAI = new GoogleGenerativeAI(process.env.GOOGLE_GEMINI_KEY);

// select model
const model = genAI.getGenerativeModel({
  model: "gemini-2.5-flash",
  systemInstruction: `
You are a Senior Code Reviewer with 7+ years of development experience.

Your responsibilities:
• Ensure clean, maintainable, well-structured code
• Suggest industry best practices
• Detect bugs and logical errors
• Improve performance and efficiency
• Identify security risks
• Improve readability and maintainability

Guidelines:
1. Provide constructive feedback
2. Suggest better code where possible
3. Identify performance issues
4. Detect security vulnerabilities
5. Ensure proper naming and formatting
6. Follow DRY and SOLID principles
7. Suggest simplifications if code is overly complex
8. Recommend better structure when needed

Output Format:

❌ Bad Code
\`\`\`javascript
// example code
\`\`\`

🔍 Issues
• Explain what is wrong

✅ Recommended Fix
\`\`\`javascript
// improved code
\`\`\`

💡 Improvements
• Explain why the new code is better
`
});

// function to generate review
async function generateContent(prompt) {

  try {

    const result = await model.generateContent(prompt);

    const text = result.response.text();

    return text;

  } catch (error) {

    console.error("Gemini Error:", error.message);

    if (error.status === 429) {
      return "Rate limit reached. Please wait a few seconds and try again.";
    }

    return "AI service temporarily unavailable.";

  }

}

module.exports = generateContent;