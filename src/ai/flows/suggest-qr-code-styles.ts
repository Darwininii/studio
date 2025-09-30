// src/ai/flows/suggest-qr-code-styles.ts
'use server';
/**
 * @fileOverview This file defines a Genkit flow for suggesting QR code styles based on user-provided content (URL or text).
 *
 * It includes:
 * - SuggestQrCodeStylesInput: Interface for the input schema.
 * - SuggestQrCodeStylesOutput: Interface for the output schema.
 * - suggestQrCodeStyles: An async function that calls the suggestQrCodeStylesFlow with the input and returns the output.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestQrCodeStylesInputSchema = z.object({
  content: z.string().describe('The URL or text content for which to suggest QR code styles.'),
});
export type SuggestQrCodeStylesInput = z.infer<typeof SuggestQrCodeStylesInputSchema>;

const SuggestQrCodeStylesOutputSchema = z.object({
  suggestedColors: z
    .object({
      dotColor: z.string().describe('Suggested color for the QR code dots (e.g., #9D4EDD).'),
      backgroundColor: z
        .string()
        .describe('Suggested background color for the QR code (e.g., #E9D5FF).'),
      cornerColor: z.string().describe('Suggested color for the QR code corners (e.g., #C8B6FF).'),
    })
    .describe('Suggested color scheme for the QR code.'),
  suggestedDotStyle: z
    .enum(['square', 'dotted', 'rounded', 'extraRounded', 'classic'])
    .describe('Suggested style for the QR code dots.'),
  suggestedCornerStyleFrame: z
    .enum(['square', 'dotted', 'extraRounded'])
    .describe('Suggested style for the QR code corners (frame).'),
  suggestedCornerStyleDot: z
    .enum(['square', 'dotted'])
    .describe('Suggested style for the QR code corners (central point).'),
  suggestedLogoIntegration: z
    .object({
      addLogo: z.boolean().describe('Whether to add a logo to the QR code.'),
      logoSize: z.number().describe('Suggested size of the logo (e.g., 0.3).'),
      logoMargin: z.number().describe('Suggested margin around the logo (e.g., 10).'),
      hidePointsBehindLogo: z
        .boolean()
        .describe('Whether to hide the QR code points behind the logo.'),
    })
    .describe('Suggested logo integration settings.'),
  suggestedErrorCorrectionLevel: z
    .enum(['low', 'medium', 'quartile', 'high'])
    .describe(
      'Suggested error correction level for the QR code (low, medium, quartile, high).'
    ),
});
export type SuggestQrCodeStylesOutput = z.infer<typeof SuggestQrCodeStylesOutputSchema>;

export async function suggestQrCodeStyles(
  input: SuggestQrCodeStylesInput
): Promise<SuggestQrCodeStylesOutput> {
  return suggestQrCodeStylesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestQrCodeStylesPrompt',
  input: {schema: SuggestQrCodeStylesInputSchema},
  output: {schema: SuggestQrCodeStylesOutputSchema},
  prompt: `Based on the following content, suggest optimal styles for a QR code, including color combinations and logo placements for visually appealing and functional designs.

Content: {{{content}}}

Consider the following:
- Colors should be visually appealing and provide sufficient contrast.
- Dot and corner styles should be modern and clean.
- Logo integration should be considered, with options for size, margin, and hiding points behind the logo to improve readability.
- Error correction level should be balanced to ensure scannability, especially with a logo present.

Respond in a JSON format according to the schema: {{json schema=SuggestQrCodeStylesOutputSchema}}
`,
});

const suggestQrCodeStylesFlow = ai.defineFlow(
  {
    name: 'suggestQrCodeStylesFlow',
    inputSchema: SuggestQrCodeStylesInputSchema,
    outputSchema: SuggestQrCodeStylesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
