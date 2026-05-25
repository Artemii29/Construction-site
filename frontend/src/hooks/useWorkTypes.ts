import { useEffect, useState } from 'react';
import { journalApi } from '../api/journalApi';
import type { WorkType } from '../types/journal';

export function useWorkTypes() {
  const [workTypes, setWorkTypes] = useState<WorkType[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    journalApi
      .getWorkTypes()
      .then(setWorkTypes)
      .catch((err) =>
        setError(err instanceof Error ? err.message : 'Ошибка загрузки справочника'),
      );
  }, []);

  return { workTypes, error };
}
