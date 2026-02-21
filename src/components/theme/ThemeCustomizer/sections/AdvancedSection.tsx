import React from 'react';
import { Settings2 } from 'lucide-react';
import { AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Slider } from '@/components/ui/slider';
import { useTheme, SurfaceStyle, DataStyle, TransitionStyle } from '@/contexts/ThemeContext';
import { ToggleGroup } from '../../components/ToggleGroup';

export const AdvancedSection: React.FC = () => {
  const { theme, updateTheme } = useTheme();

  return (
    <AccordionItem value="advanced" className="border border-border rounded-xl px-4 bg-card/50">
      <AccordionTrigger className="py-3 text-sm font-semibold hover:no-underline">
        <div className="flex items-center gap-2">
          <Settings2 className="w-4 h-4 text-primary" />
          Haladó
        </div>
      </AccordionTrigger>
      <AccordionContent className="pb-4 space-y-5">
        <div>
          <label className="text-xs text-muted-foreground mb-2 block font-medium">Felület Típusa</label>
          <ToggleGroup 
            options={['filled', 'translucent'] as SurfaceStyle[]}
            value={theme.surface}
            onChange={(val) => updateTheme({ surface: val })}
            aria-label="Válassz felület típust"
          />
        </div>
        
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-xs text-muted-foreground font-medium">UI Méretezés</label>
            <span className="text-xs font-semibold px-2 py-0.5 rounded bg-primary/10 text-primary" id="scaling-value">
              {theme.scaling}%
            </span>
          </div>
          <Slider 
            value={[theme.scaling]} 
            onValueChange={([val]) => updateTheme({ scaling: val })}
            min={90}
            max={110}
            step={5}
            className="w-full"
            aria-labelledby="scaling-value"
          />
        </div>

        <div>
          <label className="text-xs text-muted-foreground mb-2 block font-medium">Adat Vizualizáció</label>
          <ToggleGroup 
            options={['categorical', 'divergent', 'sequential'] as DataStyle[]}
            value={theme.dataStyle}
            onChange={(val) => updateTheme({ dataStyle: val })}
            renderOption={(opt) => opt.slice(0, 3).toUpperCase()}
            aria-label="Válassz adat vizualizációs stílust"
          />
        </div>

        <div>
          <label className="text-xs text-muted-foreground mb-2 block font-medium">Átmenetek</label>
          <ToggleGroup 
            options={['all', 'micro', 'macro', 'none'] as TransitionStyle[]}
            value={theme.transition}
            onChange={(val) => updateTheme({ transition: val })}
            aria-label="Válassz átmenet típust"
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-xs text-muted-foreground font-medium">Keret Vastagság</label>
            <span className="text-xs font-semibold px-2 py-0.5 rounded bg-primary/10 text-primary" id="border-width-value">
              {theme.borderWidth}px
            </span>
          </div>
          <Slider 
            value={[theme.borderWidth]} 
            onValueChange={([val]) => updateTheme({ borderWidth: val })}
            min={0}
            max={4}
            step={1}
            className="w-full"
            aria-labelledby="border-width-value"
          />
        </div>
      </AccordionContent>
    </AccordionItem>
  );
};
