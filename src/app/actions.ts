'use server';

import { z } from 'zod';
import { analyzeInquiry } from '@/ai/flows/analyze-inquiry';
// import { Resend } from 'resend';

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Invalid email address."),
  message: z.string().trim().min(10, "Message must be at least 10 characters."),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export type State = {
  status: 'idle' | 'success' | 'error';
  message: string;
  suggestions?: string[];
}

export async function handleInquiry(data: ContactFormValues): Promise<State> {
  const validatedFields = contactSchema.safeParse(data);

  if (!validatedFields.success) {
    // This case should not be reached if client-side validation is active.
    return {
      status: 'error',
      message: 'Invalid form data. Please correct the errors and try again.',
    };
  }
  
  try {
    const { name, email, message } = validatedFields.data;
    const analysis = await analyzeInquiry({ inquiryText: message });
    
    // --- Uncomment the code below to enable email notifications ---
    // if (process.env.RESEND_API_KEY) {
    //   const resend = new Resend(process.env.RESEND_API_KEY);
    //   await resend.emails.send({
    //     from: 'onboarding@resend.dev', // Replace with your sending email
    //     to: 'your-email@example.com', // Replace with your destination email
    //     subject: 'New Inquiry from MartianRover Site',
    //     html: `<p><strong>Name:</strong> ${name}</p>
    //            <p><strong>Email:</strong> ${email}</p>
    //            <p><strong>Message:</strong></p>
    //            <p>${message}</p>`,
    //   });
    // }
    
    return {
      status: 'success',
      message: 'Thank you for your inquiry! Here are some AI-powered suggestions based on your message:',
      suggestions: analysis.improvementSuggestions,
    };
  } catch (error) {
    console.error('Error handling inquiry:', error);
    return {
      status: 'error',
      message: 'An unexpected error occurred. Please try again later.',
    };
  }
}
