'use server';

import { voiceQueryTranslation, VoiceQueryTranslationInput } from '@/ai/flows/voice-query-translation';

export async function handleVoiceQuery(input: VoiceQueryTranslationInput) {
  try {
    const result = await voiceQueryTranslation(input);
    return { success: true, data: result };
  } catch (error) {
    console.error(error);
    return { success: false, error: 'Failed to process your query.' };
  }
}
