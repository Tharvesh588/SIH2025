import { cookies } from 'next/headers';
import translationsData from '@/lib/translations.json';

type Translations = typeof translationsData.en;

export async function getTranslations() {
  const language = cookies().get('language')?.value || 'en';
  const langKey = language as keyof typeof translationsData;
  if (translationsData[langKey]) {
    return translationsData[langKey] as Translations;
  }
  return translationsData.en;
}
