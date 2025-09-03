'use server';

/**
 * @fileOverview Assesses risk factors associated with trading activities and provides insights.
 *
 * - assessRiskFactors - A function that assesses risk factors and provides insights.
 * - AssessRiskFactorsInput - The input type for the assessRiskFactors function.
 * - AssessRiskFactorsOutput - The return type for the assessRiskFactors function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AssessRiskFactorsInputSchema = z.object({
  tradingData: z
    .string()
    .describe('Trading data including transaction history and account details.'),
  kycData: z.string().describe('KYC (Know Your Customer) data for the user.'),
  ruleDefinitions: z
    .string()
    .describe('Compliance rule definitions including regulatory requirements.'),
});
export type AssessRiskFactorsInput = z.infer<typeof AssessRiskFactorsInputSchema>;

const AssessRiskFactorsOutputSchema = z.object({
  riskAssessment: z.string().describe('A comprehensive risk assessment based on the provided data.'),
  insights: z.string().describe('Key insights into suspicious activities and potential violations.'),
  riskScore: z.number().describe('Overall risk score indicating the severity of potential violations.'),
});
export type AssessRiskFactorsOutput = z.infer<typeof AssessRiskFactorsOutputSchema>;

export async function assessRiskFactors(input: AssessRiskFactorsInput): Promise<AssessRiskFactorsOutput> {
  return assessRiskFactorsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'assessRiskFactorsPrompt',
  input: {schema: AssessRiskFactorsInputSchema},
  output: {schema: AssessRiskFactorsOutputSchema},
  prompt: `You are a compliance analyst specializing in identifying suspicious trading activities.

You will analyze trading data, KYC data, and rule definitions to assess risk factors and provide insights.

Analyze the following data:

Trading Data: {{{tradingData}}}
KYC Data: {{{kycData}}}
Rule Definitions: {{{ruleDefinitions}}}

Based on your analysis, provide a comprehensive risk assessment, key insights into suspicious activities, and an overall risk score.
`,
});

const assessRiskFactorsFlow = ai.defineFlow(
  {
    name: 'assessRiskFactorsFlow',
    inputSchema: AssessRiskFactorsInputSchema,
    outputSchema: AssessRiskFactorsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
