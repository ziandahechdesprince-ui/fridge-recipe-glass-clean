import OpenAI from 'openai';

const apiKey = (import.meta.env as any).VITE_OPENAI_API_KEY;

if (!apiKey) {
  throw new Error("La clé API OpenAI est manquante dans le fichier .env");
}

export const openai = new OpenAI({
  apiKey: apiKey,
  dangerouslyAllowBrowser: true,
});

export async function analyzeFridgeImage(base64Image: string) {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "user",
          content: [
            { type: "text", text: "Identify the ingredients in this fridge image. Return them as a comma-separated list." },
            { type: "image_url", image_url: { url: base64Image } },
          ],
        },
      ],
    });

    return response.choices[0]?.message?.content || "Aucun ingrédient détecté";
  } catch (error) {
    console.error("Erreur lors de l'analyse :", error);
    throw error;
  }
}