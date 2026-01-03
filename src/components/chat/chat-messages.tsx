"use client";

import { useRef, useEffect } from 'react';
import type { Message } from '@/lib/types';
import ChatMessage from './chat-message';
import { Bot } from 'lucide-react';

interface ChatMessagesProps {
  messages: Message[];
  isLoading: boolean;
}

export default function ChatMessages({ messages, isLoading }: ChatMessagesProps) {
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  return (
    <div className="h-full space-y-6">
      {messages.map((message) => (
        <ChatMessage key={message.id} message={message} />
      ))}
      {isLoading && messages.length > 0 && messages[messages.length - 1]?.role === 'user' && (
        <ChatMessage
          message={{ id: 'loading', role: 'assistant', content: '' }}
          isLoading={true}
        />
      )}
      {messages.length === 0 && !isLoading && (
        <div className="flex h-[calc(100%-4rem)] flex-col items-center justify-center gap-4 text-center">
          <div className="rounded-full bg-primary/10 p-4">
            <Bot className="h-12 w-12 text-primary" />
          </div>
          <h2 className="text-2xl font-bold font-headline">Welcome to EngliTalk!</h2>
          <p className="max-w-md text-muted-foreground">
            Start a conversation by typing a message below. I'm ready to help you practice your English.
          </p>
        </div>
      )}
    </div>
  );
}
