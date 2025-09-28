'use server';

import { diagnoseLeaf, DiagnoseLeafInput } from '@/ai/flows/leaf-disease-detection';

export async function handleLeafDiagnosis(input: DiagnoseLeafInput) {
  try {
    const result = await diagnoseLeaf(input);
    return { success: true, data: result };
  } catch (error) {
    console.error(error);
    return { success: false, error: 'Failed to get disease diagnosis.' };
  }
}
