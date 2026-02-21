import React from 'react';
import { Input } from '../../ui/input';

interface LabeledInputProps {
  id?: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

export const LabeledInput: React.FC<LabeledInputProps> = ({ 
  id,
  label, 
  value, 
  onChange, 
  placeholder,
  className = ''
}) => (
  <div className={`relative ${className}`}>
    <span className={`absolute left-3 top-1/2 transform -translate-y-1/2 text-[10px] font-medium text-muted-foreground pointer-events-none ${!value ? 'opacity-50' : ''}`}>
      {label}
    </span>
    <Input 
      id={id}
      type="text" 
      value={value} 
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="h-8 text-xs pl-8 font-mono" 
    />
  </div>
);
