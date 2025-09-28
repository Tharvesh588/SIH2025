'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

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
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { useLanguage } from '@/context/language-context';
import { Info } from 'lucide-react';

const formSchema = z.object({
  name: z.string().min(1, { message: 'Channel name is required.' }),
  description: z.string().optional(),
  field1: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

export default function AddChannelPage() {
  const { translations } = useLanguage();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      description: '',
      field1: '',
    },
  });

  function onSubmit(data: FormData) {
    console.log(data);
    // Handle form submission
  }

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="font-headline text-3xl font-bold tracking-tight">
          {translations.addChannel.title}
        </h1>
        <p className="text-muted-foreground">
          {translations.addChannel.description}
        </p>
      </div>

      <Card>
        <CardContent className="pt-6">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{translations.addChannel.form.name.label}</FormLabel>
                    <FormControl>
                      <Input placeholder={translations.addChannel.form.name.placeholder} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{translations.addChannel.form.description.label}</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder={translations.addChannel.form.description.placeholder}
                        rows={4}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="field1"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{`${translations.addChannel.form.fields.fieldLabel} 1`}</FormLabel>
                    <FormControl>
                      <Input placeholder={`${translations.addChannel.form.fields.fieldLabel} 1`} {...field} />
                    </FormControl>
                    <FormDescription>
                      {translations.addChannel.help.field.description}
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button type="submit">{translations.addChannel.form.button}</Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      <Accordion type="single" collapsible>
        <AccordionItem value="item-1">
          <AccordionTrigger>
            <div className="flex items-center gap-2">
              <Info className="h-5 w-5" />
              <span className="font-semibold">{translations.addChannel.help.title}</span>
            </div>
          </AccordionTrigger>
          <AccordionContent className="prose prose-sm max-w-none text-muted-foreground space-y-2">
            <p>{translations.addChannel.help.description}</p>
            <ul className="list-disc pl-5">
              <li><strong>{translations.addChannel.help.channelName.label}:</strong> {translations.addChannel.help.channelName.description}</li>
              <li><strong>{translations.addChannel.help.descriptionLabel.label}:</strong> {translations.addChannel.help.descriptionLabel.description}</li>
              <li><strong>{translations.addChannel.help.field.label}:</strong> {translations.addChannel.help.field.description}</li>
            </ul>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
