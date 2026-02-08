import { initializeApp, getApps } from 'firebase/app';
import { collection, getDocs, getFirestore } from 'firebase/firestore';
import { Ingredient, Product } from '../types';

const firebaseConfig = {
  apiKey: 'AIzaSyDVq2a9lU7v4MxDf9DjMqTMTefGFRrFEpw',
  authDomain: 'vyrora-e6bd8.firebaseapp.com',
  projectId: 'vyrora-e6bd8',
  storageBucket: 'vyrora-e6bd8.firebasestorage.app',
  messagingSenderId: '665094586362',
  appId: '1:665094586362:web:11239a9258d736b4956e43',
  measurementId: 'G-SYLSNJ8BR9',
};

export const app = getApps().length > 0 ? getApps()[0] : initializeApp(firebaseConfig);
const db = getFirestore(app);

export const fetchProducts = async (): Promise<Product[]> => {
  const snapshot = await getDocs(collection(db, 'products'));
  return snapshot.docs.map(doc => {
    const data = doc.data() as Record<string, unknown>;
    return mapFirestoreProduct(doc.id, data);
  });
};

const mapFirestoreProduct = (id: string, data: Record<string, unknown>): Product => {
  const brand = String(data.brand ?? 'Unknown Brand');
  const name = String(data.name ?? 'Unnamed Product');
  const priceMrpRaw = data.price_mrp ?? data.price ?? null;
  const priceValue = Number.parseFloat(String(priceMrpRaw ?? '0'));
  const priceMrp =
    typeof priceMrpRaw === 'number' || typeof priceMrpRaw === 'string' ? priceMrpRaw : null;
  const ingredientsText = String(data.ingredients ?? '');
  const ratingRaw = data.rating;
  const reviewCountRaw = data.review_count;
  const imageUrlRaw = data.image_url ?? data.image;
  const suitabilityRaw = data.suitability_score as Record<string, unknown> | undefined;
  const suitabilityScore = suitabilityRaw
    ? {
        oily: Number.isFinite(Number(suitabilityRaw.oily)) ? Number(suitabilityRaw.oily) : undefined,
        dry: Number.isFinite(Number(suitabilityRaw.dry)) ? Number(suitabilityRaw.dry) : undefined,
        sensitive: Number.isFinite(Number(suitabilityRaw.sensitive)) ? Number(suitabilityRaw.sensitive) : undefined,
        acneProne: Number.isFinite(Number(suitabilityRaw.acneProne)) ? Number(suitabilityRaw.acneProne) : undefined,
        combination: Number.isFinite(Number(suitabilityRaw.combination)) ? Number(suitabilityRaw.combination) : undefined,
      }
    : null;
  const imageUrl = imageUrlRaw ? String(imageUrlRaw) : null;

  return {
    id,
    brand,
    name,
    url: data.url ? String(data.url) : null,
    category: data.category ? String(data.category) : null,
    size: data.size ? String(data.size) : null,
    variant: data.variant ? String(data.variant) : null,
    price_mrp: priceMrp,
    rating: Number.isFinite(Number(ratingRaw)) ? Number(ratingRaw) : null,
    review_count: Number.isFinite(Number(reviewCountRaw)) ? Number(reviewCountRaw) : null,
    price: Number.isFinite(priceValue) ? priceValue : 0,
    image_url: imageUrl,
    image: imageUrl || `https://picsum.photos/seed/${encodeURIComponent(id)}/400/400`,
    suitability_score: suitabilityScore,
    bestFor: String(data.category ?? 'All Skin Types'),
    description: `${brand} ${name} designed for ${String(data.category ?? 'daily use')}.`,
    ingredients: parseIngredients(ingredientsText),
    compatibility: { oily: 50, dry: 50, sensitive: 50, acneProne: 50, combination: 50 },
    concernMatch: { acne: 50, brightening: 50, antiAging: 50, hydration: 50 },
  };
};

const parseIngredients = (ingredientsText: string): Ingredient[] => {
  if (!ingredientsText.trim()) {
    return [
      {
        name: 'Ingredients not provided',
        purpose: 'Unknown',
        description: 'No ingredient list is available for this product.',
        safety: 'Caution',
        category: 'Other',
      },
    ];
  }

  return ingredientsText
    .split(',')
    .map(ingredient => ingredient.trim())
    .filter(Boolean)
    .map(name => ({
      name,
      purpose: 'General',
      description: 'Ingredient details not yet available.',
      safety: 'Safe',
      category: 'Other',
    }));
};
