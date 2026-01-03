'use server';

import {
  assessProficiencyAndAdapt,
  type AssessProficiencyAndAdaptInput,
} from '@/ai/flows/assess-proficiency-and-adapt';
import { 
  personalizeVocabularyEnhancement,
  type PersonalizeVocabularyEnhancementInput,
} from '@/ai/flows/personalize-vocabulary-enhancement';
import { textToSpeech } from '@/ai/flows/text-to-speech';

export async function getAIResponse(input: AssessProficiencyAndAdaptInput) {
  try {
    const textResponse = await assessProficiencyAndAdapt(input);
    const audioResponse = await textToSpeech(textResponse.adaptedResponse);

    return {
      ...textResponse,
      audioUrl: audioResponse.audioUrl,
    };
  } catch (e) {
    console.error(e);
    throw new Error('Failed to get AI response. Please try again.');
  }
}

export async function getVocabulary(input: PersonalizeVocabularyEnhancementInput) {
  try {
    const response = await personalizeVocabularyEnhancement(input);
    return response;
  } catch (e) {
    console.error(e);
    throw new Error('Failed to get vocabulary. Please try again.');
  }
}
