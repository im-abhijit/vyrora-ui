
import { Product } from "../types";

export interface AIComparisonResult {
  analysis: string;
  suitabilityScores?: Array<{
    productId: string;
    oily: number;
    dry: number;
    sensitive: number;
    acneProne: number;
    combination: number;
  }>;
}

export async function getComparisonVerdict(products: Product[]): Promise<AIComparisonResult | null> {
  try {
    const reviewUrl = import.meta.env.VITE_AI_REVIEW_URL as string | undefined;
    if (!reviewUrl) {
      throw new Error("Missing VITE_AI_REVIEW_URL");
    }

    const [first, second] = products;
    if (!first || !second) {
      return null;
    }

    const response = await fetch(reviewUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        productId1: first.id,
        productId2: second.id,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`AI review endpoint error (${response.status}): ${errorText}`);
    }

    const data = (await response.json()) as Record<string, string[]>;

    const getReviewsForProduct = (product: Product) => {
      const byId = Array.isArray(data[product.id]) ? data[product.id] : null;
      if (byId) return byId;
      if (product.id === first.id && Array.isArray(data.productId1)) return data.productId1;
      if (product.id === second.id && Array.isArray(data.productId2)) return data.productId2;
      return [];
    };

    const formatSection = (product: Product) => {
      const reviews = getReviewsForProduct(product);
      const bullets = reviews.length > 0 ? reviews : ["No AI review available."];
      return `## ${product.brand} ${product.name}\n${bullets.map(item => `- ${item}`).join("\n")}`;
    };

    return {
      analysis: [formatSection(first), formatSection(second)].join("\n\n"),
      suitabilityScores: [],
    };
  } catch (error) {
    console.error("Gemini API Error:", error);
    return null;
  }
}
