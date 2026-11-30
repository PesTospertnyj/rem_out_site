export type IconTheme = {
  top: string;
  bottom: string;
  fg: string;
  bar: string;
  keyFill: string;
  keyStroke: string;
  gloss: number;
};

export const ICON_THEMES: Record<'light' | 'dark', IconTheme> = {
  dark: { top: '#4a4a62', bottom: '#111124', fg: '#ffffff', bar: '#b4a6ff', keyFill: 'rgba(255,255,255,.1)', keyStroke: 'rgba(255,255,255,.4)', gloss: 0.55 },
  light: { top: '#ffffff', bottom: '#e6e3f5', fg: '#16142e', bar: '#6d4aff', keyFill: 'rgba(255,255,255,.55)', keyStroke: 'rgba(15,23,42,.18)', gloss: 0.7 },
};

export const SITE_BG = { light: '#f5f5f9', dark: '#08080e' } as const;
