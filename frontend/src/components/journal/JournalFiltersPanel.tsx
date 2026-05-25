import type { JournalFilters } from '../../types/journal';
import { DateInput } from '../ui/DateInput';
import { Select } from '../ui/Select';

interface JournalFiltersPanelProps {
  filters: JournalFilters;
  onChange: (filters: JournalFilters) => void;
}

export function JournalFiltersPanel({
  filters,
  onChange,
}: JournalFiltersPanelProps) {
  const update = (patch: Partial<JournalFilters>) => {
    onChange({ ...filters, ...patch });
  };

  return (
    <div className="flex flex-wrap items-end gap-4 rounded-xl border border-gray-200 bg-white p-4">
      <DateInput
        label="Дата от"
        name="dateFrom"
        value={filters.dateFrom}
        onChange={(dateFrom) => update({ dateFrom })}
        className="w-44"
      />
      <DateInput
        label="Дата до"
        name="dateTo"
        value={filters.dateTo}
        onChange={(dateTo) => update({ dateTo })}
        className="w-44"
      />
      <Select
        label="Сортировка"
        name="sortOrder"
        value={filters.sortOrder}
        onChange={(e) =>
          update({ sortOrder: e.target.value as 'asc' | 'desc' })
        }
        options={[
          { value: 'desc', label: 'Сначала новые' },
          { value: 'asc', label: 'Сначала старые' },
        ]}
        className="w-48"
      />
    </div>
  );
}
