import React from 'react';
import { ChevronDown } from 'lucide-react';

interface StyledSelectProps {
  id?: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
  placeholder?: string;
  className?: string;
}

export const StyledSelect: React.FC<StyledSelectProps> = ({
  id,
  value,
  onChange,
  options,
  placeholder = 'Select...',
  className = ''
}) => (
  <div className={`relative ${className}`}>
    <select 
      id={id}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full h-8 px-3 pr-8 text-xs rounded-md border border-border bg-card appearance-none cursor-pointer hover:bg-secondary transition-colors focus:outline-none focus:ring-2 focus:ring-ring"
    >
      {placeholder && <option value="" disabled>{placeholder}</option>}
      {options.map(opt => (
        <option key={opt.value} value={opt.value}>{opt.label}</option>
      ))}
    </select>
    <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground pointer-events-none" />
  </div>
);
