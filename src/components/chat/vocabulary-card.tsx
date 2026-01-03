"use client";

import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { X, Lightbulb } from 'lucide-react';

interface VocabularyCardProps {
    words: string[];
    onClear: () => void;
}

export default function VocabularyCard({ words, onClear }: VocabularyCardProps) {
    if (words.length === 0) return null;

    return (
        <Card className="mt-4 animate-in fade-in-50 bg-accent/20 border-accent">
            <CardHeader className="flex-row items-start justify-between pb-2">
                <div className="flex items-center gap-3">
                    <Lightbulb className="h-5 w-5 text-accent-foreground" />
                    <div>
                        <CardTitle className="text-base font-headline text-accent-foreground">New Vocabulary</CardTitle>
                        <CardDescription className="text-accent-foreground/80">Try using these words in our conversation!</CardDescription>
                    </div>
                </div>
                <Button variant="ghost" size="icon" onClick={onClear} className="h-7 w-7 shrink-0 text-accent-foreground/70 hover:text-accent-foreground">
                    <X className="h-4 w-4" />
                </Button>
            </CardHeader>
            <CardContent>
                <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4">
                    {words.map(word => (
                        <li key={word} className="rounded-md border bg-background/50 p-2 text-center text-sm font-medium shadow-sm">
                            {word}
                        </li>
                    ))}
                </ul>
            </CardContent>
        </Card>
    );
}
