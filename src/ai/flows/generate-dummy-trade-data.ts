'use server';
/**
 * @fileOverview This file defines a Genkit flow for generating dummy trade data based on a text prompt.
 *
 * The flow takes a text prompt as input and returns dummy trade data.
 *   - generateDummyTradeDataFlow - A function that generates dummy trade data.
 *   - GenerateDummyTradeDataInput - The input type for the generateDummyTradeDataFlow function.
 *   - GenerateDummyTradeDataOutput - The return type for the generateDummyTradeDataFlow function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateDummyTradeDataInputSchema = z.object({
  prompt: z.string().describe('A text prompt describing the type of trade data to generate.'),
});

export type GenerateDummyTradeDataInput = z.infer<
  typeof GenerateDummyTradeDataInputSchema
>;

const GenerateDummyTradeDataOutputSchema = z.object({
  tradeData: z.string().describe('The generated dummy trade data in JSON format.'),
});

export type GenerateDummyTradeDataOutput = z.infer<
  typeof GenerateDummyTradeDataOutputSchema
>;

export async function generateDummyTradeData(
  input: GenerateDummyTradeDataInput
): Promise<GenerateDummyTradeDataOutput> {
  return generateDummyTradeDataFlow(input);
}

const generateDummyTradeDataPrompt = ai.definePrompt({
  name: 'generateDummyTradeDataPrompt',
  input: {schema: GenerateDummyTradeDataInputSchema},
  output: {schema: GenerateDummyTradeDataOutputSchema},
  prompt: `You are a financial data generator. Generate dummy trade data in JSON format based on the following prompt: {{{prompt}}}`,
});

const generateDummyTradeDataFlow = ai.defineFlow(
  {
    name: 'generateDummyTradeDataFlow',
    inputSchema: GenerateDummyTradeDataInputSchema,
    outputSchema: GenerateDummyTradeDataOutputSchema,
  },
  async input => {
    const {output} = await generateDummyTradeDataPrompt(input);
    return output!;
  }
);
