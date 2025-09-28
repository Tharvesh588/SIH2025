'use server';

import { summarizeSoilAnalysis, SoilAnalysisSummaryInput } from '@/ai/flows/soil-analysis-summary';

export async function handleSoilAnalysis(input: SoilAnalysisSummaryInput) {
  try {
    const result = await summarizeSoilAnalysis(input);
    return { success: true, data: result };
  } catch (error) {
    console.error(error);
    return { success: false, error: 'Failed to analyze soil data.' };
  }
}
