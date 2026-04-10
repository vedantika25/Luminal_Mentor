const model = ai.getGenerativeModel({ model: "gemini-1.5-flash" });
const result = await model.generateContent(prompt);
const text = result.response.text();

try {
  return JSON.parse(text);
} catch (error) {
  console.error("Failed to parse AI response:", error);
  throw new Error("AI Analysis failed to generate a valid diagnostic.");
}