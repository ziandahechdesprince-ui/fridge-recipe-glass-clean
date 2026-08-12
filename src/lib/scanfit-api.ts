import { RECIPES, SCAN_RESULT_IDS, DETECTED_FOODS, type DetectedFood, type Recipe } from "@/data/scanfit";

/**
 * MOCK SERVICE BOUNDARY — plug the OpenAI Vision API here later.
 *
 * Recommended flow once the backend exists:
 *  1. Encode the fridge photo as a base64 data URL.
 *  2. Call a server function that POSTs an { type: "image_url" } content block
 *     asking for ingredients + 3 recipes as JSON.
 *  3. Parse the response into DetectedFood[] / Recipe[].
 */
export async function detectIngredients(_file?: File): Promise<DetectedFood[]> {
  await new Promise((r) => setTimeout(r, 300));
  return DETECTED_FOODS;
}

export async function generateRecipes(_foods: DetectedFood[]): Promise<Recipe[]> {
  await new Promise((r) => setTimeout(r, 300));
  return SCAN_RESULT_IDS.map((id) => RECIPES.find((r) => r.id === id)!).filter(Boolean);
}
