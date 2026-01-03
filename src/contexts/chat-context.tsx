"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';
import type { Message, ProficiencyLevel, ConversationMode } from '@/lib/types';

interface ChatContextType {
  messages: Message[];
  addMessage: (message: Message) => void;
  isLoading: boolean;
  setIsLoading: React.Dispatch<React.SetStateAction<boolean>>;
  proficiencyLevel: ProficiencyLevel | null;
  setProficiencyLevel: React.Dispatch<React.SetStateAction<ProficiencyLevel | null>>;
  conversationMode: ConversationMode;
  setConversationMode: React.Dispatch<React.SetStateAction<ConversationMode>>;
}

const ChatContext = createContext<ChatContextType | undefined>(undefined);

export const ChatProvider = ({ children }: { children: ReactNode }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [proficiencyLevel, setProficiencyLevel] = useState<ProficiencyLevel | null>(null);
  const [conversationMode, setConversationMode] = useState<ConversationMode>('Free Chat');

  const addMessage = (message: Message) => {
    setMessages(prev => [...prev, message]);
  };

  const value = {
    messages,
    addMessage,
    isLoading,
    setIsLoading,
    proficiencyLevel,
    setProficiencyLevel,
    conversationMode,
    setConversationMode,
  };

  return (
    <ChatContext.Provider value={value}>
      {children}
    </ChatContext.Provider>
  );
};

export const useChat = () => {
  const context = useContext(ChatContext);
  if (context === undefined) {
    throw new Error('useChat must be used within a ChatProvider');
  }
  return context;
};
