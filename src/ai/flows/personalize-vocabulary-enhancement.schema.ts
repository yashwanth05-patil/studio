import {z} from 'zod';

export const PersonalizeVocabularyEnhancementInputSchema = z.object({
  userProficiency: z.enum(['Beginner', 'Intermediate', 'Advanced']).describe('The user proficiency level.'),
  conversationTopic: z.string().describe('The topic discussed during the conversation.'),
  currentVocabulary: z.array(z.string()).optional().describe('List of words already known to the user.')
});
export type PersonalizeVocabularyEnhancementInput = z.infer<typeof PersonalizeVocabularyEnhancementInputSchema>;

export const PersonalizeVocabularyEnhancementOutputSchema = z.object({
  suggestedWords: z.array(z.string()).describe('A list of suggested vocabulary words relevant to the user proficiency and conversation topic.'),
});
export type PersonalizeVocabularyEnhancementOutput = z.infer<typeof PersonalizeVocabularyEnhancementOutputSchema>;
