'use server';
/**
 * @fileOverview This file defines a Genkit flow for recommending crops based on a simple description of land and resources.
 *
 * - recommendCrops - A function that takes a land description and returns crop recommendations.
 * - RecommendCropsInput - The input type for the recommendCrops function.
 * - RecommendCropsOutput - The return type for the recommendCrops function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecommendCropsInputSchema = z.object({
  landDescription: z
    .string()
    .describe(
      'A simple description of your land, including soil type, climate, water availability, and other relevant factors.'
    ),
});
export type RecommendCropsInput = z.infer<typeof RecommendCropsInputSchema>;

const RecommendCropsOutputSchema = z.object({
  cropRecommendations: z
    .string()
    .describe(
      'A list of recommended crops suitable for the given land description, along with estimated yield and profit margins.'
    ),
});
export type RecommendCropsOutput = z.infer<typeof RecommendCropsOutputSchema>;

export async function recommendCrops(input: RecommendCropsInput): Promise<RecommendCropsOutput> {
  return recommendCropsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recommendCropsPrompt',
  input: {schema: RecommendCropsInputSchema},
  output: {schema: RecommendCropsOutputSchema},
  prompt: `You are an expert agricultural advisor. Based on the following description of land and resources, recommend suitable crops, including estimated yield and profit margins.

Land Description: {{{landDescription}}}
`,
});

const recommendCropsFlow = ai.defineFlow(
  {
    name: 'recommendCropsFlow',
    inputSchema: RecommendCropsInputSchema,
    outputSchema: RecommendCropsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
