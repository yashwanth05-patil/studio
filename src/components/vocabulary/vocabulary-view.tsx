'use client';
import AddVocabularyForm from './add-vocabulary-form';
import VocabularyList from './vocabulary-list';

export default function VocabularyView() {
  return (
    <div className="flex h-full flex-col">
      <header className="border-b p-4">
        <h2 className="text-lg font-semibold font-headline">My Vocabulary</h2>
      </header>
      <div className="flex-1 overflow-y-auto p-4">
        <div className="mx-auto max-w-4xl space-y-8">
          <AddVocabularyForm />
          <VocabularyList />
        </div>
      </div>
    </div>
  );
}
