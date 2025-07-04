'use server';

import { analyzeInquiry } from '@/ai/flows/analyze-inquiry';
import { contactSchema, type ContactFormValues, type State } from '@/lib/definitions';
import { Resend } from 'resend';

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
    
    // --- Uncomment the code below and set environment variables to enable email notifications ---
    // if (process.env.RESEND_API_KEY && process.env.RESEND_TO_EMAIL && process.env.RESEND_FROM_EMAIL) {
    //   const resend = new Resend(process.env.RESEND_API_KEY);
    //   await resend.emails.send({
    //     from: process.env.RESEND_FROM_EMAIL,
    //     to: process.env.RESEND_TO_EMAIL,
    //     subject: 'New Inquiry from MartianRover Site',
    //     reply_to: email, // Set the sender's email as the reply-to address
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
