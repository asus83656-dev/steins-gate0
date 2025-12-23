
import { GoogleGenAI } from "@google/genai";
import { WorldlineType } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function fetchMemoryFragment(worldline: WorldlineType, character: 'OKABE' | 'KURISU') {
  const prompt = `
    You are writing a short, poetic, and emotional internal monologue for ${character} from the anime Steins;Gate.
    The setting is the ${worldline} worldline.
    Tone: Melancholic, scientific yet romantic, deeply nostalgic.
    Limit the response to 2 sentences. 
    Focus on the concept of time, worldlines, and the silent bond between Okabe and Kurisu.
    Do not use direct spoilers. Use metaphors like "the observation of a single observer" or "the ghost of a formula."
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        temperature: 0.9,
        topP: 0.8,
        thinkingConfig: { thinkingBudget: 0 }
      },
    });

    return response.text.trim();
  } catch (error) {
    console.error("Error generating memory fragment:", error);
    return "The static of the universe drowns out the signal. Perhaps this worldline is already lost.";
  }
}
