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

const complianceRules = `
You must use the following compliance rules and severity definitions to evaluate transactions.

Key Compliance Rules & Severity:
- Single Trade Limit: Trades exceeding ₹5,00,000; severity categorized as Medium. Larger trades may indicate money laundering or errors, with severity increasing alongside trade size.
- Aggregate Client Limit: Daily client trading volume exceeding ₹10,00,000; severity Medium. Higher volumes may signal increased risk or money laundering.
- High-Frequency Trades: Five or more buy-sell actions of the same stock within less than five minutes; severity ranges from Low to High. This may suggest wash trading or market manipulation.
- Front-Running: An employee trades ahead of a client on the same stock within 30 minutes; high severity. This involves misuse of insider information.
- Matched Trades: Buy and sell trades of the identical quantity and price between different clients within one minute; medium severity. Could indicate collusion or market manipulation.
- Pump-and-Dump: Group trading constitutes more than 70% of daily volume in a low-volume stock; high severity. This artificially inflates and subsequently dumps the stock price, harming investors.
- Missing/Expired KYC: Client missing or having expired KYC documents; medium severity. KYC is essential for identity verification, important for AML compliance.
- Sanctions/PEP Check: Clients appearing on sanctions or politically exposed persons (PEP) lists; high severity. Engaging such clients risks legal penalties.
- Restricted Stock Trading: Employee trading of restricted stocks or during contractually forbidden periods; high severity. This prevents insider trading during sensitive times.
- Client-Employee Trade Match: Employee and client trade in the same stock with timing less than five minutes apart; high severity. This raises high insider trading risk.
- Off-Market Transfers: Securities transfers conducted outside the exchange; medium severity. This may be a method to conceal illicit trading.
- Price Deviations: Trade price deviating more than 10% from the last traded price; medium severity. Such deviations may indicate manipulation.
- Inactive Accounts Activity: Large trades in accounts inactive for more than 90 days; medium severity. This can signal fraud or account takeover.
- Exceeds Margin/Leverage Limit: Trade size or exposure exceeding allocated margin limits; medium severity. Controls risks related to over-leveraging.
- Insider Trading Detection: Trades conducted prior to disclosures or price-sensitive events; high severity. Insider trading is illegal and requires immediate action.
- Large Client Exposure: Client holdings exceeding 10% of the free float; medium severity. Such exposure can manipulate stock prices.
- AML/Transaction Monitoring: Frequent large deposits or withdrawals and layering/structuring of funds; high severity. Detects possible money laundering or black money.
`;

const prompt = ai.definePrompt({
  name: 'analyzeTradingPatternsPrompt',
  input: {schema: AnalyzeTradingPatternsInputSchema},
  output: {schema: AnalyzeTradingPatternsOutputSchema},
  prompt: `You are an expert in financial compliance and market manipulation detection.

  Analyze the provided trading data, KYC data, and market conditions to identify suspicious activities based on the compliance rules provided below.

  ${complianceRules}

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
