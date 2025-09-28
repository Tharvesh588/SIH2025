'use server';

import { recommendCrops, RecommendCropsInput } from '@/ai/flows/smart-crop-recommendation';

export async function handleCropRecommendation(input: RecommendCropsInput) {
  try {
    const result = await recommendCrops(input);
    return { success: true, data: result };
  } catch (error) {
    console.error(error);
    return { success: false, error: 'Failed to get crop recommendations.' };
  }
}
