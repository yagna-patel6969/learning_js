import { GoogleGenAI } from '@google/genai';

// Initialize the Google Gen AI client
const getAiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured in .env file');
  }
  return new GoogleGenAI({ apiKey });
};

// 1. Notes to Summary
export const summarizeNotes = async (req, res) => {
  try {
    const { notes } = req.body;
    const ai = getAiClient();
    
    const prompt = `You are an expert tutor. Please summarize the following student notes into concise bullet points, highlighting the most important formulas or concepts. Also provide a short 2-3 sentence 'podcast style' overview that they can read aloud to study: \n\n${notes}`;
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    
    res.json({ result: response.text });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 2. Doubt Solver (Chat)
export const solveDoubt = async (req, res) => {
  try {
    const { question, context } = req.body;
    const ai = getAiClient();
    
    const prompt = `You are a helpful, encouraging AI tutor. The student is asking: "${question}". \nHere is their current study context if any: "${context}". \nPlease explain the answer simply, using an analogy if possible, and ask a follow-up question to test their understanding.`;
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    
    res.json({ result: response.text });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 3. Content Enrichment (Use Cases)
export const enrichTopic = async (req, res) => {
  try {
    const { topic } = req.body;
    const ai = getAiClient();
    
    const prompt = `The student is studying: "${topic}". Provide:
    1. A brief explanation of the topic.
    2. Three real-world, exciting use cases of this topic.
    3. Why it is important to learn.
    Format your response nicely.`;
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    
    res.json({ result: response.text });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 4. AI Auto-Scheduler
export const autoScheduleTasks = async (req, res) => {
  try {
    const { pendingTasks } = req.body;
    const ai = getAiClient();
    
    const prompt = `Here are my pending tasks as a JSON array: ${JSON.stringify(pendingTasks)}. 
    Please analyze their priority, deadlines, and estimated times, and return a recommended optimized schedule or order in which I should tackle them. Keep your advice motivational and actionable.`;
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    
    res.json({ schedule: response.text });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
