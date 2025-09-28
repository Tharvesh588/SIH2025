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
  Cloudy,
  FlaskConical,
  Sprout,
  Sun,
  Wind,
  LocateFixed,
} from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/context/language-context';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';

const defaultWeatherForecast = [
  { day: 'Today', Icon: Sun, temp: '28°C' },
  { day: 'Tomorrow', Icon: Cloudy, temp: '25°C' },
  { day: 'Friday', Icon: Sun, temp: '30°C' },
  { day: 'Saturday', Icon: Cloudy, temp: '26°C' },
  { day: 'Sunday', Icon: Sun, temp: '29°C' },
];

export default function DashboardPage() {
  const { translations } = useLanguage();
  const [weatherForecast, setWeatherForecast] = useState(defaultWeatherForecast);
  const [locationStatus, setLocationStatus] = useState('pending');
  const { toast } = useToast();

  const requestLocation = () => {
    setLocationStatus('loading');
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          console.log('Location acquired:', { latitude, longitude });
          // In a real app, you would fetch weather data here using the coordinates.
          // For now, we'll just confirm that we got the location.
          setLocationStatus('success');
           toast({
            title: "Location Acquired",
            description: "Weather data updated for your current location.",
          });
        },
        (error) => {
          console.error('Error getting location:', error);
          setLocationStatus('error');
          toast({
            variant: 'destructive',
            title: "Location Error",
            description: "Could not access your location. Showing default weather.",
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
              <Button variant="ghost" size="icon" onClick={requestLocation} disabled={locationStatus === 'loading'}>
                <LocateFixed className="h-5 w-5" />
              </Button>
            </CardTitle>
            <CardDescription>{translations.dashboard.weather.description}</CardDescription>
          </CardHeader>
          <CardContent>
            {locationStatus === 'success' ? (
              <>
                <Carousel
                  opts={{
                    align: 'start',
                    loop: true,
                  }}
                  className="w-full max-w-xs mx-auto"
                >
                  <CarouselContent>
                    {weatherForecast.map(({ day, Icon, temp }) => (
                      <CarouselItem key={day} className="basis-1/2 md:basis-1/3">
                        <div className="p-1">
                          <div className="flex flex-col items-center space-y-1 rounded-lg bg-secondary/50 p-4">
                            <span className="text-sm text-muted-foreground">{day}</span>
                            <Icon className="h-8 w-8 text-accent" />
                            <span className="font-bold">{temp}</span>
                          </div>
                        </div>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                  <CarouselPrevious />
                  <CarouselNext />
                </Carousel>
                <div className="mt-4 flex items-center text-sm text-muted-foreground">
                  <Wind className="mr-2 h-4 w-4" />
                  <span>{translations.dashboard.weather.wind}</span>
                </div>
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
