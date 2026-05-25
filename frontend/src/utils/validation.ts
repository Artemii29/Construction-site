import type {
  JournalEntryFormData,
  FormErrors,
  WorkType,
} from '../types/journal';

export function validateJournalEntryForm(
  data: JournalEntryFormData,
): FormErrors {
  const errors: FormErrors = {};

  if (!data.execution_date) {
    errors.execution_date = 'Укажите дату выполнения';
  }

  if (!data.work_type_id || data.work_type_id <= 0) {
    errors.work_type_id = 'Выберите вид работ';
  }

  if (!data.volume || data.volume <= 0) {
    errors.volume = 'Объём должен быть больше 0';
  }

  if (!data.performer_name.trim()) {
    errors.performer_name = 'Укажите ФИО исполнителя';
  }

  return errors;
}

export function hasErrors(errors: FormErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function formatVolume(volume: number, unit: string): string {
  return `${volume} ${unit}`;
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr + 'T00:00:00').toLocaleDateString('ru-RU');
}

export function getWorkTypeUnit(
  workTypes: WorkType[],
  workTypeId: number,
): string {
  return workTypes.find((wt) => wt.id === workTypeId)?.unit ?? '';
}

export function entryToFormData(entry: {
  execution_date: string;
  work_type_id: number;
  volume: number;
  performer_name: string;
}): JournalEntryFormData {
  return {
    execution_date: entry.execution_date,
    work_type_id: entry.work_type_id,
    volume: entry.volume,
    performer_name: entry.performer_name,
  };
}

export const emptyFormData = (): JournalEntryFormData => ({
  execution_date: new Date().toISOString().slice(0, 10),
  work_type_id: 0,
  volume: 0,
  performer_name: '',
});
