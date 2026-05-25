import { useJournalEntries } from '../../hooks/useJournalEntries';
import { useJournalForm } from '../../hooks/useJournalForm';
import { useWorkTypes } from '../../hooks/useWorkTypes';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';
import { JournalEntryForm } from './JournalEntryForm';
import { JournalFiltersPanel } from './JournalFiltersPanel';
import { JournalTable } from './JournalTable';

export function JournalPage() {
  const { workTypes, error: workTypesError } = useWorkTypes();
  const {
    entries,
    filters,
    setFilters,
    isLoading,
    error: entriesError,
    createEntry,
    updateEntry,
    deleteEntry,
  } = useJournalEntries();

  const {
    isOpen,
    editingEntry,
    formInitialData,
    openCreate,
    openEdit,
    close,
    submit,
  } = useJournalForm({ createEntry, updateEntry });

  const error = entriesError ?? workTypesError;

  return (
    <main className="mx-auto max-w-6xl space-y-6 px-4 py-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-800">
          Записи журнала
        </h2>
        <Button onClick={openCreate}>+ Добавить запись</Button>
      </div>

      <JournalFiltersPanel filters={filters} onChange={setFilters} />

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <JournalTable
        entries={entries}
        onEdit={openEdit}
        onDelete={deleteEntry}
        isLoading={isLoading}
      />

      <Modal
        isOpen={isOpen}
        title={editingEntry ? 'Редактирование записи' : 'Новая запись'}
        onClose={close}
      >
        <JournalEntryForm
          key={editingEntry?.id ?? 'new'}
          initialData={formInitialData}
          workTypes={workTypes}
          onSubmit={submit}
          onCancel={close}
          submitLabel={editingEntry ? 'Сохранить' : 'Добавить'}
        />
      </Modal>
    </main>
  );
}
