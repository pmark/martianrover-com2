// 'use server';
/**
 * @fileOverview AI agent for analyzing user inquiries submitted through the contact form.
 *
 * - analyzeInquiry - Analyzes user inquiries to identify potential improvements for user experience.
 * - AnalyzeInquiryInput - The input type for the analyzeInquiry function.
 * - AnalyzeInquiryOutput - The return type for the analyzeInquiry function.
 */

'use server';

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeInquiryInputSchema = z.object({
  inquiryText: z
    .string()
    .describe('The text of the inquiry submitted by the user.'),
});
export type AnalyzeInquiryInput = z.infer<typeof AnalyzeInquiryInputSchema>;

const AnalyzeInquiryOutputSchema = z.object({
  improvementSuggestions: z
    .array(z.string())
    .describe(
      'A list of suggestions for improving user experience based on the inquiry.'
    ),
});
export type AnalyzeInquiryOutput = z.infer<typeof AnalyzeInquiryOutputSchema>;

export async function analyzeInquiry(input: AnalyzeInquiryInput): Promise<AnalyzeInquiryOutput> {
  return analyzeInquiryFlow(input);
}

const analyzeInquiryPrompt = ai.definePrompt({
  name: 'analyzeInquiryPrompt',
  input: {schema: AnalyzeInquiryInputSchema},
  output: {schema: AnalyzeInquiryOutputSchema},
  prompt: `You are an AI assistant specializing in analyzing user inquiries to identify potential improvements for user experience.

  Based on the following inquiry, provide a list of suggestions for improving user experience.

  Inquiry: {{{inquiryText}}}

  Please provide the suggestions as a numbered list.
  `,
});

const analyzeInquiryFlow = ai.defineFlow(
  {
    name: 'analyzeInquiryFlow',
    inputSchema: AnalyzeInquiryInputSchema,
    outputSchema: AnalyzeInquiryOutputSchema,
  },
  async input => {
    const {output} = await analyzeInquiryPrompt(input);
    return output!;
  }
);
