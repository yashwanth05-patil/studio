'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { useUser } from '@/firebase';
import { addVocabularyNote } from '@/lib/firestore-actions';
import { useToast } from '@/hooks/use-toast';
import { Plus } from 'lucide-react';

const formSchema = z.object({
  word: z.string().min(1, 'Word is required.'),
  meaning: z.string().min(1, 'Meaning is required.'),
  exampleSentence: z.string().optional(),
});

type VocabularyFormValues = z.infer<typeof formSchema>;

export default function AddVocabularyForm() {
  const { user } = useUser();
  const { toast } = useToast();
  const form = useForm<VocabularyFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      word: '',
      meaning: '',
      exampleSentence: '',
    },
  });

  const onSubmit = (values: VocabularyFormValues) => {
    if (!user) {
      toast({
        title: 'Error',
        description: 'You must be logged in to add a note.',
        variant: 'destructive',
      });
      return;
    }

    addVocabularyNote(user.uid, values);
    toast({
        title: 'Success!',
        description: `The word "${values.word}" has been added to your vocabulary.`,
    })
    form.reset();
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 rounded-lg border bg-card p-6 shadow-sm">
        <h3 className="text-lg font-medium font-headline">Add a new word</h3>
        <div className="grid gap-4 md:grid-cols-2">
            <FormField
            control={form.control}
            name="word"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Word</FormLabel>
                <FormControl>
                    <Input placeholder="e.g., Ubiquitous" {...field} />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />
            <FormField
            control={form.control}
            name="meaning"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Meaning</FormLabel>
                <FormControl>
                    <Input placeholder="e.g., Present, appearing, or found everywhere" {...field} />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />
        </div>
        <FormField
          control={form.control}
          name="exampleSentence"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Example Sentence</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="e.g., His ubiquitous influence was felt by all the family."
                  className="resize-none"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="flex justify-end">
          <Button type="submit">
            <Plus className="mr-2 h-4 w-4" />
            Add Word
          </Button>
        </div>
      </form>
    </Form>
  );
}
