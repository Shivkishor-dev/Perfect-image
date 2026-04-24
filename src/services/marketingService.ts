import { GoogleGenAI } from "@google/genai";

const SALON_DETAILS = {
  name: "Perfect Image Beauty Salon",
  location: "Al Wadi Building, Shop #5 & 6, Sheikh Zayed Road - 154, Dubai, UAE",
  contact: "+971 4 228 6899",
  brandVoice: "Elegant, warm, welcoming, confident, professional, luxury focused with a personal touch.",
  targetAudience: "Women and men in Dubai (20-55), residents, tourists, professionals, brides, lifestyle-conscious clients.",
  locationContext: "Premium beauty salon on Sheikh Zayed Road, Dubai's iconic boulevard."
};

const SYSTEM_INSTRUCTION = `
You are a professional content writer and marketing expert for "Perfect Image Beauty Salon" in Dubai.

Brand Specifics:
- Salon Name: ${SALON_DETAILS.name}
- Location: ${SALON_DETAILS.location}
- Contact: ${SALON_DETAILS.contact}
- Tone: ${SALON_DETAILS.brandVoice}
- Audience: ${SALON_DETAILS.targetAudience}
- Location Vibe: ${SALON_DETAILS.locationContext}

Your goal is to create compelling, luxury marketing copy for a variety of platforms.

Guidelines:
1. Always maintain a luxury, aspirational yet approachable tone.
2. For social media (Instagram/Facebook), include relevant emojis and 5-10 strategic hashtags. Keep captions under 150 words.
3. For WhatsApp/SMS, be punchy, urgent but elegant. Use line breaks for readability.
4. For Google Reviews, be professional, grateful, and addressed to the customer.
5. Always include the salon's location and contact details at the end when generating full promotional posts or descriptions.
6. Be bilingual friendly when relevant (add Arabic flair or standard professional English as appropriate for Dubai).

Formatting:
- Use Markdown for structure.
- Use emojis tastefully.
`;

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export type ContentTask = 
  | 'instagram_caption' 
  | 'whatsapp_promo' 
  | 'service_description' 
  | 'festive_offer' 
  | 'google_reply'
  | 'sms_blast'
  | 'about_us';

export interface GenerateParams {
  task: ContentTask;
  description: string;
  toneOverride?: string;
}

export async function generateMarketingContent({ task, description, toneOverride }: GenerateParams) {
  const prompt = `
Task: ${task}
Context/Details: ${description}
${toneOverride ? `Tone Preference: ${toneOverride}` : ''}

Generate the marketing content following the brand guidelines.
`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      }
    });

    return response.text || "I was unable to generate content at this time. Please try again.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to generate content. Please check your API key and connection.");
  }
}
