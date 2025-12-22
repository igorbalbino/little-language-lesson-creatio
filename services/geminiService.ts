
import { GoogleGenAI, Type } from "@google/genai";
import { LessonData, ConversationData, AppLanguage } from "../types";

//const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || import.meta.env.VITE_API_KEY || '' });

console.log(import.meta.env);
// Helper to get the full name of the UI language for the prompt
const getLanguageName = (langCode: AppLanguage): string => {
  const names: Record<AppLanguage, string> = {
    'pt-BR': 'Portuguese (Brazil)',
    'en-US': 'English',
    'ja-JP': 'Japanese',
    'el-GR': 'Greek',
    'it-IT': 'Italian',
    'zh-CN': 'Chinese',
    'es-PY': 'Spanish (Paraguay)'
  };
  return names[langCode] || 'English';
};

export const generateLesson = async (targetLanguage: string, theme: string, uiLang: AppLanguage): Promise<LessonData> => {
  const explanationLang = getLanguageName(uiLang);
  
  const response = await ai.models.generateContent({
    model: 'gemini-flash-lite-latest',
    contents: `Generate a language lesson for someone learning ${targetLanguage}. The lesson theme is '${theme}'. 
    IMPORTANT: Provide all meanings, instructions, and explanations in ${explanationLang}. 
    Provide exactly 5 important words/phrases in ${targetLanguage}. 
    For each word, provide 2 simple, practical example sentences in ${targetLanguage}. 
    Each word must have a clear meaning/translation in ${explanationLang}.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          intro: { type: Type.STRING },
          words: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                word: { type: Type.STRING },
                meaning: { type: Type.STRING },
                examples: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING }
                }
              },
              required: ["word", "meaning", "examples"]
            }
          }
        },
        required: ["title", "intro", "words"]
      },
    },
  });

  return JSON.parse(response.text);
};

export const generateConversation = async (targetLanguage: string, theme: string, uiLang: AppLanguage): Promise<ConversationData> => {
  const explanationLang = getLanguageName(uiLang);

  const response = await ai.models.generateContent({
    model: 'gemini-flash-lite-latest',
    contents: `Generate a short language conversation for someone learning ${targetLanguage} on the theme '${theme}'. 
    IMPORTANT: Provide all meanings and keyword explanations in ${explanationLang}.
    Provide a list of exactly 5 keywords used in the dialogue with their meanings in ${explanationLang}. 
    Provide a dialogue between two people (Person A and Person B) with at least 6 turns total in ${targetLanguage}.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          keywords: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                word: { type: Type.STRING },
                meaning: { type: Type.STRING }
              },
              required: ["word", "meaning"]
            }
          },
          dialogue: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                speaker: { type: Type.STRING },
                text: { type: Type.STRING }
              },
              required: ["speaker", "text"]
            }
          }
        },
        required: ["title", "keywords", "dialogue"]
      },
    },
  });

  return JSON.parse(response.text);
};
