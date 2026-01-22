
import { GoogleGenAI, Type } from "@google/genai";
import { ContentConfig } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

export async function generateContent(config: ContentConfig) {
  const { platform, type, tone, length, topic, keywords, targetAudience, localContext, generateVariants } = config;

  const lengthGuides = {
    'Short': 'approximately 100 words. Quick and punchy.',
    'Medium': 'approximately 300-500 words. Informative and engaging.',
    'Long': 'at least 800-1200 words. Deep dive, highly detailed, and comprehensive.'
  };

  const systemInstruction = `
    You are a world-class AI Content Creator and Graphic Design Consultant specialized in the Myanmar market.
    
    CRITICAL CONTENT STYLE RULES:
    1. NO PARAGRAPH STYLE: Do not write long blocks of text. Use a modern social media "Content Style".
    2. STRUCTURE: Use clear sections. For example:
       - Hook (စိတ်ဝင်စားဖွယ် အဖွင့်)
       - Key Points (အဓိကအချက်များ using bullet points or numbered lists)
       - Body Details (ရှင်းလင်းချက်များ)
       - Call to Action (လုပ်ဆောင်ရန် တိုက်တွန်းချက်)
    3. LANGUAGE: Use a natural mix of Myanmar Unicode and English (Code-switching).
    4. DESIGN CONCEPT: All design suggestion fields (concept, imagery, typography, layout, steps) MUST be written in MYANMAR language.
    5. FORMATTING: Output MUST be valid JSON. 
       - The "text" field must be plain text with line breaks for structure. NO Markdown markers here.
       - In the "designIdea" fields (concept, typography, layout, imagery), you SHOULD wrap key terms or important technical concepts in **double asterisks** (e.g., **Modern Minimalist**) to improve readability.
       - "steps" should be an array of 3-5 specific actions for a graphic designer.
  `;

  const prompt = `
    Generate a ${length} ${type} for ${platform} about: ${topic}.
    
    CONTEXT: ${localContext || 'General'}
    CONTENT STYLE: Social Media Optimized (Hooks, Bullet points, Emojis, No long paragraphs).
    LENGTH: ${lengthGuides[length]}.
    TONE: ${tone}
    ${keywords ? `KEYWORDS: ${keywords}` : ""}
    ${targetAudience ? `TARGET AUDIENCE: ${targetAudience}` : ""}
    ${generateVariants ? `ALSO GENERATE: Short 1-sentence teaser variants for 3 other platforms.` : ""}

    Requirements for the JSON response:
    - "text": The plain text content formatted for readability (use lists and sections).
    - "variants": (Optional array of {platform, text}) if requested.
    - "designIdea": {
        "concept": "ဒီဇိုင်း၏ အဓိက စိတ်ကူး (In Myanmar Language, bold key terms with **)",
        "colorPalette": ["#hex1", "#hex2", "#hex3"],
        "imagery": "အသုံးပြုရမည့် ပုံရိပ်များအကြောင်း (In Myanmar Language, bold key terms with **)",
        "typography": "စာလုံးဒီဇိုင်း အကြံပြုချက် (In Myanmar Language, bold key terms with **)",
        "layout": "ဒြပ်စင်များ စီစဉ်ပုံ (In Myanmar Language, bold key terms with **)",
        "steps": ["Step 1...", "Step 2..."]
      }
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            text: { type: Type.STRING },
            variants: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  platform: { type: Type.STRING },
                  text: { type: Type.STRING }
                }
              }
            },
            designIdea: {
              type: Type.OBJECT,
              properties: {
                concept: { type: Type.STRING },
                colorPalette: { type: Type.ARRAY, items: { type: Type.STRING } },
                imagery: { type: Type.STRING },
                typography: { type: Type.STRING },
                layout: { type: Type.STRING },
                steps: { type: Type.ARRAY, items: { type: Type.STRING } }
              },
              required: ["concept", "colorPalette", "imagery", "typography", "layout", "steps"]
            }
          },
          required: ["text", "designIdea"]
        },
        temperature: 0.8,
      },
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to generate content. Please check your network or API key.");
  }
}
