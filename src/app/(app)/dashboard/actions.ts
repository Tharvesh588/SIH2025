'use server';

import { getWeatherForecast, WeatherForecastInput } from '@/ai/flows/weather-forecast';

export async function handleWeatherRequest(input: WeatherForecastInput) {
    try {
        const result = await getWeatherForecast(input);
        return { success: true, data: result };
    } catch (error) {
        console.error(error);
        return { success: false, error: 'Failed to get weather forecast.' };
    }
}
