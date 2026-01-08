
import { GoogleGenAI } from "@google/genai";
import { ACADEMY_CONTEXT } from "../constants";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getAIAdvisorResponse = async (userPrompt: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: userPrompt,
      config: {
        systemInstruction: `Tu es le conseiller virtuel de l'AIP (Académie Internationale de Performance Professionnelle).
        Ton but est d'aider les étudiants et professionnels à choisir la bonne formation.
        Contexte de l'Académie: ${ACADEMY_CONTEXT}
        Réponds de manière professionnelle, chaleureuse et concise. Si on te demande des prix, suggère de contacter l'administration par téléphone.
        Langue : Français.`,
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Désolé, je rencontre une petite difficulté technique. Veuillez nous contacter directement au +216 74 000 000.";
  }
};
