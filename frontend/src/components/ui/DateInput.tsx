import { useEffect, useState } from 'react';
import { formatRuInput, isoToRu, ruToIso } from '../../utils/date';

interface DateInputProps {
  label: string;
  name: string;
  value: string;
  onChange: (isoValue: string) => void;
  className?: string;
}

export function DateInput({
  label,
  name,
  value,
  onChange,
  className = '',
}: DateInputProps) {
  const [displayValue, setDisplayValue] = useState(() => isoToRu(value));
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setDisplayValue(isoToRu(value));
    setError(null);
  }, [value]);

  const commitValue = (raw: string) => {
    if (!raw.trim()) {
      setError(null);
      onChange('');
      return;
    }

    const iso = ruToIso(raw);
    if (iso === null) {
      setError('Формат: дд.мм.гггг');
      return;
    }

    setError(null);
    setDisplayValue(isoToRu(iso));
    onChange(iso);
  };

  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      <label htmlFor={name} className="text-sm font-medium text-gray-700">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type="text"
        inputMode="numeric"
        lang="ru"
        placeholder="дд.мм.гггг"
        value={displayValue}
        onChange={(e) => {
          setDisplayValue(formatRuInput(e.target.value));
          setError(null);
        }}
        onBlur={(e) => commitValue(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter') {
            commitValue(displayValue);
          }
        }}
        className={`rounded-lg border px-3 py-2 text-sm outline-none transition-colors focus:border-teal-500 focus:ring-2 focus:ring-teal-200 ${
          error ? 'border-red-400' : 'border-gray-300'
        }`}
      />
      {error && <span className="text-xs text-red-500">{error}</span>}
    </div>
  );
}
