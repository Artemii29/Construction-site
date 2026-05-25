export interface WorkType {
  id: number;
  name: string;
  unit: string;
}

export interface JournalEntry {
  id: number;
  execution_date: string;
  work_type_id: number;
  volume: number;
  performer_name: string;
  work_type_name: string;
  work_type_unit: string;
}

export interface JournalEntryFormData {
  execution_date: string;
  work_type_id: number;
  volume: number;
  performer_name: string;
}

export interface JournalFilters {
  dateFrom: string;
  dateTo: string;
  sortOrder: 'asc' | 'desc';
}

export type FormErrors = Partial<Record<keyof JournalEntryFormData, string>>;
