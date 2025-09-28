'use client';

import { useLanguage } from '@/context/language-context';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function BillingPage() {
  const { translations } = useLanguage();

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="font-headline text-3xl font-bold tracking-tight">
          {translations.userNav.billing}
        </h1>
        <p className="text-muted-foreground">
          {translations.billing.description}
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>{translations.billing.title}</CardTitle>
        </CardHeader>
        <CardContent>
          <p>{translations.billing.content}</p>
        </CardContent>
      </Card>
    </div>
  );
}
