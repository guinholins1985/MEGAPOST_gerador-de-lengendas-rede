
import { GoogleGenAI, Type } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

interface CaptionResponse {
  captions: { caption: string }[];
}

export const generateCaptions = async (topic: string, platforms: string[]): Promise<string[]> => {
  const platformString = platforms.join(', ');
  const prompt = `Gere 5 legendas criativas e envolventes para redes sociais sobre o seguinte tópico: "${topic}".
As legendas devem ser adaptadas para estas plataformas: ${platformString}.
Para o Instagram, inclua hashtags relevantes e emojis cativantes.
Para o Facebook, crie textos um pouco mais descritivos que incentivem a discussão e o engajamento.
Para o WhatsApp, mantenha as legendas concisas, diretas e fáceis de compartilhar.
Forneça legendas com tons e estilos variados.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            captions: {
              type: Type.ARRAY,
              description: "Uma lista de 5 legendas geradas.",
              items: {
                type: Type.OBJECT,
                properties: {
                  caption: {
                    type: Type.STRING,
                    description: "O texto completo da legenda.",
                  },
                },
                required: ['caption'],
              },
            },
          },
          required: ['captions'],
        },
        temperature: 0.8,
        topP: 0.95,
      },
    });
    
    const jsonText = response.text.trim();
    const parsedResponse: CaptionResponse = JSON.parse(jsonText);

    if (parsedResponse.captions && Array.isArray(parsedResponse.captions)) {
      return parsedResponse.captions.map(item => item.caption);
    } else {
      throw new Error("Formato de resposta da API inválido.");
    }

  } catch (error) {
    console.error("Erro ao gerar legendas:", error);
    if (error instanceof Error) {
        throw new Error(`Falha ao gerar legendas: ${error.message}`);
    }
    throw new Error("Ocorreu um erro desconhecido ao se comunicar com a API.");
  }
};
