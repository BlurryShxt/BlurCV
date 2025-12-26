
import { GoogleGenAI } from "@google/genai";
import { CVData } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const optimizeSummary = async (currentSummary: string, jobTitle: string): Promise<string> => {
  const prompt = `As a professional resume writer, rewrite the following summary for a ${jobTitle} to be more impactful and result-oriented. Keep it concise (max 3-4 sentences).\n\nSummary: ${currentSummary}`;
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });
    return response.text || currentSummary;
  } catch (error) {
    console.error("Gemini optimization error:", error);
    return currentSummary;
  }
};

export const suggestSkills = async (jobTitle: string): Promise<string[]> => {
  const prompt = `List the top 10 most in-demand technical skills for a ${jobTitle}. Return the result as a simple comma-separated list. No other text.`;
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });
    return (response.text || "").split(',').map(s => s.trim());
  } catch (error) {
    console.error("Gemini skill suggestion error:", error);
    return [];
  }
};

export const generateExperienceBullet = async (company: string, role: string, keywords: string): Promise<string> => {
  const prompt = `Generate a powerful, accomplishment-focused resume bullet point for a ${role} at ${company}. Focus on these keywords/topics: ${keywords}. Start with a strong action verb.`;
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });
    return response.text || "";
  } catch (error) {
    console.error("Gemini bullet generation error:", error);
    return "";
  }
};
