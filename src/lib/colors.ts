/**
 * Color utility library for HEX, HSL, and RGB conversions, 
 * accessibility calculations, and palette generation.
 */

export interface RGB {
  r: number;
  g: number;
  b: number;
}

export interface HSL {
  h: number;
  s: number;
  l: number;
}

/**
 * Converts HSL string to HEX format.
 * @param hslStr - HSL string format: "H S% L%" or "H S L"
 * @returns HEX string format: "#RRGGBB"
 */
export const hslToHex = (hslStr: string): string => {
  try {
    const parts = hslStr.replace(/%/g, '').split(' ').map(parseFloat);
    if (parts.some(isNaN) || parts.length < 3) {
      console.warn('Invalid HSL input:', hslStr);
      return '#3b82f6';
    }

    const [h, s, l] = parts;
    const hNorm = h / 360;
    const sNorm = s / 100;
    const lNorm = l / 100;

    let r, g, b;

    if (sNorm === 0) {
      r = g = b = lNorm;
    } else {
      const hue2rgb = (p: number, q: number, t: number) => {
        if (t < 0) t += 1;
        if (t > 1) t -= 1;
        if (t < 1/6) return p + (q - p) * 6 * t;
        if (t < 1/2) return q;
        if (t < 2/3) return p + (q - p) * (2/3 - t) * 6;
        return p;
      };

      const q = lNorm < 0.5 ? lNorm * (1 + sNorm) : lNorm + sNorm - lNorm * sNorm;
      const p = 2 * lNorm - q;
      r = hue2rgb(p, q, hNorm + 1/3);
      g = hue2rgb(p, q, hNorm);
      b = hue2rgb(p, q, hNorm - 1/3);
    }

    const toHex = (x: number) => Math.round(x * 255).toString(16).padStart(2, '0');
    return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
  } catch (error) {
    console.error('HSL to HEX conversion error:', error);
    return '#3b82f6';
  }
};

/**
 * Converts HEX color to HSL string.
 * @param hex - HEX string: "#RRGGBB" or "RRGGBB"
 * @returns HSL string format: "H S% L%"
 */
export const hexToHsl = (hex: string): string => {
  try {
    const hsl = hexToHslObject(hex);
    return `${hsl.h} ${hsl.s}% ${hsl.l}%`;
  } catch (error) {
    console.error('HEX to HSL conversion error:', error);
    return '217 91% 60%';
  }
};

/**
 * Converts HEX color to HSL object.
 */
export const hexToHslObject = (hex: string): HSL => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!result) {
    throw new Error(`Invalid HEX input: ${hex}`);
  }

  const r = parseInt(result[1], 16) / 255;
  const g = parseInt(result[2], 16) / 255;
  const b = parseInt(result[3], 16) / 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0, s = 0, l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      case b: h = (r - g) / d + 4; break;
    }
    h /= 6;
  }

  return {
    h: Math.round(h * 360),
    s: Math.round(s * 100),
    l: Math.round(l * 100)
  };
};

/**
 * Calculates relative luminance for WCAG contrast.
 */
export const getLuminance = (color: string): number => {
  let r, g, b;

  if (color.startsWith('#')) {
    const hex = color.replace('#', '');
    r = parseInt(hex.substring(0, 2), 16) / 255;
    g = parseInt(hex.substring(2, 4), 16) / 255;
    b = parseInt(hex.substring(4, 6), 16) / 255;
  } else if (color.includes(' ')) {
    // Assume HSL string
    const hex = hslToHex(color);
    return getLuminance(hex);
  } else {
    return 0;
  }

  const [rs, gs, bs] = [r, g, b].map(c => 
    c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)
  );

  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
};

/**
 * Calculates contrast ratio between two colors.
 */
export const calculateContrastRatio = (color1: string, color2: string): number => {
  try {
    const lum1 = getLuminance(color1);
    const lum2 = getLuminance(color2);
    const lighter = Math.max(lum1, lum2);
    const darker = Math.min(lum1, lum2);
    return (lighter + 0.05) / (darker + 0.05);
  } catch {
    return 4.5; // Safe fallback
  }
};

/**
 * Check if contrast meets WCAG standards.
 */
export const meetsContrastRequirements = (
  textColor: string, 
  backgroundColor: string
): { meets: boolean; ratio: number; level: 'AAA' | 'AA' | 'fail' } => {
  const ratio = calculateContrastRatio(textColor, backgroundColor);
  
  return {
    meets: ratio >= 4.5,
    ratio: Math.round(ratio * 100) / 100,
    level: ratio >= 7 ? 'AAA' : ratio >= 4.5 ? 'AA' : 'fail'
  };
};

/**
 * Generates a harmonious color palette from a base color.
 */
export const generatePalette = (baseHex: string) => {
  const hsl = hexToHslObject(baseHex);
  
  return {
    analogous: [
      hslToHex(`${(hsl.h + 30) % 360} ${hsl.s}% ${hsl.l}%`),
      baseHex,
      hslToHex(`${(hsl.h - 30 + 360) % 360} ${hsl.s}% ${hsl.l}%`),
    ],
    complementary: [
      baseHex,
      hslToHex(`${(hsl.h + 180) % 360} ${hsl.s}% ${hsl.l}%`),
    ],
    triadic: [
      baseHex,
      hslToHex(`${(hsl.h + 120) % 360} ${hsl.s}% ${hsl.l}%`),
      hslToHex(`${(hsl.h + 240) % 360} ${hsl.s}% ${hsl.l}%`),
    ],
  };
};
