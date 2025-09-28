'use server';
/**
 * @fileOverview A Genkit flow for generating a weather forecast based on geographic coordinates.
 *
 * - getWeatherForecast - A function that takes latitude and longitude and returns a 5-day weather forecast.
 * - WeatherForecastInput - The input type for the getWeatherForecast function.
 * - WeatherForecastOutput - The return type for the getWeatherForecast function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

export const WeatherForecastInputSchema = z.object({
  latitude: z.number().describe('The latitude for the forecast.'),
  longitude: z.number().describe('The longitude for the forecast.'),
});
export type WeatherForecastInput = z.infer<typeof WeatherForecastInputSchema>;

const DailyForecastSchema = z.object({
    day: z.string().describe("The day of the week for the forecast (e.g., 'Today', 'Tomorrow', 'Friday')."),
    condition: z.enum(['Sunny', 'Cloudy', 'Rainy', 'Partly Cloudy', 'Thunderstorm', 'Snowy', 'Drizzle']).describe('The general weather condition.'),
    temp: z.number().describe('The average temperature in Celsius.'),
    windSpeed: z.number().describe('The wind speed in km/h.'),
});
export type DailyForecast = z.infer<typeof DailyForecastSchema>;

export const WeatherForecastOutputSchema = z.object({
  forecast: z.array(DailyForecastSchema).length(5).describe('A 5-day weather forecast.'),
});
export type WeatherForecastOutput = z.infer<typeof WeatherForecastOutputSchema>;

export async function getWeatherForecast(input: WeatherForecastInput): Promise<WeatherForecastOutput> {
  return weatherForecastFlow(input);
}

const prompt = ai.definePrompt({
  name: 'weatherForecastPrompt',
  input: {schema: WeatherForecastInputSchema},
  output: {schema: WeatherForecastOutputSchema},
  prompt: `You are a helpful weather forecasting assistant. Generate a realistic 5-day weather forecast for the given location. The first day should be 'Today', the second 'Tomorrow', and the following days should be the corresponding day of the week.

Location:
Latitude: {{{latitude}}}
Longitude: {{{longitude}}}
`,
});

const weatherForecastFlow = ai.defineFlow(
  {
    name: 'weatherForecastFlow',
    inputSchema: WeatherForecastInputSchema,
    outputSchema: WeatherForecastOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
