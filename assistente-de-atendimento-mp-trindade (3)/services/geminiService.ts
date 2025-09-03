
import { GoogleGenAI } from "@google/genai";
import { SYSTEM_INSTRUCTION } from '../constants';
import { fewShotExamples } from './fewShotExamples';

// Lazy initialization for the AI client to prevent build failures on Vercel/Netlify
let ai: GoogleGenAI | null = null;

function getAiClient(): GoogleGenAI {
  if (!ai) {
    if (!process.env.API_KEY) {
      // This error will be thrown at runtime when the user tries to make a call,
      // not at build time. It will be caught by the App component's error handler.
      throw new Error("A variável de ambiente API_KEY não foi configurada no ambiente de hospedagem.");
    }
    ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }
  return ai;
}

// Format the few-shot examples for the Gemini API
const formattedExamples = fewShotExamples.flatMap(ex => [
    { role: 'user', parts: [{ text: ex.input }] },
    { role: 'model', parts: [{ text: ex.output }] }
]);

export const getAIAssistance = async (prompt: string): Promise<string> => {
  try {
    const client = getAiClient(); // Get or initialize the client on first use

    const contents = [...formattedExamples, { role: 'user', parts: [{ text: prompt }] }];

    const response = await client.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: contents,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.2, // Lower temperature for more consistent, deterministic responses
      },
    });

    return response.text;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    // Propagate a more informative error to be caught by the UI
    if (error instanceof Error) {
        throw new Error(`Falha ao obter resposta do serviço de IA: ${error.message}`);
    }
    throw new Error("Falha ao obter resposta do serviço de IA. Verifique a configuração da API_KEY.");
  }
};
