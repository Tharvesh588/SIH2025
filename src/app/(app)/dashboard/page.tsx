'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import {
  AreaChart,
  ArrowRight,
  Cloud,
  Cloudy,
  FlaskConical,
  Sprout,
  Sun,
  Wind,
  LocateFixed,
  Loader2,
  CloudRain,
  CloudLightning,
  CloudSnow,
  CloudDrizzle,
} from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/context/language-context';
import { useState, useTransition } from 'react';
import { useToast } from '@/hooks/use-toast';

interface DailyForecast {
  day: string;
  condition: string;
  temp: number;
  windSpeed?: number;
}

const weatherCodeToCondition: { [key: number]: string } = {
    0: 'Sunny',
    1: 'Sunny', 
    2: 'Partly Cloudy',
    3: 'Cloudy',
    45: 'Cloudy', 
    48: 'Cloudy', 
    51: 'Drizzle',
    53: 'Drizzle',
    55: 'Drizzle',
    56: 'Drizzle',
    57: 'Drizzle',
    61: 'Rainy',
    63: 'Rainy',
    65: 'Rainy',
    66: 'Rainy',
    67: 'Rainy',
    71: 'Snowy',
    73: 'Snowy',
    75: 'Snowy',
    77: 'Snowy',
    80: 'Rainy',
    81: 'Rainy',
    82: 'Thunderstorm',
    85: 'Snowy',
    86: 'Snowy',
    95: 'Thunderstorm',
    96: 'Thunderstorm',
    99: 'Thunderstorm',
};

const weatherIconMap: { [key: string]: React.ElementType } = {
  Sunny: Sun,
  Cloudy: Cloudy,
  Rainy: CloudRain,
  'Partly Cloudy': Cloud,
  Thunderstorm: CloudLightning,
  Snowy: CloudSnow,
  Drizzle: CloudDrizzle,
  Default: Sun,
};

async function fetchWeather(lat: number, lon: number) {
  const url = new URL('https://api.open-meteo.com/v1/forecast');
  url.searchParams.set('latitude', lat.toString());
  url.searchParams.set('longitude', lon.toString());
  url.searchParams.set('current_weather', 'true');
  url.searchParams.set('daily', 'weathercode,temperature_2m_max,temperature_2m_min');
  url.searchParams.set('timezone', 'auto');
  url.searchParams.set('forecast_days', '5');

  const res = await fetch(url.toString());
  if (!res.ok) {
    throw new Error('Weather API returned status ' + res.status);
  }
  return await res.json();
}

