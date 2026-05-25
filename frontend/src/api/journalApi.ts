import type {
  JournalEntry,
  JournalEntryFormData,
  JournalFilters,
  WorkType,
} from '../types/journal';

const API_BASE = '/api';

async function request<T>(url: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE}${url}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ detail: 'Ошибка сервера' }));
    throw new Error(
      typeof error.detail === 'string'
        ? error.detail
        : 'Не удалось выполнить запрос',
    );
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json();
}

export const journalApi = {
  getWorkTypes(): Promise<WorkType[]> {
    return request('/work-types');
  },

  getEntries(filters: JournalFilters): Promise<JournalEntry[]> {
    const params = new URLSearchParams();
    if (filters.dateFrom) params.set('date_from', filters.dateFrom);
    if (filters.dateTo) params.set('date_to', filters.dateTo);
    params.set('sort_order', filters.sortOrder);
    const query = params.toString();
    return request(`/journal-entries?${query}`);
  },

  createEntry(data: JournalEntryFormData): Promise<JournalEntry> {
    return request('/journal-entries', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  updateEntry(id: number, data: JournalEntryFormData): Promise<JournalEntry> {
    return request(`/journal-entries/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },

  deleteEntry(id: number): Promise<void> {
    return request(`/journal-entries/${id}`, { method: 'DELETE' });
  },
};
