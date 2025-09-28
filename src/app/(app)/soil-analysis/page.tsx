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
import { Slider } from '@/components/ui/slider';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Loader2, TestTube2 } from 'lucide-react';
import { handleSoilAnalysis } from './actions';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  ph: z.number().min(0).max(14),
  moisture: z.number().min(0).max(100),
  nitrogen: z.number().min(0).max(200),
  phosphorus: z.number().min(0).max(100),
  potassium: z.number().min(0).max(200),
  organicMatter: z.number().min(0).max(10),
});

type FormData = z.infer<typeof formSchema>;

export default function SoilAnalysisPage() {
  const [isPending, startTransition] = useTransition();
  const [summary, setSummary] = useState<string | null>(null);
  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      ph: 6.5,
      moisture: 45,
      nitrogen: 80,
      phosphorus: 50,
      potassium: 100,
      organicMatter: 3,
    },
  });

  function onSubmit(data: FormData) {
    startTransition(async () => {
      setSummary(null);
      const result = await handleSoilAnalysis(data);
      if (result.success) {
        setSummary(result.data.summary);
      } else {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: result.error,
        });
      }
    });
  }

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-3xl">Soil Analysis</CardTitle>
          <CardDescription>
            Input your soil data to get a plain language summary and recommendations.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="ph"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>pH Level ({field.value.toFixed(1)})</FormLabel>
                    <FormControl>
                      <Slider
                        min={0}
                        max={14}
                        step={0.1}
                        value={[field.value]}
                        onValueChange={(vals) => field.onChange(vals[0])}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="moisture"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Moisture ({field.value}%)</FormLabel>
                    <FormControl>
                      <Slider
                        min={0}
                        max={100}
                        step={1}
                        value={[field.value]}
                        onValueChange={(vals) => field.onChange(vals[0])}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="nitrogen"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nitrogen ({field.value} ppm)</FormLabel>
                    <FormControl>
                      <Slider
                        min={0}
                        max={200}
                        step={1}
                        value={[field.value]}
                        onValueChange={(vals) => field.onChange(vals[0])}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="phosphorus"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Phosphorus ({field.value} ppm)</FormLabel>
                    <FormControl>
                      <Slider
                        min={0}
                        max={100}
                        step={1}
                        value={[field.value]}
                        onValueChange={(vals) => field.onChange(vals[0])}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="potassium"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Potassium ({field.value} ppm)</FormLabel>
                    <FormControl>
                      <Slider
                        min={0}
                        max={200}
                        step={1}
                        value={[field.value]}
                        onValueChange={(vals) => field.onChange(vals[0])}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="organicMatter"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Organic Matter ({field.value.toFixed(1)}%)</FormLabel>
                    <FormControl>
                      <Slider
                        min={0}
                        max={10}
                        step={0.1}
                        value={[field.value]}
                        onValueChange={(vals) => field.onChange(vals[0])}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isPending}>
                {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Analyze Soil
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      <div className="sticky top-20">
        <Card className="min-h-[300px]">
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2">
              <TestTube2 /> Analysis Summary
            </CardTitle>
          </CardHeader>
          <CardContent>
            {isPending && (
              <div className="flex items-center justify-center h-full">
                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
              </div>
            )}
            {summary && (
              <div className="prose prose-sm max-w-none text-card-foreground">
                <p>{summary}</p>
              </div>
            )}
            {!isPending && !summary && (
              <div className="flex items-center justify-center h-full text-center text-muted-foreground">
                <p>Your soil analysis summary will appear here.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
