import React from 'react';

interface BreakpointSelectorProps {
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
}

export const BreakpointSelector: React.FC<BreakpointSelectorProps> = ({
  value,
  onChange,
  options
}) => (
  <div className="flex border border-border rounded-md overflow-hidden h-6">
    {options.map((opt, i) => (
      <button
        key={opt.value}
        type="button"
        onClick={() => onChange(opt.value)}
        className={`px-2 text-[9px] font-medium transition-all ${
          value === opt.value 
            ? 'bg-primary text-primary-foreground' 
            : 'bg-card text-muted-foreground hover:bg-secondary'
        } ${i > 0 ? 'border-l border-border' : ''}`}
      >
        {opt.label}
      </button>
    ))}
  </div>
);
