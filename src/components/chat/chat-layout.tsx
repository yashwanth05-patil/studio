"use client";

import { useState, useEffect, useMemo } from 'react';
import { useChat } from '@/contexts/chat-context';
import { getAIResponse, getVocabulary } from '@/lib/actions';
import ChatInput from './chat-input';
import ChatMessages from './chat-messages';
import { Button } from '@/components/ui/button';
import { Lightbulb } from 'lucide-react';
import VocabularyCard from './vocabulary-card';
import { useToast } from '@/hooks/use-toast';
import VocabularyView from '../vocabulary/vocabulary-view';
import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy, Timestamp } from 'firebase/firestore';
import type { Message } from '@/lib/types';
import { addChatMessage } from '@/lib/firestore-actions';

export default function ChatLayout() {
  const {
    messages,
    addMessage,
    setMessages,
    isLoading,
    setIsLoading,
    setProficiencyLevel,
    proficiencyLevel,
    activeView,
    conversationMode,
  } = useChat();
  const { user } = useUser();
  const firestore = useFirestore();

  const [suggestedWords, setSuggestedWords] = useState<string[]>([]);
  const { toast } = useToast();
  const [currentAudio, setCurrentAudio] = useState<HTMLAudioElement | null>(null);

  const messagesQuery = useMemoFirebase(() => {
    if (!firestore || !user?.uid) return null;
    return query(collection(firestore, `users/${user.uid}/messages`), orderBy('timestamp', 'asc'));
  }, [firestore, user?.uid]);

  const { data: initialMessages, isLoading: isLoadingMessages } = useCollection<Message>(messagesQuery);

  useEffect(() => {
    if (initialMessages) {
      // The data from useCollection has Timestamps from Firestore.
      // We convert them to Date objects for consistency if needed, though Message type supports both.
      // For now, let's keep them as Timestamps if that's what Firestore gives us.
      setMessages(initialMessages);
    }
  }, [initialMessages, setMessages]);


  useEffect(() => {
    return () => {
      // Cleanup audio on component unmount
      if (currentAudio) {
        currentAudio.pause();
      }
    };
  }, [currentAudio]);

  const handleSendMessage = async (content: string) => {
    if (!content.trim() || isLoading || !user) return;

    if (currentAudio) {
      currentAudio.pause();
      setCurrentAudio(null);
    }
    
    const userMessage: Omit<Message, 'id' | 'timestamp'> = { role: 'user', content };
    addChatMessage(user.uid, userMessage);
    
    // We get a new array of messages from `initialMessages` or messages from context.
    // The new user message is added to this array to create the conversation history.
    const currentMessages = initialMessages || messages;
    const optimisticMessages = [...currentMessages, { ...userMessage, id: crypto.randomUUID(), timestamp: new Date() }];
    setMessages(optimisticMessages);

    setIsLoading(true);
    setSuggestedWords([]);

    try {
      const conversationHistory = optimisticMessages.map(msg => `${msg.role}: ${msg.content}`).join('\n');
      const aiResponse = await getAIResponse({ userInput: content, conversationHistory, conversationMode });
      
      const aiMessage: Omit<Message, 'id' | 'timestamp'> = { role: 'assistant', content: aiResponse.adaptedResponse, audioUrl: aiResponse.audioUrl };
      addChatMessage(user.uid, aiMessage);
      
      setProficiencyLevel(aiResponse.proficiencyLevel);

      if (aiResponse.audioUrl) {
        const audio = new Audio(aiResponse.audioUrl);
        setCurrentAudio(audio);
        audio.play();
      }

    } catch (error) {
      console.error("Failed to get AI response:", error);
      const errorMessage: Omit<Message, 'id' | 'timestamp'> = { role: 'system', content: "Sorry, I'm having trouble connecting. Please try again." };
      addChatMessage(user.uid, errorMessage)
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleGetVocabulary = async () => {
    if (isLoading) return;
    if (messages.length === 0) {
        toast({
            title: "Start a conversation first!",
            description: "I need some context to suggest words.",
            variant: "destructive"
        });
        return;
    }
    
    setIsLoading(true);
    try {
        const lastUserMessage = messages.filter(m => m.role === 'user').pop();
        const response = await getVocabulary({
            userProficiency: proficiencyLevel || 'Beginner',
            conversationTopic: lastUserMessage?.content || 'general conversation',
            currentVocabulary: [],
        });
        setSuggestedWords(response.suggestedWords);
    } catch (error) {
        console.error("Failed to get vocabulary:", error);
        toast({
            title: "Error fetching vocabulary",
            description: "Could not fetch new words. Please try again.",
            variant: "destructive"
        });
    } finally {
        setIsLoading(false);
    }
  };

  if (activeView === 'vocabulary') {
    return <VocabularyView />;
  }

  return (
    <div className="relative flex h-full flex-col">
        <header className="flex items-center justify-between border-b p-4">
            <h2 className="text-lg font-semibold font-headline">{conversationMode}</h2>
            <div className="flex items-center gap-4">
                {proficiencyLevel && <span className="text-sm font-medium text-muted-foreground">Level: {proficiencyLevel}</span>}
                <Button onClick={handleGetVocabulary} disabled={isLoading} variant="outline" size="sm">
                    <Lightbulb className="mr-2 h-4 w-4"/>
                    New Words
                </Button>
            </div>
        </header>

        <div className="flex-1 overflow-y-auto p-4">
            <ChatMessages messages={messages} isLoading={isLoading || isLoadingMessages} />
            {suggestedWords.length > 0 && <VocabularyCard words={suggestedWords} onClear={() => setSuggestedWords([])} />}
        </div>
        
        <div className="border-t bg-background/80 p-4 backdrop-blur-sm">
            <ChatInput onSendMessage={handleSendMessage} isLoading={isLoading} />
        </div>
    </div>
  );
}
