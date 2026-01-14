import { GoogleGenerativeAI } from "@google/generative-ai";

// Initialize the API with your Key (Add this to your Vercel Env Variables!)
const GEMINI_API_KEY = "AIzaSyCvr8Z5bprojlCHLyHk1QUTPCxILFwlKZ4";
const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

export const getDailyQuote = async (req, res) => {
  try {
    const { goalName } = req.query;
    
    // Generate a random number to confuse the AI's "memory"
    const randomSeed = Math.floor(Math.random() * 999999);

    // Tell the AI to be different and use the seed
    const prompt = `Write a unique, 1-sentence motivational quote about ${goalName}. 
    Unique ID: ${randomSeed}. 
    Ensure this quote is phrased differently than usual. Max 15 words.`;

    const result = await model.generateContent(prompt);
    const text = result.response.text();

    res.status(200).json({ quote: text });
  } catch (error) {
    res.status(200).json({ quote: "The only limit is the one you set." });
  }
};