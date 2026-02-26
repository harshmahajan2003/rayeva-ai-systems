import OpenAI from "openai";
import { z } from "zod";

const openai = new OpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: "https://api.groq.com/openai/v1",
});

export const CategorySchema = z.object({
  primary_category: z.string(),
  sub_category: z.string(),
  seo_tags: z.array(z.string()),
  sustainability_filters: z.array(z.string()),
});

export const ImpactSchema = z.object({
  plastic_items_avoided: z.number(),
  carbon_avoided_kg: z.number(),
  local_impact_summary: z.string(),
  impact_statement: z.string(),
});

export type CategoryData = z.infer<typeof CategorySchema>;
export type ImpactData = z.infer<typeof ImpactSchema>;

export async function generateCategory(product: {
  name: string;
  description: string;
  material: string;
  price: number;
}): Promise<CategoryData> {
  const prompt = `
You are an AI Sustainability Commerce Engine.

Your job is to:
1. Categorize eco-friendly products correctly.
2. Generate structured SEO metadata.
3. Estimate environmental impact using logic-based assumptions.
4. Always return structured JSON.
5. Never return plain text.
6. Do not hallucinate unrealistic sustainability claims.
7. If information is insufficient, mark fields as null.

Predefined Primary Categories:
["Kitchenware", "Packaging", "Personal Care", "Office Supplies", "Apparel", "Home Decor"]

Your tasks:
1. Assign one primary category from the predefined list.
2. Suggest one sub-category.
3. Generate 5-10 SEO optimized tags.
4. Suggest applicable sustainability filters from:
   ["Plastic-Free", "Compostable", "Vegan", "Recycled", "Reusable", "Biodegradable", "BPA-Free"]

Return ONLY structured JSON in this format:
{
  "primary_category": "",
  "sub_category": "",
  "seo_tags": [],
  "sustainability_filters": []
}

Product Details:
Product Name: ${product.name}
Description: ${product.description}
Material: ${product.material}
Price: ${product.price}
`;

  const response = await openai.chat.completions.create({
    model: "llama-3.3-70b-versatile", // High performance Groq model
    messages: [{ role: "user", content: prompt }],
    response_format: { type: "json_object" },
  });

  const content = response.choices[0].message.content || "{}";
  const json = JSON.parse(content);

  // Prompt/Response logging logic (simulated)
  console.log("AI PROMPT:", prompt);
  console.log("AI RESPONSE:", json);

  return CategorySchema.parse(json);
}

export async function generateImpact(
  orderItems: { name: string; quantity: number }[],
  calculatedData: { plasticAvoided: number; carbonAvoided: number }
): Promise<ImpactData> {
  const itemsList = orderItems.map(item => `- ${item.quantity} ${item.name}`).join("\n");

  const prompt = `
You are an environmental impact calculation engine.

Strict Calculated Values:
- Plastic items avoided: ${calculatedData.plasticAvoided}
- Carbon avoided: ${calculatedData.carbonAvoided} kg

Your Task:
1. Use these exact numbers in your response.
2. Generate a professional "local_impact_summary" about how local sourcing reduces transport emissions.
3. Write a compelling, human-readable "impact_statement" that includes these exact stats.

Return JSON only:
{
  "plastic_items_avoided": ${calculatedData.plasticAvoided},
  "carbon_avoided_kg": ${calculatedData.carbonAvoided},
  "local_impact_summary": "string",
  "impact_statement": "string"
}

Order Items for context:
${itemsList}
`;

  const response = await openai.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages: [{ role: "user", content: prompt }],
    response_format: { type: "json_object" },
  });

  const content = response.choices[0].message.content || "{}";
  const json = JSON.parse(content);

  console.log("AI IMPACT PROMPT:", prompt);
  console.log("AI IMPACT RESPONSE:", json);

  return ImpactSchema.parse(json);
}
