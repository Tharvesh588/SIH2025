'use server';

/**
 * @fileOverview Summarizes soil analysis data in plain language for farmers.
 *
 * - summarizeSoilAnalysis - A function that summarizes soil analysis data.
 * - SoilAnalysisSummaryInput - The input type for the summarizeSoilAnalysis function.
 * - SoilAnalysisSummaryOutput - The return type for the summarizeSoilAnalysis function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SoilAnalysisSummaryInputSchema = z.object({
  ph: z.number().describe('The pH level of the soil.'),
  moisture: z.number().describe('The moisture content of the soil (%).'),
  nitrogen: z.number().describe('The nitrogen content of the soil (ppm).'),
  phosphorus: z.number().describe('The phosphorus content of the soil (ppm).'),
  potassium: z.number().describe('The potassium content of the soil (ppm).'),
  organicMatter: z.number().describe('The organic matter content of the soil (%).'),
});
export type SoilAnalysisSummaryInput = z.infer<typeof SoilAnalysisSummaryInputSchema>;

const SoilAnalysisSummaryOutputSchema = z.object({
  summary: z.string().describe('A plain language summary of the soil analysis data.'),
});
export type SoilAnalysisSummaryOutput = z.infer<typeof SoilAnalysisSummaryOutputSchema>;

export async function summarizeSoilAnalysis(input: SoilAnalysisSummaryInput): Promise<SoilAnalysisSummaryOutput> {
  return summarizeSoilAnalysisFlow(input);
}

const prompt = ai.definePrompt({
  name: 'soilAnalysisSummaryPrompt',
  input: {schema: SoilAnalysisSummaryInputSchema},
  output: {schema: SoilAnalysisSummaryOutputSchema},
  prompt: `You are an expert agricultural advisor.  You will receive soil analysis data and provide a plain language summary to a farmer, highlighting key information relevant to crop selection.  Focus on making the information understandable and actionable, avoiding technical jargon.

Soil Analysis Data:
- pH: {{{ph}}}
- Moisture: {{{moisture}}}%
- Nitrogen: {{{nitrogen}}} ppm
- Phosphorus: {{{phosphorus}}} ppm
- Potassium: {{{potassium}}} ppm
- Organic Matter: {{{organicMatter}}}%

Summary:`,
});

const summarizeSoilAnalysisFlow = ai.defineFlow(
  {
    name: 'summarizeSoilAnalysisFlow',
    inputSchema: SoilAnalysisSummaryInputSchema,
    outputSchema: SoilAnalysisSummaryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
