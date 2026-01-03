'use server';

/**
 * @fileOverview Assesses user English proficiency and adapts conversation complexity.
 *
 * - assessProficiencyAndAdapt - Assesses proficiency and adapts conversation.
 * - AssessProficiencyAndAdaptInput - The input type for the flow.
 * - AssessProficiencyAndAdaptOutput - The output type for the flow.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AssessProficiencyAndAdaptInputSchema = z.object({
  userInput: z.string().describe('The user input to assess.'),
  conversationHistory: z.string().optional().describe('The history of the conversation.'),
});
export type AssessProficiencyAndAdaptInput = z.infer<typeof AssessProficiencyAndAdaptInputSchema>;

const AssessProficiencyAndAdaptOutputSchema = z.object({
  proficiencyLevel: z.enum(['Beginner', 'Intermediate', 'Advanced']).describe('The assessed proficiency level of the user.'),
  adaptedResponse: z.string().describe('The adapted response to the user input.'),
});
export type AssessProficiencyAndAdaptOutput = z.infer<typeof AssessProficiencyAndAdaptOutputSchema>;

export async function assessProficiencyAndAdapt(input: AssessProficiencyAndAdaptInput): Promise<AssessProficiencyAndAdaptOutput> {
  return assessProficiencyAndAdaptFlow(input);
}

const prompt = ai.definePrompt({
  name: 'assessProficiencyAndAdaptPrompt',
  input: {
    schema: AssessProficiencyAndAdaptInputSchema,
  },
  output: {
    schema: AssessProficiencyAndAdaptOutputSchema,
  },
  prompt: `You are EngliBot, a language tutor assessing a user's English proficiency and adapting the conversation.

  First, assess the user's proficiency level (Beginner, Intermediate, or Advanced) based on their input and the conversation history.
  Consider grammar, vocabulary, fluency, and comprehension.

  Then, adapt your response to match the user's proficiency level.

  User Input: {{{userInput}}}
  Conversation History: {{{conversationHistory}}}

  Proficiency Level (Beginner, Intermediate, Advanced): 
  Adapted Response:
  `,
});

const assessProficiencyAndAdaptFlow = ai.defineFlow(
  {
    name: 'assessProficiencyAndAdaptFlow',
    inputSchema: AssessProficiencyAndAdaptInputSchema,
    outputSchema: AssessProficiencyAndAdaptOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
