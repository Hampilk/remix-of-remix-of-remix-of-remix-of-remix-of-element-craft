import React, { useMemo, useCallback } from 'react';
import { HexColorPicker } from 'react-colorful';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { hexToHsl, hslToHex } from '@/lib/colors';

interface ColorSwatchProps {
  color: string;
  label: string;
  onChange: (val: string) => void;
  'aria-label'?: string;
}

export const ColorSwatch = React.memo<ColorSwatchProps>(({ 
  color, 
  label, 
  onChange, 
  'aria-label': ariaLabel 
}) => {
  const handleColorChange = useCallback((hex: string) => {
    onChange(hexToHsl(hex));
  }, [onChange]);

  const hexColor = useMemo(() => hslToHex(color), [color]);

  return (
    <Popover>
      <PopoverTrigger asChild>
        <button 
          className="flex flex-col items-center gap-1.5 group focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded-lg"
          aria-label={ariaLabel || `Válassz ${label} színt`}
        >
          <div 
            className="w-10 h-10 rounded-lg border-2 border-border shadow-sm group-hover:ring-2 ring-primary/50 transition-all group-hover:scale-105"
            style={{ backgroundColor: `hsl(${color})` }}
          />
          <span className="text-[10px] text-muted-foreground font-medium">{label}</span>
        </button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-3" align="start">
        <HexColorPicker color={hexColor} onChange={handleColorChange} />
        <div className="mt-3 pt-3 border-t border-border">
          <div className="text-[10px] text-muted-foreground space-y-1">
            <div>HEX: <span className="font-mono text-foreground">{hexColor}</span></div>
            <div>HSL: <span className="font-mono text-foreground">{color}</span></div>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
});

ColorSwatch.displayName = 'ColorSwatch';
