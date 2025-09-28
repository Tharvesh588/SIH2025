'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { useState, useTransition } from 'react';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Loader2, Sprout } from 'lucide-react';
import { handleCropRecommendation } from './actions';
import { useToast } from '@/hooks/use-toast';
import { useLanguage } from '@/context/language-context';

const formSchema = z.object({
  landDescription: z.string().min(20, {
    message: 'Please provide a more detailed description (at least 20 characters).',
  }),
});

type FormData = z.infer<typeof formSchema>;

export default function CropRecommendationPage() {
  const [isPending, startTransition] = useTransition();
  const [recommendation, setRecommendation] = useState<string | null>(null);
  const { toast } = useToast();
  const { translations } = useLanguage();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      landDescription: '',
    },
  });

  function onSubmit(data: FormData) {
    startTransition(async () => {
      setRecommendation(null);
      const result = await handleCropRecommendation(data);
      if (result.success) {
        setRecommendation(result.data.cropRecommendations);
      } else {
        toast({
          variant: 'destructive',
          title: translations.toast.error,
          description: result.error,
        });
      }
    });
  }

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-3xl">{translations.cropRecommendation.title}</CardTitle>
          <CardDescription>
            {translations.cropRecommendation.description}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="landDescription"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{translations.cropRecommendation.form.landDescription.label}</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder={translations.cropRecommendation.form.landDescription.placeholder}
                        rows={6}
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      {translations.cropRecommendation.form.landDescription.description}
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isPending}>
                {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {translations.cropRecommendation.form.button}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      <div className="sticky top-20">
        <Card className="min-h-[300px]">
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2">
              <Sprout /> {translations.cropRecommendation.results.title}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {isPending && (
              <div className="flex items-center justify-center h-full">
                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
              </div>
            )}
            {recommendation && (
              <div className="prose prose-sm max-w-none text-card-foreground whitespace-pre-wrap">
                <p>{recommendation}</p>
              </div>
            )}
            {!isPending && !recommendation && (
              <div className="flex items-center justify-center h-full text-center text-muted-foreground">
                <p>{translations.cropRecommendation.results.placeholder}</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
