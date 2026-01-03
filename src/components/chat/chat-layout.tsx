"use client";

import { useState, useEffect } from 'react';
import { useChat } from '@/contexts/chat-context';
import { getAIResponse, getVocabulary } from '@/lib/actions';
import ChatInput from './chat-input';
import ChatMessages from './chat-messages';
import { Button } from '@/components/ui/button';
import { Lightbulb } from 'lucide-react';
import VocabularyCard from './vocabulary-card';
import { useToast } from '@/hooks/use-toast';
import VocabularyView from '../vocabulary/vocabulary-view';

export default function ChatLayout() {
  const {
    messages,
    addMessage,
    isLoading,
    setIsLoading,
    setProficiencyLevel,
    proficiencyLevel,
    activeView,
    conversationMode,
  } = useChat();
  const [suggestedWords, setSuggestedWords] = useState<string[]>([]);
  const { toast } = useToast();
  const [currentAudio, setCurrentAudio] = useState<HTMLAudioElement | null>(null);

  useEffect(() => {
    return () => {
      // Cleanup audio on component unmount
      if (currentAudio) {
        currentAudio.pause();
      }
    };
  }, [currentAudio]);

  const handleSendMessage = async (content: string) => {
    if (!content.trim() || isLoading) return;

    if (currentAudio) {
      currentAudio.pause();
      setCurrentAudio(null);
    }
    
    const userMessageId = crypto.randomUUID();
    addMessage({ id: userMessageId, role: 'user', content });
    setIsLoading(true);
    setSuggestedWords([]);

    try {
      const conversationHistory = messages.map(msg => `${msg.role}: ${msg.content}`).join('\n');
      const aiResponse = await getAIResponse({ userInput: content, conversationHistory, conversationMode });
      
      const aiMessageId = crypto.randomUUID();
      addMessage({ id: aiMessageId, role: 'assistant', content: aiResponse.adaptedResponse, audioUrl: aiResponse.audioUrl });
      setProficiencyLevel(aiResponse.proficiencyLevel);

      if (aiResponse.audioUrl) {
        const audio = new Audio(aiResponse.audioUrl);
        setCurrentAudio(audio);
        audio.play();
      }

    } catch (error) {
      console.error("Failed to get AI response:", error);
      const errorMessageId = crypto.randomUUID();
      addMessage({ id: errorMessageId, role: 'system', content: "Sorry, I'm having trouble connecting. Please try again." });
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
            <ChatMessages messages={messages} isLoading={isLoading} />
            {suggestedWords.length > 0 && <VocabularyCard words={suggestedWords} onClear={() => setSuggestedWords([])} />}
        </div>
        
        <div className="border-t bg-background/80 p-4 backdrop-blur-sm">
            <ChatInput onSendMessage={handleSendMessage} isLoading={isLoading} />
        </div>
    </div>
  );
}
