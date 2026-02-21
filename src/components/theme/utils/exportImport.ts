import { ThemeState } from '@/contexts/ThemeContext';

export const exportTheme = (theme: ThemeState): { url: string; fileName: string } => {
  const themeData = JSON.stringify(theme, null, 2);
  const blob = new Blob([themeData], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const fileName = `theme-config-${new Date().toISOString().split('T')[0]}.json`;
  return { url, fileName };
};

export const importTheme = (file: File): Promise<Partial<ThemeState>> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const result = ev.target?.result;
        if (typeof result !== 'string') {
          throw new Error('Invalid file content');
        }
        const imported = JSON.parse(result);
        if (!imported || typeof imported !== 'object') {
          throw new Error('Invalid theme format');
        }
        resolve(imported);
      } catch (err) {
        reject(err);
      }
    };
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsText(file);
  });
};
