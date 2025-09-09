'use server';

/**
 * @fileOverview Analyzes spending patterns and provides personalized tips for expense management.
 *
 * - PersonalizedSpendingTipsInput: Input type for the personalizedSpendingTips function.
 * - PersonalizedSpendingTipsOutput: Output type for the personalizedSpendingtips function.
 * - personalizedSpendingTips: A function that takes spending data and returns personalized tips.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedSpendingTipsInputSchema = z.object({
  income: z.number().describe('Total income of the user.'),
  expenses: z
    .array(
      z.object({
        category: z.string().describe('The category of the expense.'),
        amount: z.number().describe('The amount spent on the expense.'),
      })
    )
    .describe('An array of expenses with category and amount.'),
});
export type PersonalizedSpendingTipsInput = z.infer<
  typeof PersonalizedSpendingTipsInputSchema
>;

const PersonalizedSpendingTipsOutputSchema = z.object({
  tips: z
    .array(z.string())
    .describe('An array of personalized spending tips and suggestions.'),
});
export type PersonalizedSpendingTipsOutput = z.infer<
  typeof PersonalizedSpendingTipsOutputSchema
>;

export async function personalizedSpendingTips(
  input: PersonalizedSpendingTipsInput
): Promise<PersonalizedSpendingTipsOutput> {
  return personalizedSpendingTipsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedSpendingTipsPrompt',
  input: {schema: PersonalizedSpendingTipsInputSchema},
  output: {schema: PersonalizedSpendingTipsOutputSchema},
  prompt: `You are an AI assistant that provides personalized spending tips based on the user's income and expenses.

Analyze the following spending data and provide specific, actionable tips to help the user optimize their expense management and improve their financial health.

Income: {{income}}
Expenses:
{{#each expenses}}
- Category: {{category}}, Amount: {{amount}}
{{/each}}

Based on the data, generate a list of personalized spending tips. Ensure your response is a JSON object with a "tips" field, which is an array of strings.
`,
});

const personalizedSpendingTipsFlow = ai.defineFlow(
  {
    name: 'personalizedSpendingTipsFlow',
    inputSchema: PersonalizedSpendingTipsInputSchema,
    outputSchema: PersonalizedSpendingTipsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    if (!output) {
      return { tips: [] };
    }
    return output;
  }
);
