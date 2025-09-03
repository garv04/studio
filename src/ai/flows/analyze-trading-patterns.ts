'use server';

/**
 * @fileOverview An AI agent for analyzing trading patterns and identifying suspicious activities.
 *
 * - analyzeTradingPatterns - A function that analyzes trading patterns for suspicious activities.
 * - AnalyzeTradingPatternsInput - The input type for the analyzeTradingPatterns function.
 * - AnalyzeTradingPatternsOutput - The return type for the analyzeTradingPatterns function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeTradingPatternsInputSchema = z.object({
  tradeData: z
    .string()
    .describe('A comprehensive dataset of trading activities, including timestamps, order types, volumes, and prices.'),
  kycData: z
    .string()
    .describe('Know Your Customer (KYC) data, including user demographics, risk profiles, and verification statuses.'),
  marketConditions: z
    .string()
    .describe('Current market conditions, including indices, volatility measures, and news sentiment.'),
});
export type AnalyzeTradingPatternsInput = z.infer<typeof AnalyzeTradingPatternsInputSchema>;

const AnalyzeTradingPatternsOutputSchema = z.object({
  summary: z.string().describe('A summary of the analysis, highlighting potential suspicious activities.'),
  riskFactors: z
    .array(z.string())
    .describe('An array of risk factors identified, such as front-running, matched trades, and pump-and-dump schemes.'),
  riskScore: z
    .number()
    .describe('A numerical risk score indicating the overall likelihood of market manipulation, adjusted by activity type.'),
  insights: z
    .string()
    .describe('Detailed insights into the trading patterns and potential violations detected.'),
  recommendations: z
    .string()
    .describe('Recommendations for further investigation and compliance actions.'),
});
export type AnalyzeTradingPatternsOutput = z.infer<typeof AnalyzeTradingPatternsOutputSchema>;

export async function analyzeTradingPatterns(input: AnalyzeTradingPatternsInput): Promise<AnalyzeTradingPatternsOutput> {
  return analyzeTradingPatternsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeTradingPatternsPrompt',
  input: {schema: AnalyzeTradingPatternsInputSchema},
  output: {schema: AnalyzeTradingPatternsOutputSchema},
  prompt: `You are an expert in financial compliance and market manipulation detection.

  Analyze the provided trading data, KYC data, and market conditions to identify suspicious activities such as front-running, matched trades, and pump-and-dump schemes.

  Assess various risk factors and provide insights, a risk score, and recommendations for further investigation.

  Trading Data: {{{tradeData}}}
  KYC Data: {{{kycData}}}
  Market Conditions: {{{marketConditions}}}

  Respond with a summary of the analysis, risk factors, a risk score, detailed insights, and recommendations.
  `,
});

const analyzeTradingPatternsFlow = ai.defineFlow(
  {
    name: 'analyzeTradingPatternsFlow',
    inputSchema: AnalyzeTradingPatternsInputSchema,
    outputSchema: AnalyzeTradingPatternsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