export default function DashboardPage() {
  const { translations } = useLanguage();
  const [weatherForecast, setWeatherForecast] = useState<DailyForecast[] | null>(null);
  const [locationStatus, setLocationStatus] = useState('pending');
  const [isWeatherPending, startWeatherTransition] = useTransition();
  const { toast } = useToast();

  const requestLocation = () => {
    setLocationStatus('loading');
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setLocationStatus('success');
          toast({
            title: "Location Acquired",
            description: "Fetching weather data for your current location.",
          });
          startWeatherTransition(async () => {
             try {
              const result = await fetchWeather(latitude, longitude);
              const forecast: DailyForecast[] = result.daily.time.map((t: string, i: number) => {
                const date = new Date(t);
                let dayLabel = date.toLocaleDateString(undefined, { weekday: 'short' });
                if (i === 0) dayLabel = 'Today';
                if (i === 1) dayLabel = 'Tmw';

                return {
                  day: dayLabel,
                  condition: weatherCodeToCondition[result.daily.weathercode[i] as number] || 'Sunny',
                  temp: Math.round((result.daily.temperature_2m_max[i] + result.daily.temperature_2m_min[i]) / 2),
                };
              });

              if (result.current_weather) {
                forecast[0].windSpeed = result.current_weather.windspeed;
              }

              setWeatherForecast(forecast);
            } catch (error) {
              console.error(error);
              toast({
                variant: 'destructive',
                title: "Weather Error",
                description: 'Failed to fetch weather forecast.',
              });
              setLocationStatus('error');
            }
          });
        },
        (error) => {
          console.error('Error getting location:', error);
          setLocationStatus('error');
          toast({
            variant: 'destructive',
            title: "Location Error",
            description: "Could not access your location. Please enable location permissions in your browser settings.",
          });
        }
      );
    } else {
      setLocationStatus('error');
      toast({
        variant: 'destructive',
        title: "Location Not Supported",
        description: "Geolocation is not supported by your browser.",
      });
    }
  };


  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="font-headline text-3xl font-bold tracking-tight">
          {translations.dashboard.welcome}
        </h1>
        <p className="text-muted-foreground">
          {translations.dashboard.description}
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
               <div className="flex items-center gap-2">
                <Cloudy className="h-6 w-6" />
                {translations.dashboard.weather.title}
              </div>
              <Button variant="ghost" size="icon" onClick={requestLocation} disabled={locationStatus === 'loading' || isWeatherPending}>
                <LocateFixed className="h-5 w-5" />
              </Button>
            </CardTitle>
            <CardDescription>{translations.dashboard.weather.description}</CardDescription>
          </CardHeader>
          <CardContent>
            {isWeatherPending ? (
              <div className="flex flex-col items-center justify-center text-center text-muted-foreground h-full p-4">
                <Loader2 className="h-8 w-8 animate-spin mb-2" />
                <p>Fetching weather data...</p>
              </div>
            ) : weatherForecast ? (
              <>
                <Carousel
                  opts={{
                    align: 'start',
                    loop: false,
                  }}
                  className="w-full max-w-xs mx-auto"
                >
                  <CarouselContent>
                    {weatherForecast.map(({ day, condition, temp }) => {
                       const Icon = weatherIconMap[condition] || weatherIconMap.Default;
                       return (
                         <CarouselItem key={day} className="basis-1/2 md:basis-1/3">
                           <div className="p-1">
                             <div className="flex flex-col items-center space-y-1 rounded-lg bg-secondary/50 p-4">
                               <span className="text-sm text-muted-foreground">{day}</span>
                               <Icon className="h-8 w-8 text-accent" />
                               <span className="font-bold">{temp}°C</span>
                             </div>
                           </div>
                         </CarouselItem>
                       );
                    })}
                  </CarouselContent>
                  <CarouselPrevious />
                  <CarouselNext />
                </Carousel>
                {weatherForecast[0]?.windSpeed &&
                  <div className="mt-4 flex items-center text-sm text-muted-foreground">
                    <Wind className="mr-2 h-4 w-4" />
                    <span>Wind: {weatherForecast[0].windSpeed} km/h</span>
                  </div>
                }
              </>
            ) : (
               <div className="flex flex-col items-center justify-center text-center text-muted-foreground h-full p-4">
                  <p className="mb-4">Please allow location access to view the weather forecast.</p>
                  <Button onClick={requestLocation} disabled={locationStatus === 'loading'}>
                    {locationStatus === 'loading' ? 'Loading...' : 'Allow Location'}
                  </Button>
                </div>
            )}
          </CardContent>
        </Card>

        <Card className="flex flex-col">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sprout className="h-6 w-6" />
              {translations.dashboard.cropRec.title}
            </CardTitle>
            <CardDescription>
              {translations.dashboard.cropRec.description}
            </CardDescription>
          </CardHeader>
          <CardContent className="flex-grow flex flex-col justify-center items-start">
            <p className="mb-4">
              {translations.dashboard.cropRec.body}
            </p>
            <Button asChild>
              <Link href="/crop-recommendation">
                {translations.dashboard.cropRec.button} <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FlaskConical className="h-6 w-6" />
              {translations.dashboard.soilAnalysis.title}
            </CardTitle>
            <CardDescription>{translations.dashboard.soilAnalysis.description}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span>{translations.dashboard.soilAnalysis.phLevel}:</span>
                <span className="font-semibold">6.8 ({translations.dashboard.soilAnalysis.optimal})</span>
              </div>
              <div className="flex justify-between">
                <span>{translations.dashboard.soilAnalysis.nitrogen}:</span>
                <span className="font-semibold">{translations.dashboard.soilAnalysis.high}</span>
              </div>
              <div className="flex justify-between">
                <span>{translations.dashboard.soilAnalysis.organicMatter}:</span>
                <span className="font-semibold">2.5% ({translations.dashboard.soilAnalysis.good})</span>
              </div>
            </div>
            <Button variant="outline" size="sm" className="mt-4 w-full" asChild>
              <Link href="/soil-analysis">{translations.dashboard.soilAnalysis.button}</Link>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AreaChart className="h-6 w-6" />
              {translations.dashboard.marketTrends.title}
            </CardTitle>
            <CardDescription>{translations.dashboard.marketTrends.description}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span>{translations.dashboard.marketTrends.wheat}:</span>
                <span className="font-semibold text-primary">{translations.dashboard.marketTrends.highDemand}</span>
              </div>
              <div className="flex justify-between">
                <span>{translations.dashboard.marketTrends.corn}:</span>
                <span className="font-semibold text-amber-600">
                  {translations.dashboard.marketTrends.stable}
                </span>
              </div>
              <div className="flex justify-between">
                <span>{translations.dashboard.marketTrends.soybeans}:</span>
                 <span className="font-semibold text-destructive">{translations.dashboard.marketTrends.lowDemand}</span>
              </div>
            </div>
            <Button variant="outline" size="sm" className="mt-4 w-full" asChild>
              <Link href="/market-analysis">{translations.dashboard.marketTrends.button}</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
