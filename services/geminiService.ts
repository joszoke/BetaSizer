
import { GoogleGenAI } from "@google/genai";
import { UserProfile, RecommendationResult } from "../types";

export const getShoeRecommendations = async (profile: UserProfile): Promise<RecommendationResult> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `
    As a world-class climbing shoe expert, help a climber with the following profile find the perfect shoes:
    
    - Skill Level: ${profile.skillLevel}
    - Primary Terrain: ${profile.primaryTerrain}
    - Foot Shape: ${profile.footShape} (Egyptian = Big toe longest, Greek = 2nd toe longest, Square = Blocky)
    - Foot Width: ${profile.footWidth}
    - Heel Volume: ${profile.heelVolume}
    - Instep Height: ${profile.instepHeight}
    - Fit Preference: ${profile.fitPreference}
    - Closure Preference: ${profile.closureSystem}
    - Street Shoe Size: ${profile.streetSize} (EU Sizing)

    TASK:
    1. Search for the best 3 current climbing shoe models from brands like La Sportiva, Scarpa, Unparallel, Evolv, Tenaya, or Five Ten that match this profile.
    2. Provide specific sizing advice for each recommended model relative to their EU street shoe size (${profile.streetSize}). Note that some brands like La Sportiva usually require significant downsizing in EU sizing compared to brands like Evolv.
    3. Explain WHY these shoes fit their foot shape, volume profile (including instep), and terrain.
    4. Mention if a "LV" (Low Volume) or "Woman's" version of the shoe might be better based on their width/heel/instep profile.
    
    Structure the response clearly with sections for:
    - Overall Summary
    - Top 3 Recommendations (with Sizing Guide for each in EU sizes)
    - Expert Tips for fitting
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
        temperature: 0.7,
      },
    });

    const text = response.text || "Sorry, I couldn't generate recommendations at this time.";
    const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    
    const sources = chunks
      .filter(chunk => chunk.web)
      .map(chunk => ({
        title: chunk.web?.title || 'Source',
        uri: chunk.web?.uri || '#'
      }));

    return { text, sources };
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to fetch recommendations. Please try again.");
  }
};
