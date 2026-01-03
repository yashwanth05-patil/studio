import type { Timestamp } from 'firebase/firestore';

export type Message = {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  audioUrl?: string;
  timestamp: Timestamp | Date;
};

export type ProficiencyLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export type ConversationMode = 'Free Chat' | 'Role-Play' | 'Debate' | 'Topic Prompts';

export type AppView = 'chat' | 'vocabulary';

export interface VocabularyNote {
    id: string;
    userId: string;
    word: string;
    meaning: string;
    exampleSentence?: string;
    noteDate: Timestamp | Date;
}
