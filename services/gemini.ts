import { GoogleGenAI } from "@google/genai";

const getAiClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.warn("Gemini API Key is missing.");
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

export const analyzeMedicalHistory = async (history: string): Promise<string> => {
  const ai = getAiClient();
  if (!ai) return "AI Service Unavailable: API Key missing.";

  try {
    const model = 'gemini-2.5-flash';
    const prompt = `You are a medical assistant. Summarize the following patient medical history into a concise, bulleted list of key risks and actionable insights. Keep it professional and brief.\n\nHistory:\n${history}`;

    const response = await ai.models.generateContent({
      model,
      contents: prompt,
    });

    return response.text || "No analysis generated.";
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    return "Failed to analyze medical history.";
  }
};

export const generateAppointmentNotes = async (patientName: string, doctorName: string, type: string): Promise<string> => {
    const ai = getAiClient();
    if (!ai) return "";
  
    try {
      const model = 'gemini-2.5-flash';
      const prompt = `Draft a polite and professional appointment confirmation message for a patient named ${patientName} with Dr. ${doctorName} for a ${type} consultation. Keep it under 50 words.`;
  
      const response = await ai.models.generateContent({
        model,
        contents: prompt,
      });
  
      return response.text || "";
    } catch (error) {
      console.error("Gemini Note Generation Error:", error);
      return "Error generating note.";
    }
  };