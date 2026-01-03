export type Message = {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  audioUrl?: string;
};

export type ProficiencyLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export type ConversationMode = 'Free Chat' | 'Role-Play' | 'Debate' | 'Topic Prompts';
