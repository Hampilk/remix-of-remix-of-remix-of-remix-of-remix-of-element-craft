import React from 'react';
import { Palette } from 'lucide-react';
import { AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { useTheme } from '@/contexts/ThemeContext';
import { ColorSwatch } from '../../components/ColorSwatch';
import { ToggleGroup } from '../../components/ToggleGroup';

export const ColorSection: React.FC = () => {
  const { theme, updateTheme } = useTheme();

  return (
    <AccordionItem value="color" className="border border-border rounded-xl px-4 bg-card/50">
      <AccordionTrigger className="py-3 text-sm font-semibold hover:no-underline">
        <div className="flex items-center gap-2">
          <Palette className="w-4 h-4 text-primary" />
          Színek
        </div>
      </AccordionTrigger>
      <AccordionContent className="pb-4 space-y-4">
        <div>
          <label className="text-xs text-muted-foreground mb-3 block font-medium">Brand Színek</label>
          <div className="flex justify-center gap-6">
            <ColorSwatch 
              color={theme.colors.primary} 
              label="Elsődleges" 
              onChange={(val) => updateTheme({ colors: { ...theme.colors, primary: val } })}
              aria-label="Elsődleges brand szín kiválasztása"
            />
            <ColorSwatch 
              color={theme.colors.accent} 
              label="Kiemelő" 
              onChange={(val) => updateTheme({ colors: { ...theme.colors, accent: val } })}
              aria-label="Kiemelő brand szín kiválasztása"
            />
          </div>
        </div>
        <div>
          <label className="text-xs text-muted-foreground mb-2 block font-medium">Semleges Tónus</label>
          <ToggleGroup 
            options={['slate', 'gray', 'zinc'] as const}
            value={theme.colors.neutral}
            onChange={(val) => updateTheme({ colors: { ...theme.colors, neutral: val } })}
            aria-label="Válassz semleges színtónust"
          />
        </div>
      </AccordionContent>
    </AccordionItem>
  );
};
