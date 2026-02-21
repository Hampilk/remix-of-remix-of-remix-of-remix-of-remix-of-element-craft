import React from 'react';
import { Square, RectangleHorizontal, Circle } from 'lucide-react';
import { AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { useTheme, ShapePreset } from '@/contexts/ThemeContext';

export const ShapeSection: React.FC = () => {
  const { theme, updateTheme } = useTheme();

  return (
    <AccordionItem value="shape" className="border border-border rounded-xl px-4 bg-card/50">
      <AccordionTrigger className="py-3 text-sm font-semibold hover:no-underline">
        <div className="flex items-center gap-2">
          <Square className="w-4 h-4 text-primary" />
          Forma
        </div>
      </AccordionTrigger>
      <AccordionContent className="pb-4">
        <div className="grid grid-cols-3 gap-2" role="radiogroup" aria-label="Válassz forma stílust">
          {[
            { shape: 'sharp' as ShapePreset, icon: Square, label: 'Éles' },
            { shape: 'rounded' as ShapePreset, icon: RectangleHorizontal, label: 'Lekerekített' },
            { shape: 'full' as ShapePreset, icon: Circle, label: 'Teljes' },
          ].map(({ shape, icon: Icon, label }) => (
            <button
              key={shape}
              onClick={() => updateTheme({ shape })}
              className={`flex flex-col items-center gap-2 p-3 rounded-lg border-2 transition-all ${
                theme.shape === shape 
                  ? 'border-primary bg-primary/10 shadow-sm' 
                  : 'border-border hover:bg-secondary hover:border-secondary'
              }`}
              role="radio"
              aria-checked={theme.shape === shape}
              aria-label={label}
            >
              <Icon className={`w-5 h-5 ${theme.shape === shape ? 'text-primary' : 'text-muted-foreground'}`} />
              <span className="text-[11px] font-medium">{label}</span>
            </button>
          ))}
        </div>
      </AccordionContent>
    </AccordionItem>
  );
};
