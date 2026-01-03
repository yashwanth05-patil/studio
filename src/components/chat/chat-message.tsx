import type { Message } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Bot, User, TriangleAlert } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Skeleton } from '@/components/ui/skeleton';

const userAvatar = PlaceHolderImages.find(img => img.id === 'user-avatar');
const aiAvatar = PlaceHolderImages.find(img => img.id === 'ai-avatar');

interface ChatMessageProps {
  message: Message;
  isLoading?: boolean;
}

export default function ChatMessage({ message, isLoading = false }: ChatMessageProps) {
  const isUser = message.role === 'user';
  const isSystem = message.role === 'system';
  
  if (isSystem) {
    return (
        <div className="flex animate-in fade-in-0 items-center justify-center gap-2 text-destructive">
            <TriangleAlert className="size-4" />
            <p className="text-sm font-medium">{message.content}</p>
        </div>
    )
  }

  return (
    <div className={cn(
      'flex animate-in fade-in-0 zoom-in-95 items-start gap-4',
      isUser ? 'justify-end' : 'justify-start'
    )}>
      {!isUser && (
        <Avatar className="h-9 w-9 border">
            {aiAvatar && <AvatarImage src={aiAvatar.imageUrl} alt="AI" data-ai-hint={aiAvatar.imageHint} />}
            <AvatarFallback><Bot /></AvatarFallback>
        </Avatar>
      )}
      <div className={cn(
        'max-w-[75%] rounded-lg p-3 px-4 shadow-sm',
        isUser
          ? 'bg-primary text-primary-foreground'
          : 'bg-card'
      )}>
        {isLoading ? (
          <div className="flex items-center gap-2">
            <Skeleton className="h-2 w-2 rounded-full animate-pulse bg-card-foreground/50" />
            <Skeleton className="h-2 w-2 rounded-full animate-pulse bg-card-foreground/50" style={{ animationDelay: '200ms' }} />
            <Skeleton className="h-2 w-2 rounded-full animate-pulse bg-card-foreground/50" style={{ animationDelay: '400ms' }} />
          </div>
        ) : (
          <p className="whitespace-pre-wrap leading-relaxed">{message.content}</p>
        )}
      </div>
      {isUser && (
        <Avatar className="h-9 w-9 border">
            {userAvatar && <AvatarImage src={userAvatar.imageUrl} alt="User" data-ai-hint={userAvatar.imageHint} />}
            <AvatarFallback><User /></AvatarFallback>
        </Avatar>
      )}
    </div>
  );
}
