'use client';

import { useMemo } from 'react';
import { useUser, useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';
import type { VocabularyNote } from '@/lib/types';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Trash2, NotebookPen } from 'lucide-react';
import { deleteVocabularyNote } from '@/lib/firestore-actions';
import { Skeleton } from '../ui/skeleton';

export default function VocabularyList() {
  const { user } = useUser();
  const firestore = useFirestore();

  const notesQuery = useMemoFirebase(() => {
    if (!firestore || !user?.uid) return null;
    return query(
        collection(firestore, `users/${user.uid}/vocabulary_notes`),
        orderBy('noteDate', 'desc')
    );
  }, [firestore, user?.uid]);
  
  const { data: notes, isLoading } = useCollection<VocabularyNote>(notesQuery);

  if (isLoading) {
    return (
        <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
                <Card key={i}>
                    <CardHeader className="flex flex-row justify-between items-start">
                        <div>
                            <Skeleton className="h-6 w-32 mb-2" />
                            <Skeleton className="h-4 w-48" />
                        </div>
                        <Skeleton className="h-8 w-8" />
                    </CardHeader>
                    <CardContent>
                        <Skeleton className="h-5 w-full" />
                    </CardContent>
                </Card>
            ))}
        </div>
    )
  }

  if (!notes || notes.length === 0) {
    return (
        <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed bg-card p-12 text-center">
            <NotebookPen className="mx-auto h-12 w-12 text-muted-foreground" />
            <h3 className="mt-4 text-lg font-semibold">No Vocabulary Notes Yet</h3>
            <p className="mt-2 text-sm text-muted-foreground">
                Add a new word using the form above to start your collection.
            </p>
        </div>
    );
  }

  const handleDelete = (noteId: string) => {
    if (!user) return;
    deleteVocabularyNote(user.uid, noteId);
  }

  return (
    <div className="space-y-4">
      {notes.map((note) => (
        <Card key={note.id} className="animate-in fade-in-50">
          <CardHeader className="flex flex-row items-start justify-between">
            <div>
              <CardTitle className="font-headline">{note.word}</CardTitle>
              <CardDescription>{note.meaning}</CardDescription>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 shrink-0 text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
              onClick={() => handleDelete(note.id)}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </CardHeader>
          {note.exampleSentence && (
            <CardContent>
              <p className="text-sm italic text-muted-foreground">
                &ldquo;{note.exampleSentence}&rdquo;
              </p>
            </CardContent>
          )}
        </Card>
      ))}
    </div>
  );
}
