'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { TrendingDown, TrendingUp, Minus } from 'lucide-react';
import { PriceChart } from './_components/price-chart';
import { useLanguage } from '@/context/language-context';

const marketData = [
  { crop: 'Wheat', price: '$250/ton', trend: 'up', trend_value: '+2.5%' },
  { crop: 'Corn', price: '$180/ton', trend: 'stable', trend_value: '-0.2%' },
  { crop: 'Soybeans', price: '$450/ton', trend: 'down', trend_value: '-1.8%' },
  { crop: 'Rice', price: '$500/ton', trend: 'up', trend_value: '+3.1%' },
  { crop: 'Barley', price: '$160/ton', trend: 'stable', trend_value: '+0.5%' },
  { crop: 'Tomatoes', price: '$1200/ton', trend: 'up', trend_value: '+5.7%' },
  { crop: 'Potatoes', price: '$300/ton', trend: 'down', trend_value: '-2.2%' },
];

const TrendIcon = ({ trend }: { trend: string }) => {
  if (trend === 'up') return <TrendingUp className="h-4 w-4 text-primary" />;
  if (trend === 'down') return <TrendingDown className="h-4 w-4 text-destructive" />;
  return <Minus className="h-4 w-4 text-muted-foreground" />;
};

export default function MarketAnalysisPage() {
  const { translations } = useLanguage();

  const translatedMarketData = marketData.map(item => ({
    ...item,
    crop: translations.marketAnalysis.crops[item.crop.toLowerCase() as keyof typeof translations.marketAnalysis.crops] || item.crop,
  }));

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="font-headline text-3xl font-bold tracking-tight">
          {translations.marketAnalysis.title}
        </h1>
        <p className="text-muted-foreground">
          {translations.marketAnalysis.description}
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>{translations.marketAnalysis.prices.title}</CardTitle>
            <CardDescription>
              {translations.marketAnalysis.prices.description}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{translations.marketAnalysis.prices.table.crop}</TableHead>
                  <TableHead>{translations.marketAnalysis.prices.table.price}</TableHead>
                  <TableHead className="text-right">{translations.marketAnalysis.prices.table.trend}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {translatedMarketData.map((item) => (
                  <TableRow key={item.crop}>
                    <TableCell className="font-medium">{item.crop}</TableCell>
                    <TableCell>{item.price}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <TrendIcon trend={item.trend} />
                        <span
                          className={
                            item.trend === 'up'
                              ? 'text-primary'
                              : item.trend === 'down'
                              ? 'text-destructive'
                              : 'text-muted-foreground'
                          }
                        >
                          {item.trend_value}
                        </span>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>{translations.marketAnalysis.history.title}</CardTitle>
            <CardDescription>{translations.marketAnalysis.history.description}</CardDescription>
          </CardHeader>
          <CardContent>
            <PriceChart />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
