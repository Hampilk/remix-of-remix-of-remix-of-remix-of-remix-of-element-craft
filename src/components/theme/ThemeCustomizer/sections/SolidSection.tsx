import React from 'react';
import { Sparkles } from 'lucide-react';
import { AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { useTheme, SolidStyle, EffectStyle } from '@/contexts/ThemeContext';
import { ToggleGroup } from '../../components/ToggleGroup';

export const SolidSection: React.FC = () => {
  const { theme, updateTheme } = useTheme();

  return (
    <AccordionItem value="solid" className="border border-border rounded-xl px-4 bg-card/50">
      <AccordionTrigger className="py-3 text-sm font-semibold hover:no-underline">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-primary" />
          Solid Elemek
        </div>
      </AccordionTrigger>
      <AccordionContent className="pb-4 space-y-4">
        <div>
          <label className="text-xs text-muted-foreground mb-2 block font-medium">Gomb/Bemenet Stílus</label>
          <ToggleGroup 
            options={['color', 'inverse', 'contrast'] as SolidStyle[]}
            value={theme.solidStyle}
            onChange={(val) => updateTheme({ solidStyle: val })}
            aria-label="Válassz solid stílust az interaktív elemekhez"
          />
        </div>
        <div>
          <label className="text-xs text-muted-foreground mb-2 block font-medium">Felületi Effekt</label>
          <ToggleGroup 
            options={['flat', 'plastic'] as EffectStyle[]}
            value={theme.effectStyle}
            onChange={(val) => updateTheme({ effectStyle: val })}
            aria-label="Válassz effekt stílust"
          />
        </div>
      </AccordionContent>
    </AccordionItem>
  );
};
