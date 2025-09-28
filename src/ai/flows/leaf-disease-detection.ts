'use server';
/**
 * @fileOverview A Genkit flow for detecting diseases in plant leaves from an image.
 *
 * - diagnoseLeaf - A function that takes an image of a leaf and returns a diagnosis.
 * - DiagnoseLeafInput - The input type for the diagnoseLeaf function.
 * - DiagnoseLeafOutput - The return type for the diagnoseLeaf function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const DiagnoseLeafInputSchema = z.object({
  imageDataUri: z
    .string()
    .describe(
      "A photo of a plant leaf, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type DiagnoseLeafInput = z.infer<typeof DiagnoseLeafInputSchema>;

const DiagnoseLeafOutputSchema = z.object({
  isHealthy: z.boolean().describe('Whether the leaf appears to be healthy.'),
  disease: z.string().describe('The name of the disease detected, or "None" if healthy.'),
  description: z.string().describe('A brief description of the disease and its symptoms.'),
  treatment: z.string().describe('Suggested treatment methods for the detected disease.'),
});
export type DiagnoseLeafOutput = z.infer<typeof DiagnoseLeafOutputSchema>;

export async function diagnoseLeaf(input: DiagnoseLeafInput): Promise<DiagnoseLeafOutput> {
  return diagnoseLeafFlow(input);
}

const prompt = ai.definePrompt({
  name: 'diagnoseLeafPrompt',
  input: { schema: DiagnoseLeafInputSchema },
  output: { schema: DiagnoseLeafOutputSchema },
  prompt: `You are an expert plant pathologist. Analyze the provided image of a plant leaf and identify any diseases.

If the leaf is healthy, set isHealthy to true and the disease to "None".

If a disease is present, identify it, describe its common symptoms, and suggest potential treatment options.

Use the following image as the primary source for your diagnosis.
Image: {{media url=imageDataUri}}`,
});

const diagnoseLeafFlow = ai.defineFlow(
  {
    name: 'diagnoseLeafFlow',
    inputSchema: DiagnoseLeafInputSchema,
    outputSchema: DiagnoseLeafOutputSchema,
  },
  async input => {
    const { output } = await prompt(input);
    return output!;
  }
);
