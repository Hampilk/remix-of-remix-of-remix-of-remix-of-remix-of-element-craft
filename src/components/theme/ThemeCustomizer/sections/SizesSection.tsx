import React from 'react';
import { RectangleHorizontal } from 'lucide-react';
import { AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Slider } from '@/components/ui/slider';
import { useTheme } from '@/contexts/ThemeContext';

export const SizesSection: React.FC = () => {
  const { theme, updateTheme } = useTheme();

  return (
    <AccordionItem value="sizes" className="border border-border rounded-xl px-4 bg-card/50">
      <AccordionTrigger className="py-3 text-sm font-semibold hover:no-underline">
        <div className="flex items-center gap-2">
          <RectangleHorizontal className="w-4 h-4 text-primary" />
          Komponens Méretek
        </div>
      </AccordionTrigger>
      <AccordionContent className="pb-4 space-y-5">
        {/* Mezők */}
        <div>
          <label className="text-xs text-muted-foreground mb-3 block font-medium">
            Mezők <span className="text-[10px]">(gomb, bemenet, select, tab)</span>
          </label>
          <div className="grid grid-cols-5 gap-1 mb-3 p-2 bg-secondary/30 rounded-lg">
            {['xs', 'sm', 'md', 'lg', 'xl'].map((size, i) => (
              <div key={size} className="text-center">
                <div className="text-[10px] text-muted-foreground font-semibold mb-1">{size}</div>
                <div className="text-xs font-mono text-foreground">{24 + i * 8}px</div>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-muted-foreground font-medium">Alap Méret</span>
            <span className="text-xs font-semibold px-2 py-0.5 rounded bg-primary/10 text-primary" id="field-base-size-value">
              {theme.fieldBaseSize.toFixed(1)}px
            </span>
          </div>
          <Slider 
            value={[theme.fieldBaseSize]} 
            onValueChange={([val]) => updateTheme({ fieldBaseSize: val })}
            min={2}
            max={8}
            step={0.5}
            className="w-full"
            aria-labelledby="field-base-size-value"
          />
        </div>

        {/* Választók */}
        <div>
          <label className="text-xs text-muted-foreground mb-3 block font-medium">
            Választók <span className="text-[10px]">(checkbox, toggle, jelvény)</span>
          </label>
          <div className="grid grid-cols-5 gap-1 mb-3 p-2 bg-secondary/30 rounded-lg">
            {['xs', 'sm', 'md', 'lg', 'xl'].map((size, i) => (
              <div key={size} className="text-center">
                <div className="text-[10px] text-muted-foreground font-semibold mb-1">{size}</div>
                <div className="text-xs font-mono text-foreground">{16 + i * 4}px</div>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-muted-foreground font-medium">Alap Méret</span>
            <span className="text-xs font-semibold px-2 py-0.5 rounded bg-primary/10 text-primary" id="selector-base-size-value">
              {theme.selectorBaseSize.toFixed(1)}px
            </span>
          </div>
          <Slider 
            value={[theme.selectorBaseSize]} 
            onValueChange={([val]) => updateTheme({ selectorBaseSize: val })}
            min={2}
            max={8}
            step={0.5}
            className="w-full"
            aria-labelledby="selector-base-size-value"
          />
        </div>
      </AccordionContent>
    </AccordionItem>
  );
};
