'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/context/language-context';
import { useState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { useRouter } from 'next/navigation';

const themeColors = [
  { name: 'Green', value: 'green', hsl: '120 60% 40%' },
  { name: 'Blue', value: 'blue', hsl: '220 80% 55%' },
  { name: 'Orange', value: 'orange', hsl: '25 95% 53%' },
  { name: 'Purple', value: 'purple', hsl: '262 80% 58%' },
  { name: 'Red', value: 'red', hsl: '0 84% 60%' },
];

export default function SettingsPage() {
  const { language, setLanguage, translations } = useLanguage();
  const { toast } = useToast();
  const router = useRouter();

  const [selectedThemeHsl, setSelectedThemeHsl] = useState<string>('');
  const [selectedLanguage, setSelectedLanguage] = useState<string>(language);

  useEffect(() => {
    const primaryColor = getComputedStyle(document.documentElement)
      .getPropertyValue('--primary')
      .trim();
    setSelectedThemeHsl(primaryColor);
    setSelectedLanguage(language);
  }, [language]);

  const handleSave = () => {
    if (selectedThemeHsl) {
      document.documentElement.style.setProperty('--primary', selectedThemeHsl);
      localStorage.setItem('themeColor', selectedThemeHsl);
    }
    setLanguage(selectedLanguage);

    toast({
      title: translations.toast.preferencesSaved.title,
      description: translations.toast.preferencesSaved.description,
    });
    
    router.refresh();
  };

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="font-headline text-3xl font-bold tracking-tight">
          {translations.settings.title}
        </h1>
        <p className="text-muted-foreground">
          {translations.settings.description}
        </p>
      </div>

      <div className="grid gap-6">
        <Card>
          <CardHeader>
            <CardTitle>{translations.settings.appearance.title}</CardTitle>
            <CardDescription>
              {translations.settings.appearance.description}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label>{translations.settings.appearance.themeColor.label}</Label>
              <div className="flex items-center gap-2 flex-wrap">
                {themeColors.map((theme) => (
                  <Button
                    key={theme.value}
                    variant="outline"
                    className={cn('flex items-center gap-2', {
                      'ring-2 ring-ring': selectedThemeHsl === theme.hsl,
                    })}
                    onClick={() => setSelectedThemeHsl(theme.hsl)}
                  >
                    <div
                      className="h-4 w-4 rounded-full border"
                      style={{ backgroundColor: `hsl(${theme.hsl})` }}
                    />
                    {theme.name}
                  </Button>
                ))}
              </div>
              <p className="text-sm text-muted-foreground pt-2">
                {translations.settings.appearance.themeColor.description}
              </p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="language-select">
                {translations.settings.appearance.language.label}
              </Label>
              <Select
                value={selectedLanguage}
                onValueChange={setSelectedLanguage}
              >
                <SelectTrigger id="language-select" className="w-[280px]">
                  <SelectValue placeholder="Select language" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="en">English</SelectItem>
                  <SelectItem value="hi">Hindi</SelectItem>
                  <SelectItem value="ta">Tamil</SelectItem>
                  <SelectItem value="te">Telugu</SelectItem>
                  <SelectItem value="es">Spanish</SelectItem>
                </SelectContent>
              </Select>
              <p className="text-sm text-muted-foreground pt-2">
                {translations.settings.appearance.language.description}
              </p>
            </div>
            <Button onClick={handleSave}>
              {translations.settings.savePreferences}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
