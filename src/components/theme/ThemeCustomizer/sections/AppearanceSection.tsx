import React from 'react';
import { Sun, Moon, Monitor } from 'lucide-react';
import { AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { useTheme, ThemeMode } from '@/contexts/ThemeContext';

export const AppearanceSection: React.FC = () => {
  const { theme, updateTheme } = useTheme();

  return (
    <AccordionItem value="theme" className="border border-border rounded-xl px-4 bg-card/50">
      <AccordionTrigger className="py-3 text-sm font-semibold hover:no-underline">
        <div className="flex items-center gap-2">
          <Sun className="w-4 h-4 text-primary" />
          Megjelenés
        </div>
      </AccordionTrigger>
      <AccordionContent className="pb-4">
        <div className="grid grid-cols-3 gap-2" role="radiogroup" aria-label="Válassz téma módot">
          {[
            { mode: 'light' as ThemeMode, icon: Sun, label: 'Világos' },
            { mode: 'dark' as ThemeMode, icon: Moon, label: 'Sötét' },
            { mode: 'system' as ThemeMode, icon: Monitor, label: 'Rendszer' },
          ].map(({ mode, icon: Icon, label }) => (
            <button
              key={mode}
              onClick={() => updateTheme({ mode })}
              className={`flex flex-col items-center gap-2 p-3 rounded-lg border-2 transition-all ${
                theme.mode === mode 
                  ? 'border-primary bg-primary/10 shadow-sm' 
                  : 'border-border hover:bg-secondary hover:border-secondary'
              }`}
              role="radio"
              aria-checked={theme.mode === mode}
              aria-label={label}
            >
              <Icon className={`w-5 h-5 ${theme.mode === mode ? 'text-primary' : 'text-muted-foreground'}`} />
              <span className="text-[11px] font-medium">{label}</span>
            </button>
          ))}
        </div>
      </AccordionContent>
    </AccordionItem>
  );
};
