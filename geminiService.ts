
import { GoogleGenAI, GenerateContentResponse, Type } from "@google/genai";
import { PredictionResult, NewsItem } from "./types";

// Always use process.env.API_KEY directly for initialization
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getTrendAnalytics = async (query: string): Promise<PredictionResult> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Analyze the following Nigerian trend for music and marketing: "${query}". Provide a detailed predictive analysis for the next 3 months.`,
      config: {
        tools: [{ googleSearch: {} }],
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            trendName: { type: Type.STRING },
            confidence: { type: Type.NUMBER },
            forecast: { type: Type.STRING },
            reasoning: { type: Type.STRING },
          },
          required: ['trendName', 'confidence', 'forecast', 'reasoning']
        }
      }
    });

    const text = response.text || '{}';
    const data = JSON.parse(text);
    
    const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks
      ?.map((chunk: any) => ({
        title: chunk.web?.title || 'Source',
        uri: chunk.web?.uri || '#'
      }))
      .filter((s: any) => s.uri !== '#') || [];

    return {
      ...data,
      sources
    };
  } catch (error) {
    console.error("Error fetching trend analytics:", error);
    throw error;
  }
};

export const fetchLiveNews = async (existingTitles: string[] = []): Promise<NewsItem[]> => {
  try {
    const prompt = existingTitles.length === 0 
      ? "Summarize the top 5 trending news stories in Nigerian music and marketing (Lagos, Nigeria focus) from the last 24 hours. For each story, provide a relevant image URL if available from search, or a high-quality descriptive Unsplash placeholder URL."
      : `Summarize 5 DIFFERENT and NEW trending news stories in Nigerian music and marketing (Lagos, Nigeria focus) that are not among these: ${existingTitles.slice(-10).join(', ')}.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              title: { type: Type.STRING },
              source: { type: Type.STRING },
              timestamp: { type: Type.STRING },
              url: { type: Type.STRING },
              summary: { type: Type.STRING },
              category: { type: Type.STRING },
              imageUrl: { type: Type.STRING },
            },
            required: ['id', 'title', 'source', 'url', 'summary']
          }
        }
      }
    });

    const text = response.text || '[]';
    return JSON.parse(text);
  } catch (error) {
    console.error("Error fetching news:", error);
    return [];
  }
};

export const summarizeArticle = async (title: string, summary: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Provide a punchy, professional "Executive TL;DR" for this Nigerian industry news. 
      Title: ${title}
      Context: ${summary}
      Focus on the specific impact for music executives or marketing professionals. Keep it under 60 words.`,
    });
    return response.text || "Summary unavailable.";
  } catch (error) {
    console.error("Error summarizing article:", error);
    return "Intelligence engine busy. Please try again.";
  }
};

export const generateNewsImage = async (title: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            text: `A high-quality, professional editorial photograph representing the headline: "${title}". The style should be vibrant, modern Nigerian aesthetic, high fashion, Afrobeats vibes, sharp focus, 8k resolution.`,
          },
        ],
      },
      config: {
        imageConfig: {
          aspectRatio: "1:1"
        }
      },
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    throw new Error("No image data found in response");
  } catch (error) {
    console.error("Error generating image:", error);
    throw error;
  }
};
