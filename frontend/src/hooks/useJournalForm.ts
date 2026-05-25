import { useState } from 'react';
import type { JournalEntry, JournalEntryFormData } from '../types/journal';
import { emptyFormData, entryToFormData } from '../utils/validation';

interface UseJournalFormOptions {
  createEntry: (data: JournalEntryFormData) => Promise<void>;
  updateEntry: (id: number, data: JournalEntryFormData) => Promise<void>;
}

export function useJournalForm({
  createEntry,
  updateEntry,
}: UseJournalFormOptions) {
  const [isOpen, setIsOpen] = useState(false);
  const [editingEntry, setEditingEntry] = useState<JournalEntry | null>(null);

  const openCreate = () => {
    setEditingEntry(null);
    setIsOpen(true);
  };

  const openEdit = (entry: JournalEntry) => {
    setEditingEntry(entry);
    setIsOpen(true);
  };

  const close = () => {
    setIsOpen(false);
    setEditingEntry(null);
  };

  const submit = async (data: JournalEntryFormData) => {
    if (editingEntry) {
      await updateEntry(editingEntry.id, data);
    } else {
      await createEntry(data);
    }
    close();
  };

  const formInitialData = editingEntry
    ? entryToFormData(editingEntry)
    : emptyFormData();

  return {
    isOpen,
    editingEntry,
    formInitialData,
    openCreate,
    openEdit,
    close,
    submit,
  };
}
