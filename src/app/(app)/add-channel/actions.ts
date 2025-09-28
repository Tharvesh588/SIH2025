'use server';

import { z } from 'zod';

const formSchema = z.object({
  name: z.string().min(1, { message: 'Channel name is required.' }),
  description: z.string().optional(),
  fields: z.array(z.object({ name: z.string().min(1, { message: 'Field name is required.' }) })).optional(),
});

type AddChannelInput = z.infer<typeof formSchema>;

export async function handleAddChannel(input: AddChannelInput) {
  try {
    const validatedInput = formSchema.parse(input);
    // In a real application, you would save this data to a database.
    // For now, we'll just log it to the console.
    console.log('Saving channel information:', validatedInput);
    return { success: true, data: validatedInput };
  } catch (error) {
    console.error('Error saving channel:', error);
    if (error instanceof z.ZodError) {
      return { success: false, error: 'Invalid form data.' };
    }
    return { success: false, error: 'Failed to save channel.' };
  }
}
