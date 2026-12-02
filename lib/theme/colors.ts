// Theme color tokens and CSS variable injection ("Crimson & Obsidian" Red & Black theme)
export interface ThemeTokens {
  navy: string;
  saffron: string;
  steel: string;
  sand: string;
  warm: string;
  fontPair?: string;
}

export const DEFAULT_THEME: ThemeTokens = {
  navy: '#111111',
  saffron: '#C41218',
  steel: '#52525B',
  sand: '#F3F1F1',
  warm: '#FCFCFC',
  fontPair: 'Cinzel / Inter',
};

// Generates CSS variables string for injection into <head> or <html>
export function generateThemeCssVariables(theme: Partial<ThemeTokens> = {}): string {
  const current: ThemeTokens = {
    navy: theme.navy || DEFAULT_THEME.navy,
    saffron: theme.saffron || DEFAULT_THEME.saffron,
    steel: theme.steel || DEFAULT_THEME.steel,
    sand: theme.sand || DEFAULT_THEME.sand,
    warm: theme.warm || DEFAULT_THEME.warm,
  };

  return `
    :root {
      --color-navy: ${current.navy};
      --color-saffron: ${current.saffron};
      --color-steel: ${current.steel};
      --color-sand: ${current.sand};
      --color-warm: ${current.warm};
      --color-saffron-hover: ${adjustColorBrightness(current.saffron, -15)};
      --color-navy-deep: ${adjustColorBrightness(current.navy, -20)};
      --color-navy-light: ${adjustColorBrightness(current.navy, 8)};
      --color-steel-light: ${adjustColorBrightness(current.steel, 20)};
    }
  `.replace(/\s+/g, ' ').trim();
}

// Simple color brightness adjuster for hex colors
export function adjustColorBrightness(hex: string, percent: number): string {
  const cleanHex = hex.replace('#', '');
  if (cleanHex.length !== 6) return hex;

  const num = parseInt(cleanHex, 16);
  let r = (num >> 16) + Math.round(255 * (percent / 100));
  let g = ((num >> 8) & 0x00ff) + Math.round(255 * (percent / 100));
  let b = (num & 0x0000ff) + Math.round(255 * (percent / 100));

  r = Math.min(255, Math.max(0, r));
  g = Math.min(255, Math.max(0, g));
  b = Math.min(255, Math.max(0, b));

  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}
