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
  translatedQuery: z
    .string()
    .describe('The original query, translated into English.'),
  cropRecommendation: z
    .string()
    .describe('The crop recommendation, translated back into the local language.'),
});
export type VoiceQueryTranslationOutput = z.infer<typeof VoiceQueryTranslationOutputSchema>;

export async function voiceQueryTranslation(
  input: VoiceQueryTranslationInput
): Promise<VoiceQueryTranslationOutput> {
  return voiceQueryTranslationFlow(input);
}

const voiceQueryTranslationPrompt = ai.definePrompt({
  name: 'voiceQueryTranslationPrompt',
  input: {schema: VoiceQueryTranslationInputSchema},
  output: {schema: VoiceQueryTranslationOutputSchema},
  prompt: `You are an agricultural expert. A user is asking for a crop recommendation in their local language. The user might type in their native script, a transliterated form (e.g., "Tanglish"), or a mix of languages.

1.  Interpret the user's query, which is in or related to '{{localLanguage}}', and translate it accurately to English.
2.  Based on the translated English query, provide a suitable crop recommendation.
3.  Translate this recommendation back into '{{localLanguage}}'.
4.  Return both the English translation of the query and the localized crop recommendation.

User Query ({{localLanguage}}): "{{voiceQuery}}"`,
});


const voiceQueryTranslationFlow = ai.defineFlow(
  {
    name: 'voiceQueryTranslationFlow',
    inputSchema: VoiceQueryTranslationInputSchema,
    outputSchema: VoiceQueryTranslationOutputSchema,
  },
  async (input) => {
    const {output} = await voiceQueryTranslationPrompt(input);
    return output!;
  }
);
