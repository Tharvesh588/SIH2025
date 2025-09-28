'use server';

/**
 * @fileOverview Translates a voice query from a local language to English,
 *  and then translates the crop recommendation from English back to the local language.
 *
 * - voiceQueryTranslation - A function that handles the voice query translation process.
 * - VoiceQueryTranslationInput - The input type for the voiceQueryTranslation function.
 * - VoiceQueryTranslationOutput - The return type for the voiceQueryTranslation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const VoiceQueryTranslationInputSchema = z.object({
  voiceQuery: z.string().describe('The voice query in the local language.'),
  localLanguage: z.string().describe('The local language of the voice query.'),
});
export type VoiceQueryTranslationInput = z.infer<typeof VoiceQueryTranslationInputSchema>;

const VoiceQueryTranslationOutputSchema = z.object({
  translatedQuery: z.string().describe('The translated query in English.'),
  cropRecommendation: z.string().describe('The crop recommendation in the local language.'),
});
export type VoiceQueryTranslationOutput = z.infer<typeof VoiceQueryTranslationOutputSchema>;

export async function voiceQueryTranslation(input: VoiceQueryTranslationInput): Promise<VoiceQueryTranslationOutput> {
  return voiceQueryTranslationFlow(input);
}

const translationPrompt = ai.definePrompt({
  name: 'translationPrompt',
  input: {schema: VoiceQueryTranslationInputSchema},
  output: {schema: z.object({translatedQuery: z.string()})},
  prompt: `Translate the following query from {{localLanguage}} to English:\n\n{{voiceQuery}}`,
});

const cropRecommendationPrompt = ai.definePrompt({
  name: 'cropRecommendationPrompt',
  input: {schema: z.object({translatedQuery: z.string()})},
  output: {schema: z.object({cropRecommendation: z.string()})},
  prompt: `Based on the following query: {{translatedQuery}}, recommend a suitable crop.`,
});

const backTranslationPrompt = ai.definePrompt({
  name: 'backTranslationPrompt',
  input: {
    schema: z.object({
      cropRecommendation: z.string(),
      localLanguage: z.string(),
    }),
  },
  output: {schema: z.object({cropRecommendation: z.string()})},
  prompt: `Translate the following crop recommendation from English to {{localLanguage}}:\n\n{{cropRecommendation}}`,
});

const voiceQueryTranslationFlow = ai.defineFlow(
  {
    name: 'voiceQueryTranslationFlow',
    inputSchema: VoiceQueryTranslationInputSchema,
    outputSchema: VoiceQueryTranslationOutputSchema,
  },
  async input => {
    const {
      output: {translatedQuery},
    } = await translationPrompt(input);

    const {
      output: {cropRecommendation},
    } = await cropRecommendationPrompt({translatedQuery});

    const {
      output: {cropRecommendation: localizedRecommendation},
    } = await backTranslationPrompt({
      cropRecommendation,
      localLanguage: input.localLanguage,
    });

    return {translatedQuery, cropRecommendation: localizedRecommendation!};
  }
);
