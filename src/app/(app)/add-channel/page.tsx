'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, useFieldArray } from 'react-hook-form';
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
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { useLanguage } from '@/context/language-context';
import { Info, Loader2, PlusCircle, Trash2 } from 'lucide-react';
import { handleAddChannel } from './actions';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  name: z.string().min(1, { message: 'Channel name is required.' }),
  description: z.string().optional(),
  fields: z.array(z.object({ name: z.string().min(1, { message: 'Field name is required.' }) })).optional(),
});

type FormData = z.infer<typeof formSchema>;

export default function AddChannelPage() {
  const { translations } = useLanguage();
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      description: '',
      fields: [{ name: '' }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: 'fields',
  });

  function onSubmit(data: FormData) {
    startTransition(async () => {
      const result = await handleAddChannel(data);
      if (result.success) {
        toast({
          title: 'Channel Saved',
          description: 'Your new channel has been created successfully.',
        });
        form.reset();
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

              <div>
                <FormLabel>{translations.addChannel.form.fields.label}</FormLabel>
                <div className="space-y-4 pt-2">
                  {fields.map((field, index) => (
                    <FormField
                      key={field.id}
                      control={form.control}
                      name={`fields.${index}.name`}
                      render={({ field }) => (
                        <FormItem>
                          <div className="flex items-center gap-2">
                            <FormControl>
                              <Input 
                                placeholder={`${translations.addChannel.form.fields.fieldLabel} ${index + 1}`} 
                                {...field} 
                              />
                            </FormControl>
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon"
                              onClick={() => remove(index)}
                              disabled={fields.length <= 1}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  ))}
                </div>
                 <FormDescription className="pt-2">
                      {translations.addChannel.help.field.description}
                    </FormDescription>
              </div>

              <Button
                type="button"
                variant="outline"
                onClick={() => append({ name: '' })}
                disabled={fields.length >= 8}
                className="gap-2"
              >
                <PlusCircle />
                {translations.addChannel.form.fields.addField}
              </Button>


              <Button type="submit" disabled={isPending}>
                {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {translations.addChannel.form.button}
              </Button>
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
