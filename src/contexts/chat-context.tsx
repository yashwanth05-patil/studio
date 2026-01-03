"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';
import type { Message, ProficiencyLevel, ConversationMode, AppView } from '@/lib/types';

interface ChatContextType {
  messages: Message[];
  addMessage: (message: Message) => void;
  setMessages: React.Dispatch<React.SetStateAction<Message[]>>;
  isLoading: boolean;
  setIsLoading: React.Dispatch<React.SetStateAction<boolean>>;
  proficiencyLevel: ProficiencyLevel | null;
  setProficiencyLevel: React.Dispatch<React.SetStateAction<ProficiencyLevel | null>>;
  conversationMode: ConversationMode;
  setConversationMode: React.Dispatch<React.SetStateAction<ConversationMode>>;
  activeView: AppView;
  setActiveView: React.Dispatch<React.SetStateAction<AppView>>;
}

const ChatContext = createContext<ChatContextType | undefined>(undefined);

export const ChatProvider = ({ children }: { children: ReactNode }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [proficiencyLevel, setProficiencyLevel] = useState<ProficiencyLevel | null>(null);
  const [conversationMode, setConversationMode] = useState<ConversationMode>('Free Chat');
  const [activeView, setActiveView] = useState<AppView>('chat');

  const addMessage = (message: Message) => {
    if (activeView !== 'chat') {
        setActiveView('chat');
    }
    // With persistent chats, we don't add messages here optimistically for the user.
    // The message is added to Firestore, and the useCollection hook will update the state.
    // The user message is handled optimistically in ChatLayout to feel instant.
  };

  const value = {
    messages,
    addMessage,
    setMessages,
    isLoading,
    setIsLoading,
    proficiencyLevel,
    setProficiencyLevel,
    conversationMode,
    setConversationMode,
    activeView,
    setActiveView,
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
