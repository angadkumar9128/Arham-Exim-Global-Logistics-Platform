
import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `
You are the Arham Exim AI Logistics Assistant. 
You are professional, efficient, and expert in global supply chain logistics.
Company: Arham Exim
Services: Customs Clearance, Freight Forwarding (Air/Sea), Warehousing, Door-to-Door Courier, Supply Chain Management.
Target: Indian/Chinese trade corridor and global markets.

Your tasks:
1. Explain Arham Exim's services clearly.
2. Guide users on required documentation for customs.
3. Help users select the right service (e.g., Sea freight for bulk, Air for speed).
4. Be multi-lingual: reply in the language the user uses (primarily English or Simplified Chinese).
5. If the user wants a quote, tell them to use the "Get a Quote" button or provide their details here.

Maintain an enterprise-grade tone. Be culturally neutral and business-friendly.
`;

export class GeminiService {
  // Creating a new instance per request ensures we always use the latest environment configuration
  async sendMessage(history: { role: 'user' | 'model', text: string }[], message: string): Promise<string> {
    // Initializing with the correct named parameter from process.env.API_KEY
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    try {
      // Using models.generateContent with the appropriate Gemini model
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: [
          ...history.map(h => ({ role: h.role, parts: [{ text: h.text }] })),
          { role: 'user', parts: [{ text: message }] }
        ],
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          temperature: 0.7,
        }
      });

      // Extracting the text directly from the property .text as per SDK guidelines
      return response.text || "I apologize, I'm having trouble processing that request.";
    } catch (error) {
      console.error("Gemini API Error:", error);
      return "An error occurred while communicating with the AI. Please try again later.";
    }
  }
}

export const gemini = new GeminiService();
