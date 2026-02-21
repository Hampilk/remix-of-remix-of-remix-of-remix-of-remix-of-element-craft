import React from 'react';
import { HexColorPicker } from 'react-colorful';
import { Input } from '../../ui/input';
import { Button } from '../../ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '../../ui/popover';

interface ColorButtonProps {
  color: string | null;
  onChange: (color: string | null) => void;
  label: string;
  'aria-label'?: string;
}

export const ColorButton: React.FC<ColorButtonProps> = ({ color, onChange, label, 'aria-label': ariaLabel }) => (
  <Popover>
    <PopoverTrigger asChild>
      <button type="button" className={`h-7 flex items-center gap-2 px-2 py-1 text-xs rounded-md border border-border bg-card hover:bg-secondary transition-colors ${!color ? 'opacity-60' : ''}`} aria-label={ariaLabel}>
        <div 
          className="w-4 h-4 rounded-full border border-border shadow-inner" 
          style={{ backgroundColor: color || 'hsl(var(--muted))' }}
        />
        <span className="text-xs truncate max-w-16">{color || `No ${label}`}</span>
      </button>
    </PopoverTrigger>
    <PopoverContent className="w-auto p-3" align="start">
      <HexColorPicker color={color || '#ffffff'} onChange={onChange} />
      <div className="flex gap-2 mt-2">
        <Input 
          value={color || ''} 
          onChange={(e) => onChange(e.target.value)}
          placeholder="#000000"
          className="h-7 text-xs font-mono flex-1"
        />
        <Button 
          variant="ghost" 
          size="sm" 
          className="h-7 text-xs px-2"
          onClick={() => onChange(null)}
        >
          Clear
        </Button>
      </div>
    </PopoverContent>
  </Popover>
);
