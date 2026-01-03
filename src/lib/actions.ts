'use server';

import {
  assessProficiencyAndAdapt,
  AssessProficiencyAndAdaptInput,
} from '@/ai/flows/assess-proficiency-and-adapt';
import {
  personalizeVocabularyEnhancement,
  PersonalizeVocabularyEnhancementInput,
} from '@/ai/flows/personalize-vocabulary-enhancement';

export async function getAIResponse(input: AssessProficiencyAndAdaptInput) {
  // Add a small delay to simulate network latency for better UX
  await new Promise(resolve => setTimeout(resolve, 500));
  try {
    const response = await assessProficiencyAndAdapt(input);
    return response;
  } catch (e) {
    console.error(e);
    throw new Error('Failed to get AI response. Please try again.');
  }
}

export async function getVocabulary(input: PersonalizeVocabularyEnhancementInput) {
  // Add a small delay to simulate network latency for better UX
  await new Promise(resolve => setTimeout(resolve, 500));
  try {
    const response = await personalizeVocabularyEnhancement(input);
    return response;
  } catch (e) {
    console.error(e);
    throw new Error('Failed to get vocabulary. Please try again.');
  }
}
