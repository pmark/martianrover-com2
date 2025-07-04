'use server';

import { z } from 'zod';
import { analyzeInquiry } from '@/ai/flows/analyze-inquiry';

const contactSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Invalid email address."),
  message: z.string().trim().min(10, "Message must be at least 10 characters."),
});

export type State = {
  status: 'idle' | 'success' | 'error';
  message: string;
  suggestions?: string[];
  errors?: {
    name?: string[];
    email?: string[];
    message?: string[];
  };
}

export async function handleInquiry(prevState: State, formData: FormData): Promise<State> {
  const validatedFields = contactSchema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    message: formData.get('message'),
  });

  if (!validatedFields.success) {
    const fieldErrors = validatedFields.error.flatten().fieldErrors;
    return {
      status: 'error',
      message: 'Invalid form data. Please correct the errors and try again.',
      errors: fieldErrors,
    };
  }
  
  try {
    const { message } = validatedFields.data;
    const analysis = await analyzeInquiry({ inquiryText: message });
    
    return {
      status: 'success',
      message: 'Thank you for your inquiry! Here are some AI-powered suggestions based on your message:',
      suggestions: analysis.improvementSuggestions,
    };
  } catch (error) {
    console.error('Error analyzing inquiry:', error);
    return {
      status: 'error',
      message: 'An unexpected error occurred while analyzing your inquiry. Please try again later.',
    };
  }
}
