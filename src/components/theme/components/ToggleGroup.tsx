import React from 'react';

interface ToggleGroupProps<T extends string> {
  options: readonly T[];
  value: T;
  onChange: (val: T) => void;
  renderOption?: (opt: T) => React.ReactNode;
  'aria-label'?: string;
}

function ToggleGroupComponent<T extends string>({ 
  options, 
  value, 
  onChange,
  renderOption,
  'aria-label': ariaLabel
}: ToggleGroupProps<T>) {
  return (
    <div 
      className="inline-flex border border-border rounded-lg overflow-hidden w-full" 
      role="radiogroup" 
      aria-label={ariaLabel}
    >
      {options.map((opt) => (
        <button
          key={opt}
          onClick={() => onChange(opt)}
          className={`flex-1 px-3 py-2 text-[11px] font-medium transition-all ${
            value === opt 
              ? 'bg-primary text-primary-foreground shadow-sm' 
              : 'bg-card text-muted-foreground hover:bg-secondary hover:text-foreground'
          }`}
          role="radio"
          aria-checked={value === opt}
          aria-label={renderOption ? undefined : opt.charAt(0).toUpperCase() + opt.slice(1)}
        >
          {renderOption ? renderOption(opt) : opt.charAt(0).toUpperCase() + opt.slice(1)}
        </button>
      ))}
    </div>
  );
}

export const ToggleGroup = React.memo(ToggleGroupComponent) as typeof ToggleGroupComponent;
