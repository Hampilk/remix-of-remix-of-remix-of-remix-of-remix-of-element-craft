import React, { useState, useCallback } from 'react';
import { Palette, Download, Upload, RotateCcw, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Accordion } from '@/components/ui/accordion';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { useTheme } from '@/contexts/ThemeContext';
import { AppearanceSection } from './sections/AppearanceSection';
import { ShapeSection } from './sections/ShapeSection';
import { ColorSection } from './sections/ColorSection';
import { SolidSection } from './sections/SolidSection';
import { EffectsSection } from './sections/EffectsSection';
import { AdvancedSection } from './sections/AdvancedSection';
import { SizesSection } from './sections/SizesSection';
import { exportTheme, importTheme } from '../utils/exportImport';

export const ThemeCustomizer: React.FC = () => {
  const { theme, updateTheme, resetTheme } = useTheme();
  const [openAccordions, setOpenAccordions] = useState<string[]>([
    'theme', 'shape', 'color', 'solid', 'effects', 'advanced', 'sizes'
  ]);
  const [error, setError] = useState<string | null>(null);

  const handleExport = useCallback(() => {
    try {
      const { url, fileName } = exportTheme(theme);
      const link = document.createElement('a');
      link.href = url;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      setError(null);
    } catch (err) {
      console.error('Theme export failed:', err);
      setError('Nem sikerült exportálni a témát. Kérlek próbáld újra.');
    }
  }, [theme]);

  const handleImport = useCallback(() => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json,application/json';
    input.style.display = 'none';
    
    input.onchange = async (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (!file) return;

      try {
        const imported = await importTheme(file);
        updateTheme(imported);
        setError(null);
      } catch (err) {
        console.error('Theme import failed:', err);
        setError('Érvénytelen téma fájl. Kérlek ellenőrizd, hogy helyes JSON formátumú-e.');
      }
    };

    document.body.appendChild(input);
    input.click();
    document.body.removeChild(input);
  }, [updateTheme]);

  const handleReset = useCallback(() => {
    if (window.confirm('Biztosan visszaállítod a témát az alapértelmezett értékekre?')) {
      resetTheme();
      setError(null);
    }
  }, [resetTheme]);

  return (
    <div className="bg-card border border-border rounded-2xl shadow-lg w-80 max-h-[650px] flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border py-3 px-4 bg-gradient-to-r from-secondary/50 to-secondary/30 rounded-t-2xl flex-shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
            <Palette className="w-4 h-4 text-primary" />
          </div>
          <h3 className="text-sm font-semibold text-foreground">Téma Testreszabás</h3>
        </div>
        <div className="flex items-center gap-1">
          <Button 
            variant="ghost" 
            size="icon" 
            className="h-8 w-8 hover:bg-secondary" 
            onClick={handleImport} 
            title="Téma importálása"
            aria-label="Téma importálása JSON fájlból"
          >
            <Upload className="w-4 h-4" />
          </Button>
          <Button 
            variant="ghost" 
            size="icon" 
            className="h-8 w-8 hover:bg-secondary" 
            onClick={handleExport} 
            title="Téma exportálása"
            aria-label="Téma exportálása JSON fájlba"
          >
            <Download className="w-4 h-4" />
          </Button>
          <Button 
            variant="ghost" 
            size="icon" 
            className="h-8 w-8 hover:bg-destructive/10 hover:text-destructive" 
            onClick={handleReset} 
            title="Alapértelmezett visszaállítása"
            aria-label="Téma visszaállítása alapértelmezettre"
          >
            <RotateCcw className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Error Alert */}
      {error && (
        <div className="p-3 flex-shrink-0">
          <Alert variant="destructive" className="py-2">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription className="text-xs ml-2">{error}</AlertDescription>
          </Alert>
        </div>
      )}

      {/* Content - Scrollable */}
      <div className="p-4 overflow-y-auto flex-1 space-y-2">
        <Accordion type="multiple" value={openAccordions} onValueChange={setOpenAccordions} className="space-y-2">
          <AppearanceSection />
          <ShapeSection />
          <ColorSection />
          <SolidSection />
          <EffectsSection />
          <AdvancedSection />
          <SizesSection />
        </Accordion>
      </div>

      {/* Footer */}
      <div className="border-t border-border py-2 px-4 bg-secondary/20 rounded-b-2xl flex-shrink-0">
        <p className="text-[10px] text-muted-foreground text-center">
          Személyre szabd a teljes felhasználói élményt
        </p>
      </div>
    </div>
  );
};
