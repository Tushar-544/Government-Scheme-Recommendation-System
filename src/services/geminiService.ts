import { GoogleGenAI, Type } from "@google/genai";
import { schemesData } from "../data/schemes";

// Initialize Gemini API
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export interface UserProfile {
  age?: number;
  gender?: string;
  occupation?: string;
  income?: number;
  state?: string;
  category?: string;
}

export interface RecommendationResult {
  schemeId: string;
  reason: string;
  score: number;
}

export async function getRecommendations(userProfile: UserProfile): Promise<RecommendationResult[]> {
  try {
    const prompt = `
      You are an expert advisor on Indian Government Schemes.
      Given the following user profile and a list of available government schemes, 
      recommend the top 5 most relevant schemes the user is eligible for.
      
      User Profile:
      ${JSON.stringify(userProfile, null, 2)}
      
      Available Schemes:
      ${JSON.stringify(schemesData.map(s => ({
        id: s.id,
        name: s.name,
        eligibilityCriteria: s.eligibilityCriteria,
        incomeLimit: s.incomeLimit,
        targetBeneficiaries: s.targetBeneficiaries,
        category: s.category
      })), null, 2)}
      
      Analyze the eligibility criteria carefully. If the user's income exceeds the incomeLimit (where limit > 0), do not recommend it.
      Match based on age, gender, occupation, category, and state.
      
      Return a JSON array of the top 5 recommended schemes.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              schemeId: {
                type: Type.STRING,
                description: "The ID of the recommended scheme."
              },
              reason: {
                type: Type.STRING,
                description: "A short, personalized explanation (1-2 sentences) of why this scheme is recommended for this specific user based on their profile."
              },
              score: {
                type: Type.NUMBER,
                description: "A matching score from 0 to 100 indicating how well the scheme fits the user."
              }
            },
            required: ["schemeId", "reason", "score"]
          }
        }
      }
    });

    const text = response.text;
    if (!text) return [];
    
    const results: RecommendationResult[] = JSON.parse(text);
    return results.sort((a, b) => b.score - a.score);
  } catch (error) {
    console.error("Error generating recommendations:", error);
    return [];
  }
}
