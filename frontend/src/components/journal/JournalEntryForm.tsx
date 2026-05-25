import { FormEvent, useEffect, useState } from 'react';
import type {
  JournalEntryFormData,
  FormErrors,
  WorkType,
} from '../../types/journal';
import {
  validateJournalEntryForm,
  hasErrors,
  getWorkTypeUnit,
} from '../../utils/validation';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { Button } from '../ui/Button';

interface JournalEntryFormProps {
  initialData: JournalEntryFormData;
  workTypes: WorkType[];
  onSubmit: (data: JournalEntryFormData) => Promise<void>;
  onCancel: () => void;
  submitLabel: string;
}

export function JournalEntryForm({
  initialData,
  workTypes,
  onSubmit,
  onCancel,
  submitLabel,
}: JournalEntryFormProps) {
  const [formData, setFormData] = useState<JournalEntryFormData>(initialData);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    setFormData(initialData);
    setErrors({});
  }, [initialData]);

  const selectedUnit = getWorkTypeUnit(workTypes, formData.work_type_id);

  const handleChange = (
    field: keyof JournalEntryFormData,
    value: string | number,
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validateJournalEntryForm(formData);
    if (hasErrors(validationErrors)) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      await onSubmit(formData);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <Input
        label="Дата выполнения *"
        type="date"
        name="execution_date"
        value={formData.execution_date}
        onChange={(e) => handleChange('execution_date', e.target.value)}
        error={errors.execution_date}
      />

      <Select
        label="Вид работ *"
        name="work_type_id"
        value={formData.work_type_id || ''}
        onChange={(e) =>
          handleChange('work_type_id', Number(e.target.value))
        }
        options={workTypes.map((wt) => ({
          value: wt.id,
          label: `${wt.name} (${wt.unit})`,
        }))}
        placeholder="Выберите вид работ"
        error={errors.work_type_id}
      />

      <div className="flex gap-3">
        <Input
          label={`Объём${selectedUnit ? ` (${selectedUnit})` : ''} *`}
          type="number"
          name="volume"
          min="0"
          step="0.01"
          value={formData.volume || ''}
          onChange={(e) =>
            handleChange('volume', parseFloat(e.target.value) || 0)
          }
          error={errors.volume}
          className="flex-1"
        />
      </div>

      <Input
        label="ФИО исполнителя *"
        type="text"
        name="performer_name"
        value={formData.performer_name}
        onChange={(e) => handleChange('performer_name', e.target.value)}
        placeholder="Иванов И.И."
        error={errors.performer_name}
      />

      <div className="mt-2 flex justify-end gap-3">
        <Button type="button" variant="secondary" onClick={onCancel}>
          Отмена
        </Button>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Сохранение...' : submitLabel}
        </Button>
      </div>
    </form>
  );
}
