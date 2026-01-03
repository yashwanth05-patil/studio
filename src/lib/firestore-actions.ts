'use server';

import { collection, doc, serverTimestamp, Timestamp } from 'firebase/firestore';
import { addDocumentNonBlocking, deleteDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { getFirestoreInstance } from '@/firebase/server-init';
import type { Message, VocabularyNote } from './types';

// This is a server-side action, and it needs a Firestore instance.
// We get one from our dedicated server-side initializer.
const firestore = getFirestoreInstance();

type VocabularyNoteInput = Omit<VocabularyNote, 'id' | 'userId' | 'noteDate'>;
type MessageInput = Omit<Message, 'id' | 'timestamp'>;

export async function addChatMessage(userId: string, data: MessageInput) {
    if (!userId) {
        console.error('User is not authenticated.');
        return;
    }
    const messagesCollection = collection(firestore, 'users', userId, 'messages');
    
    const newMessage = {
        ...data,
        timestamp: serverTimestamp(),
    };

    addDocumentNonBlocking(messagesCollection, newMessage);
}


export async function addVocabularyNote(userId: string, data: VocabularyNoteInput) {
  if (!userId) {
    console.error('User is not authenticated.');
    return;
  }
  const notesCollection = collection(firestore, 'users', userId, 'vocabulary_notes');
  
  const newNote = {
    ...data,
    userId: userId,
    noteDate: serverTimestamp(),
  };

  // We don't await this, letting it run in the background.
  // Error handling is done via the global error emitter inside addDocumentNonBlocking.
  addDocumentNonBlocking(notesCollection, newNote);
}

export async function deleteVocabularyNote(userId: string, noteId: string) {
    if (!userId) {
        console.error('User is not authenticated.');
        return;
    }
    const noteDoc = doc(firestore, 'users', userId, 'vocabulary_notes', noteId);
    deleteDocumentNonBlocking(noteDoc);
}
