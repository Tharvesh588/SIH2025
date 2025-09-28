'use client';

import { useLanguage } from '@/context/language-context';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function ProfilePage() {
  const { translations } = useLanguage();

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="font-headline text-3xl font-bold tracking-tight">
          {translations.userNav.profile}
        </h1>
        <p className="text-muted-foreground">
          {translations.profile.description}
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>{translations.profile.title}</CardTitle>
        </CardHeader>
        <CardContent>
          <p>{translations.profile.content}</p>
        </CardContent>
      </Card>
    </div>
  );
}
