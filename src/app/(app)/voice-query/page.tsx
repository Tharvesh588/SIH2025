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
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Loader2, Mic, Languages, Sparkles } from 'lucide-react';
import { handleVoiceQuery } from './actions';
import { useToast } from '@/hooks/use-toast';
import type { VoiceQueryTranslationOutput } from '@/ai/flows/voice-query-translation';
import { useLanguage } from '@/context/language-context';

const formSchema = z.object({
  voiceQuery: z.string().min(10, {
    message: 'Please provide a query (at least 10 characters).',
  }),
  localLanguage: z.string().nonempty({
    message: 'Please select a language.',
  }),
});

type FormData = z.infer<typeof formSchema>;

export default function VoiceQueryPage() {
  const [isPending, startTransition] = useTransition();
  const [result, setResult] = useState<VoiceQueryTranslationOutput | null>(null);
  const { toast } = useToast();
  const { translations } = useLanguage();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      voiceQuery: '',
      localLanguage: 'Hindi',
    },
  });

  function onSubmit(data: FormData) {
    startTransition(async () => {
      setResult(null);
      const response = await handleVoiceQuery(data);
      if (response.success) {
        setResult(response.data);
      } else {
        toast({
          variant: 'destructive',
          title: translations.toast.error,
          description: response.error,
        });
      }
    });
  }

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-3xl">{translations.voiceQuery.title}</CardTitle>
          <CardDescription>
            {translations.voiceQuery.description}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="localLanguage"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{translations.voiceQuery.form.language.label}</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder={translations.voiceQuery.form.language.placeholder} />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="English">English</SelectItem>
                        <SelectItem value="Hindi">Hindi</SelectItem>
                        <SelectItem value="Santali">Santali (Jharkhand)</SelectItem>
                        <SelectItem value="Tamil">Tamil</SelectItem>
                        <SelectItem value="Telugu">Telugu</SelectItem>
                        <SelectItem value="Malayalam">Malayalam</SelectItem>
                        <SelectItem value="Kannada">Kannada</SelectItem>
                        <SelectItem value="Assamese">Assamese</SelectItem>
                        <SelectItem value="Bengali">Bengali</SelectItem>
                        <SelectItem value="Bodo">Bodo</SelectItem>
                        <SelectItem value="Dogri">Dogri</SelectItem>
                        <SelectItem value="Gujarati">Gujarati</SelectItem>
                        <SelectItem value="Kashmiri">Kashmiri</SelectItem>
                        <SelectItem value="Konkani">Konkani</SelectItem>
                        <SelectItem value="Maithili">Maithili</SelectItem>
                        <SelectItem value="Manipuri">Manipuri</SelectItem>
                        <SelectItem value="Marathi">Marathi</SelectItem>
                        <SelectItem value="Nepali">Nepali</SelectItem>
                        <SelectItem value="Odia">Odia</SelectItem>
                        <SelectItem value="Punjabi">Punjabi</SelectItem>
                        <SelectItem value="Sanskrit">Sanskrit</SelectItem>
                        <SelectItem value="Sindhi">Sindhi</SelectItem>
                        <SelectItem value="Urdu">Urdu</SelectItem>
                        <SelectItem value="Arabic">Arabic</SelectItem>
                        <SelectItem value="French">French</SelectItem>
                        <SelectItem value="German">German</SelectItem>
                        <SelectItem value="Indonesian">Indonesian</SelectItem>
                        <SelectItem value="Japanese">Japanese</SelectItem>
                        <SelectItem value="Mandarin">Mandarin</SelectItem>
                        <SelectItem value="Portuguese">Portuguese</SelectItem>
                        <SelectItem value="Russian">Russian</SelectItem>
                        <SelectItem value="Spanish">Spanish</SelectItem>
                        <SelectItem value="Swahili">Swahili</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="voiceQuery"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{translations.voiceQuery.form.question.label}</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Input placeholder={translations.voiceQuery.form.question.placeholder} {...field} />
                        <Mic className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      </div>
                    </FormControl>
                    <FormDescription>
                      {translations.voiceQuery.form.question.description}
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isPending}>
                {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {translations.voiceQuery.form.button}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      <div className="sticky top-20">
        <Card className="min-h-[300px]">
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2">
              <Sparkles /> {translations.voiceQuery.results.title}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {isPending && (
              <div className="flex items-center justify-center h-full">
                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
              </div>
            )}
            {result && (
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-lg flex items-center gap-2"><Languages/> {translations.voiceQuery.results.translation.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    {translations.voiceQuery.results.translation.description}
                  </p>
                  <blockquote className="mt-2 border-l-2 pl-4 italic">
                    {result.translatedQuery}
                  </blockquote>
                </div>
                 <div>
                  <h3 className="font-semibold text-lg flex items-center gap-2"><Sparkles className="text-primary" /> {translations.voiceQuery.results.recommendation.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    {translations.voiceQuery.results.recommendation.description}
                  </p>
                  <blockquote className="mt-2 border-l-2 pl-4 italic">
                    {result.cropRecommendation}
                  </blockquote>
                </div>
              </div>
            )}
            {!isPending && !result && (
              <div className="flex items-center justify-center h-full text-center text-muted-foreground">
                <p>{translations.voiceQuery.results.placeholder}</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
