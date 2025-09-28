import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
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
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Dashboard',
};

const weatherForecast = [
  { day: 'Today', Icon: Sun, temp: '28°C' },
  { day: 'Tomorrow', Icon: Cloudy, temp: '25°C' },
  { day: 'Friday', Icon: Sun, temp: '30°C' },
];

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="font-headline text-3xl font-bold tracking-tight">
          Welcome back, Farmer!
        </h1>
        <p className="text-muted-foreground">
          Here's an overview of your farm's status and opportunities.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Cloudy className="h-6 w-6" />
              Weather Forecast
            </CardTitle>
            <CardDescription>Next 3 days forecast</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex justify-between space-x-4">
              {weatherForecast.map(({ day, Icon, temp }) => (
                <div
                  key={day}
                  className="flex flex-col items-center space-y-1 rounded-lg bg-secondary/50 p-4 flex-1"
                >
                  <span className="text-sm text-muted-foreground">{day}</span>
                  <Icon className="h-8 w-8 text-accent" />
                  <span className="font-bold">{temp}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 flex items-center text-sm text-muted-foreground">
              <Wind className="mr-2 h-4 w-4" />
              <span>Wind: 12 km/h</span>
            </div>
          </CardContent>
        </Card>

        <Card className="flex flex-col">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sprout className="h-6 w-6" />
              Smart Crop Recommendations
            </CardTitle>
            <CardDescription>
              Get AI-powered suggestions for your next planting season.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex-grow flex flex-col justify-center items-start">
            <p className="mb-4">
              Find the perfect crops based on your soil, local weather, and
              market demand to maximize your yield and profits.
            </p>
            <Button asChild>
              <Link href="/crop-recommendation">
                Get Recommendations <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FlaskConical className="h-6 w-6" />
              Latest Soil Analysis
            </CardTitle>
            <CardDescription>Summary from your last soil sample.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span>pH Level:</span>
                <span className="font-semibold">6.8 (Optimal)</span>
              </div>
              <div className="flex justify-between">
                <span>Nitrogen:</span>
                <span className="font-semibold">High</span>
              </div>
              <div className="flex justify-between">
                <span>Organic Matter:</span>
                <span className="font-semibold">2.5% (Good)</span>
              </div>
            </div>
            <Button variant="outline" size="sm" className="mt-4 w-full" asChild>
              <Link href="/soil-analysis">View Full Report</Link>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AreaChart className="h-6 w-6" />
              Market Trends
            </CardTitle>
            <CardDescription>Current demand for key crops.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span>Wheat:</span>
                <span className="font-semibold text-primary">High Demand</span>
              </div>
              <div className="flex justify-between">
                <span>Corn:</span>
                <span className="font-semibold text-amber-600">
                  Stable
                </span>
              </div>
              <div className="flex justify-between">
                <span>Soybeans:</span>
                 <span className="font-semibold text-destructive">Low Demand</span>
              </div>
            </div>
            <Button variant="outline" size="sm" className="mt-4 w-full" asChild>
              <Link href="/market-analysis">Explore Market</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
