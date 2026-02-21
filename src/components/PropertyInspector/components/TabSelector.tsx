import React from 'react';

interface TabSelectorProps {
  value: string;
  onChange: (value: string) => void;
  options: string[];
}

export const TabSelector: React.FC<TabSelectorProps> = ({ value, onChange, options }) => (
  <div className="flex border border-border rounded-md overflow-hidden bg-background">
    {options.map((tab, i) => (
      <button
        key={tab}
        type="button"
        onClick={() => onChange(tab)}
        className={`px-3 py-1 text-[9px] font-bold transition-all ${
          value === tab 
            ? 'bg-primary text-primary-foreground' 
            : 'text-muted-foreground hover:bg-secondary'
        } ${i > 0 ? 'border-l border-border' : ''}`}
      >
        {tab}
      </button>
    ))}
  </div>
);
