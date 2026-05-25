import { useCallback, useEffect, useState } from 'react';
import { journalApi } from '../api/journalApi';
import type {
  JournalEntry,
  JournalEntryFormData,
  JournalFilters,
} from '../types/journal';

const defaultFilters: JournalFilters = {
  dateFrom: '',
  dateTo: '',
  sortOrder: 'desc',
};

export function useJournalEntries() {
  const [filters, setFilters] = useState<JournalFilters>(defaultFilters);
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refetch = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await journalApi.getEntries(filters);
      setEntries(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ошибка загрузки');
    } finally {
      setIsLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    refetch();
  }, [refetch]);

  const createEntry = useCallback(
    async (data: JournalEntryFormData) => {
      await journalApi.createEntry(data);
      await refetch();
    },
    [refetch],
  );

  const updateEntry = useCallback(
    async (id: number, data: JournalEntryFormData) => {
      await journalApi.updateEntry(id, data);
      await refetch();
    },
    [refetch],
  );

  const deleteEntry = useCallback(
    async (entry: JournalEntry) => {
      if (!confirm(`Удалить запись от ${entry.execution_date}?`)) return;
      try {
        await journalApi.deleteEntry(entry.id);
        await refetch();
      } catch (err) {
        alert(err instanceof Error ? err.message : 'Ошибка удаления');
      }
    },
    [refetch],
  );

  return {
    entries,
    filters,
    setFilters,
    isLoading,
    error,
    createEntry,
    updateEntry,
    deleteEntry,
  };
}
