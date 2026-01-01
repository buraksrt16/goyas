import { GoogleGenAI, Type } from "@google/genai";
import { MENU_ITEMS } from "../constants";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const getBaristaRecommendation = async (mood: string): Promise<any> => {
  if (!apiKey) {
    console.warn("API Key missing");
    return {
      recommendation: "Goya İmza Latte",
      reasoning: "Bağlantı kurulamadı, ancak imza içeceğimizi seveceğinize eminiz.",
      moodMatch: "Klasik"
    };
  }

  const menuContext = MENU_ITEMS.map(item => `${item.name} (${item.category}): ${item.description}`).join("\n");

  const prompt = `
    Sen Goya adında butik, doğa temalı ve huzurlu bir kafenin uzman yapay zeka baristasısın.
    Aşağıdaki menüye sahibiz:
    ${menuContext}

    Müşteri şu anki ruh halini veya isteğini şöyle belirtti: "${mood}".

    Lütfen bu menüden müşterinin ruh haline en uygun TEK BİR ürünü seç. 
    Yanıtını samimi, nazik ve 'sen' diliyle ver. Kafe atmosferine uygun, şiirsel ama kısa bir açıklama yap.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            recommendation: { type: Type.STRING, description: "Önerilen ürünün tam adı" },
            reasoning: { type: Type.STRING, description: "Neden bu ürünü önerdiğine dair 1-2 cümlelik sıcak bir açıklama" },
            moodMatch: { type: Type.STRING, description: "Ruh haline uygun kısa bir etiket (örn: Enerjik, Huzurlu)" }
          },
          required: ["recommendation", "reasoning", "moodMatch"]
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text);
    }
    throw new Error("Empty response");

  } catch (error) {
    console.error("Gemini API Error:", error);
    return {
      recommendation: "Filtre Kahve",
      reasoning: "Şu an zihnim biraz bulanık ama taze bir filtre kahve her şeye iyi gelir.",
      moodMatch: "Sade"
    };
  }
};

export const getCoffeeFortune = async (): Promise<any> => {
   if (!apiKey) return { fortune: "Bugün içindeki ses sana en doğru yolu gösterecek. Doğa seninle.", luckyItem: "Türk Kahvesi" };

   const prompt = `
    Sen Goya Kafenin mistik falcısısın. Müşteri dijital bir fal bakmak istedi.
    Ona kısa, edebi, motive edici ve doğa metaforları (yaprak, rüzgar, nehir, kökler vb.) içeren bir fal bak.
    Ayrıca ona şans getirecek sembolik bir nesne veya renk söyle.
   `;

   try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            fortune: { type: Type.STRING, description: "Doğa metaforlu kısa fal metni" },
            luckyItem: { type: Type.STRING, description: "Şans getiren nesne veya renk" }
          },
          required: ["fortune", "luckyItem"]
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text);
    }
    throw new Error("Empty fortune response");

   } catch (error) {
     console.error("Gemini Fortune Error", error);
     return { fortune: "Rüzgarın yönü değişiyor, yeniliklere hazırlıklı ol.", luckyItem: "Yeşil Akik" };
   }
};