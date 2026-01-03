'use server';
/**
 * @fileOverview Implements a Genkit flow to suggest new vocabulary words based on the user's proficiency
 * level and conversation topics.
 *
 * - `personalizeVocabularyEnhancement` - A function that suggests new vocabulary words.
 */

import {ai} from '@/ai/genkit';
import { PersonalizeVocabularyEnhancementInputSchema, PersonalizeVocabularyEnhancementOutputSchema, type PersonalizeVocabularyEnhancementInput, type PersonalizeVocabularyEnhancementOutput } from './personalize-vocabulary-enhancement.schema';


const prompt = ai.definePrompt({
  name: 'personalizeVocabularyEnhancementPrompt',
  input: {schema: PersonalizeVocabularyEnhancementInputSchema},
  output: {schema: PersonalizeVocabularyEnhancementOutputSchema},
  prompt: `You are an expert English language tutor. Your task is to suggest 3-5 new vocabulary words
  based on the user's proficiency level and the topic of the conversation. Consider words the user might not know.

  User Proficiency: {{{userProficiency}}}
  Conversation Topic: {{{conversationTopic}}}
  Known Vocabulary: {{#if currentVocabulary}}{{{currentVocabulary}}}{{else}}None{{/if}}

  Suggest new words that are relevant to the topic and appropriate for the user's proficiency level. Ensure the words are commonly used
  and helpful for improving their English speaking skills.
  Do not suggest any words that are already known to the user.
  Return only the list of suggested words. Do not include definitions or example sentences.
  `,
});

const personalizeVocabularyEnhancementFlow = ai.defineFlow(
  {
    name: 'personalizeVocabularyEnhancementFlow',
    inputSchema: PersonalizeVocabularyEnhancementInputSchema,
    outputSchema: PersonalizeVocabularyEnhancementOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

export async function personalizeVocabularyEnhancement(input: PersonalizeVocabularyEnhancementInput): Promise<PersonalizeVocabularyEnhancementOutput> {
  return personalizeVocabularyEnhancementFlow(input);
}
