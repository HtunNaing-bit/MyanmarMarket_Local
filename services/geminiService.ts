import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || ''; // In a real app, ensure this is handled securely
const ai = new GoogleGenAI({ apiKey });

export const generateProductDescription = async (productName: string, category: string): Promise<string> => {
  if (!apiKey) return "AI features unavailable without API Key.";
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Write a catchy, short, and exciting sales description (max 150 chars) for a ${category} item named "${productName}". Include relevant emojis. It should sound like a social media caption.`,
    });
    return response.text || "Check out this amazing product!";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Amazing local product available now!";
  }
};

export const searchLocalTrends = async (location: string): Promise<string[]> => {
    if (!apiKey) return ["#StreetFood", "#Promotion", "#LocalDeals"];

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: `List 5 trending hashtags for local commerce in ${location}, Myanmar. Return only the hashtags separated by commas.`,
        });
        const text = response.text || "";
        return text.split(',').map(t => t.trim());
    } catch (e) {
        return ["#StreetFood", "#Promotion", "#HlaingTharyar", "#MyanmarFood", "#Sale"];
    }
}
