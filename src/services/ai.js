const GROQ_API_KEY = process.env.GROQ_API_KEY;

// sends question to groq ai and gets back one word answer
async function askAI(question) {
  if (!GROQ_API_KEY) throw new Error("GROQ_API_KEY not set");

  let res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + GROQ_API_KEY,
    },
    body: JSON.stringify({
      model: "llama-3.3-70b-versatile",
      messages: [
        { role: "system", content: "Answer in ONLY ONE WORD. No punctuation, no explanation. Just one word." },
        { role: "user", content: question },
      ],
      temperature: 0,
      max_tokens: 20,
    }),
  });

  if (!res.ok) throw new Error("AI service unavailable");

  let data = await res.json();
  let answer = (data.choices[0].message.content || "").trim();

  // remove any punctuation and grab first word
  answer = answer.replace(/[.,!?;:"'\-()]/g, "").trim();
  return answer.split(/\s+/)[0] || "Unknown";
}

module.exports = { askAI };
