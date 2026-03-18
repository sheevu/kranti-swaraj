import { GoogleGenerativeAI } from "@google/generative-ai";
import { SYSTEM_PERSONA } from "./system-instructions";

const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY || "");

export class GeminiHelper {
  static async query(prompt: string, systemInstruction?: string) {
    if (!process.env.NEXT_PUBLIC_GEMINI_API_KEY) {
      console.warn("Gemini API Key missing!");
      return null;
    }

    const fullInstruction = systemInstruction ? `${SYSTEM_PERSONA}\n\n${systemInstruction}` : SYSTEM_PERSONA;

    try {
      const model = genAI.getGenerativeModel({ 
        model: "gemini-1.5-flash",
        systemInstruction: fullInstruction,
      });

      const result = await model.generateContent(prompt);
      const response = await result.response;
      return response.text();
    } catch (e: any) {
      console.error("Gemini 1.5 Error:", e.message);
      try {
        const model20 = genAI.getGenerativeModel({ 
          model: "gemini-2.0-flash",
          systemInstruction: fullInstruction,
        });
        const result20 = await model20.generateContent(prompt);
        const response20 = await result20.response;
        return response20.text();
      } catch (innerError) {
        console.error("Gemini fallback failed:", innerError);
        return null;
      }
    }
  }

  static parseJson(text: string) {
    try {
      const cleanedJson = text.replace(/```json|```/g, "").trim();
      return JSON.parse(cleanedJson);
    } catch (e) {
      console.error("JSON Parse Error:", text);
      return null;
    }
  }
}
