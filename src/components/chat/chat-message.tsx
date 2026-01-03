import type { Message } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Bot, User, TriangleAlert, Play, Pause } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Skeleton } from '@/components/ui/skeleton';
import { useState, useRef, useEffect } from 'react';
import { Timestamp } from 'firebase/firestore';

const userAvatar = PlaceHolderImages.find(img => img.id === 'user-avatar');
const aiAvatar = PlaceHolderImages.find(img => img.id === 'ai-avatar');

interface ChatMessageProps {
  message: Message;
  isLoading?: boolean;
}

export default function ChatMessage({ message, isLoading = false }: ChatMessageProps) {
  const isUser = message.role === 'user';
  const isSystem = message.role === 'system';
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlayPause = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
    }
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);
    const onEnded = () => setIsPlaying(false);

    audio.addEventListener('play', onPlay);
    audio.addEventListener('pause', onPause);
    audio.addEventListener('ended', onEnded);

    return () => {
      audio.removeEventListener('play', onPlay);
      audio.removeEventListener('pause', onPause);
      audio.removeEventListener('ended', onEnded);
    };
  }, []);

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
          <div className="flex items-center gap-2">
            {message.audioUrl && !isUser && (
              <>
                <button onClick={handlePlayPause}>
                  {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                </button>
                <audio ref={audioRef} src={message.audioUrl} />
              </>
            )}
            <p className="whitespace-pre-wrap leading-relaxed">{message.content}</p>
          </div>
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
