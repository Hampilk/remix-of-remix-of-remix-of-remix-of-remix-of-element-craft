import React from 'react';
import { Input } from '../../ui/input';

interface IconInputProps {
  id?: string;
  icon: React.ReactNode;
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  className?: string;
  type?: string;
}

export const IconInput: React.FC<IconInputProps> = ({ 
  id,
  icon, 
  placeholder, 
  value, 
  onChange,
  className = '',
  type = 'text'
}) => (
  <div className={`relative ${className}`}>
    <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground pointer-events-none opacity-50">
      {icon}
    </div>
    <Input 
      id={id}
      type={type} 
      placeholder={placeholder} 
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="h-8 text-xs pl-8 font-mono" 
    />
  </div>
);
