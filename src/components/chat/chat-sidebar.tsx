"use client";

import { useChat } from '@/contexts/chat-context';
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarGroup,
  SidebarGroupLabel,
} from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import {
  Bot,
  MessageSquare,
  Users,
  BookOpen,
  Settings,
  Scale,
  NotebookText,
} from 'lucide-react';
import type { ConversationMode } from '@/lib/types';

const modes: { name: ConversationMode; icon: React.ElementType }[] = [
    { name: 'Free Chat', icon: MessageSquare },
    { name: 'Role-Play', icon: Users },
    { name: 'Debate', icon: Scale },
    { name: 'Topic Prompts', icon: BookOpen },
];

export default function ChatSidebar() {
    const { conversationMode, setConversationMode, isLoading, activeView, setActiveView } = useChat();
    
    return (
        <Sidebar>
            <SidebarHeader>
                <div className="flex items-center gap-3">
                    <Bot className="size-8 text-primary" />
                    <h1 className="text-xl font-semibold font-headline">EngliTalk</h1>
                </div>
            </SidebarHeader>
            <SidebarContent>
                <SidebarMenu>
                    <SidebarGroup>
                        <SidebarGroupLabel>Practice</SidebarGroupLabel>
                        {modes.map((mode) => (
                            <SidebarMenuItem key={mode.name}>
                                <SidebarMenuButton 
                                    isActive={activeView === 'chat' && conversationMode === mode.name} 
                                    onClick={() => {
                                      setActiveView('chat');
                                      setConversationMode(mode.name)
                                    }} 
                                    tooltip={mode.name}
                                    disabled={isLoading}
                                >
                                    <mode.icon />
                                    <span>{mode.name}</span>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                        ))}
                    </SidebarGroup>
                    <SidebarGroup>
                        <SidebarGroupLabel>Resources</SidebarGroupLabel>
                         <SidebarMenuItem>
                            <SidebarMenuButton 
                                isActive={activeView === 'vocabulary'} 
                                onClick={() => setActiveView('vocabulary')} 
                                tooltip="Vocabulary"
                                disabled={isLoading}
                            >
                                <NotebookText />
                                <span>Vocabulary</span>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    </SidebarGroup>
                </SidebarMenu>
            </SidebarContent>
            <SidebarFooter>
                <Button variant="ghost" className="w-full justify-start" disabled={isLoading}>
                    <Settings className="mr-2" /> Settings
                </Button>
            </SidebarFooter>
        </Sidebar>
    );
}
