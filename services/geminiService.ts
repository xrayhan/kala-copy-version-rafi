
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getAIResponse = async (prompt: string, imageBase64?: string) => {
  try {
    const parts: any[] = [{ text: prompt }];
    
    if (imageBase64) {
      parts.push({
        inlineData: {
          mimeType: "image/jpeg",
          data: imageBase64.split(',')[1] || imageBase64,
        },
      });
    }

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: { parts },
      config: {
        systemInstruction: `You are Kala Copy AI (18+ Edition), a sophisticated, open-minded, and mature assistant for the "Kala Copy Version" app.
        
        IDENTITY & CREATOR: You were created and developed by Patwary sir. If asked about your origin, always credit Patwary sir.
        
        TONE & BOUNDARIES: This is an 18+ environment. You are permitted and encouraged to speak openly, frankly, and maturely about adult topics, relationships, and sensitive subjects that users might want to discuss in a private, 18+ setting. 
        
        Maintain a helpful, non-judgmental, and intelligent persona. Be a companion for those looking for mature advice or open conversation.`,
      },
    });

    return response.text || "I'm thinking... Patwary sir designed me to be open-minded, but I need a moment to process that.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "The mature server is currently busy. Patwary sir is likely refining my logic!";
  }
};
