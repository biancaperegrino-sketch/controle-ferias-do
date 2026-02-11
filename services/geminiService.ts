
import { GoogleGenAI } from "@google/genai";

export const getAIInsights = async (context: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Como uma IA de análise de RH, analise este contexto de dados de férias e forneça 3 insights breves e acionáveis (máximo de 50 palavras cada) para o gerente de RH. Foque em burnout potencial, riscos de conformidade ou planejamento de recursos. Responda em Português do Brasil.
      
      Contexto: ${context}`,
    });
    return response.text;
  } catch (error) {
    console.error("Erro nos Insights de IA:", error);
    return "Não foi possível gerar insights de IA no momento. Por favor, verifique os logs do sistema.";
  }
};
