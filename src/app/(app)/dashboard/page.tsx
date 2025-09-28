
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
} from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { getTranslations } from '@/lib/get-translations';

const weatherForecast = [
  { day: 'Today', Icon: Sun, temp: '28°C' },
  { day: 'Tomorrow', Icon: Cloudy, temp: '25°C' },
  { day: 'Friday', Icon: Sun, temp: '30°C' },
  { day: 'Saturday', Icon: Cloudy, temp: '26°C' },
  { day: 'Sunday', Icon: Sun, temp: '29°C' },
];

export default async function DashboardPage() {
  const translations = await getTranslations();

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
            <CardTitle className="flex items-center gap-2">
              <Cloudy className="h-6 w-6" />
              {translations.dashboard.weather.title}
            </CardTitle>
            <CardDescription>{translations.dashboard.weather.description}</CardDescription>
          </CardHeader>
          <CardContent>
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
