import React from 'react';
import { Layers } from 'lucide-react';
import { AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Switch } from '@/components/ui/switch';
import { useTheme } from '@/contexts/ThemeContext';

export const EffectsSection: React.FC = () => {
  const { theme, updateTheme } = useTheme();

  return (
    <AccordionItem value="effects" className="border border-border rounded-xl px-4 bg-card/50">
      <AccordionTrigger className="py-3 text-sm font-semibold hover:no-underline">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-primary" />
          Effektek
        </div>
      </AccordionTrigger>
      <AccordionContent className="pb-4 space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1">
            <span className="text-xs font-medium block mb-0.5">Mélység Effekt</span>
            <p className="text-[10px] text-muted-foreground leading-relaxed">
              3D mélység hozzáadása a beviteli mezőkhöz
            </p>
          </div>
          <Switch 
            checked={theme.depthEffect} 
            onCheckedChange={(val) => updateTheme({ depthEffect: val })}
            aria-label="Mélység effekt ki/be kapcsolása"
          />
        </div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1">
            <span className="text-xs font-medium block mb-0.5">Zaj Effekt</span>
            <p className="text-[10px] text-muted-foreground leading-relaxed">
              Finom zajminta hozzáadása a mezőkhöz
            </p>
          </div>
          <Switch 
            checked={theme.noiseEffect} 
            onCheckedChange={(val) => updateTheme({ noiseEffect: val })}
            aria-label="Zaj effekt ki/be kapcsolása"
          />
        </div>
      </AccordionContent>
    </AccordionItem>
  );
};
