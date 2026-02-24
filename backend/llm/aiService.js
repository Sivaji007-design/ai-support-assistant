const { GoogleGenerativeAI } = require("@google/generative-ai");
const docs = require("../docs.json");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// 🔥 STRONG MATCH FUNCTION
function findRelevantDoc(question) {

  const userWords = question
    .toLowerCase()
    .replace(/[^\w\s]/g, "")
    .split(" ");

  for (let doc of docs) {

    const docWords = doc.question
      .toLowerCase()
      .replace(/[^\w\s]/g, "")
      .split(" ");

    const match = userWords.some(word =>
      docWords.includes(word)
    );

    if (match) return doc;
  }

  return null;
}

async function getAIResponse(question, history) {

  const doc = findRelevantDoc(question);

  // STRICT RULE
  if (!doc) {
    return "Sorry, I don’t have information about that.";
  }

  try {

    const model = genAI.getGenerativeModel({
      model: "gemini-1.5-flash-latest"
    });

    const prompt = `
You are a support assistant.
Answer ONLY using this documentation:

${doc.answer}

History:
${history}

Question:
${question}
`;

    const result = await model.generateContent(prompt);

    return result.response.text();

  } catch (err) {
    console.log("GEMINI ERROR:", err);
    return doc.answer; // fallback
  }
}

module.exports = { getAIResponse };