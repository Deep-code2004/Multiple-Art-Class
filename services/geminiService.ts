
import { GoogleGenAI, Type } from "@google/genai";
import { ArtIdea } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generateArtIdea(userLevel: string): Promise<ArtIdea> {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Generate a creative art project idea for a student at the ${userLevel} level.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          difficulty: { type: Type.STRING },
          materials: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          steps: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          }
        },
        required: ["title", "difficulty", "materials", "steps"]
      }
    }
  });

  return JSON.parse(response.text);
}
