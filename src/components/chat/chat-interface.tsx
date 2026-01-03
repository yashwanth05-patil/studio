import { SidebarProvider, Sidebar, SidebarInset } from '@/components/ui/sidebar';
import ChatSidebar from './chat-sidebar';
import ChatLayout from './chat-layout';
import { ChatProvider } from '@/contexts/chat-context';

export default function ChatInterface() {
  return (
    <ChatProvider>
      <SidebarProvider>
        <ChatSidebar />
        <SidebarInset>
          <ChatLayout />
        </SidebarInset>
      </SidebarProvider>
    </ChatProvider>
  );
}
