import { readFile } from 'node:fs/promises';
import path from 'node:path';
import satori from 'satori';
import sharp from 'sharp';
import { ICON_THEMES, SITE_BG, type IconTheme } from './icon';

type Style = Record<string, string | number>;
export type Node = { type: string; props: { style: Style; children?: unknown } };

/** Мини-хелпер дерева для satori (у каждого элемента display:flex — требование satori). */
export function h(style: Style, children?: unknown, type = 'div'): Node {
  return { type, props: { style: { display: 'flex', boxSizing: 'border-box', ...style }, children } };
}

const font = (...parts: string[]) => readFile(path.join(process.cwd(), 'node_modules', ...parts));

type SatoriFont = { name: string; data: Buffer; weight: 800; style: 'normal' };
let fonts: Promise<SatoriFont[]> | undefined;

/** Кириллица лежит в отдельном файле-сабсете, поэтому у неё своё имя: в стилях пишем fontFamily: INTER. */
export const INTER = 'Inter, Inter Cyrillic';

/** Satori читает только woff/ttf/otf (не woff2), поэтому берём статический @fontsource/inter. */
export function loadFonts(): Promise<SatoriFont[]> {
  return (fonts ??= Promise.all([
    font('@fontsource/inter/files/inter-latin-800-normal.woff'),
    font('@fontsource/inter/files/inter-cyrillic-800-normal.woff'),
    font('@fontsource/jetbrains-mono/files/jetbrains-mono-latin-800-normal.woff'),
  ]).then(([latin, cyr, mono]) => [
    { name: 'Inter', data: latin, weight: 800, style: 'normal' },
    { name: 'Inter Cyrillic', data: cyr, weight: 800, style: 'normal' },
    { name: 'JetBrains Mono', data: mono, weight: 800, style: 'normal' },
  ]));
}

/** Иконка приложения: та же геометрия 120×120, что и в AppIcon.astro, умноженная на size/120. */
export function iconNode(theme: 'light' | 'dark', size: number): Node {
  const t: IconTheme = ICON_THEMES[theme];
  const k = size / 120;
  const n = (v: number) => +(v * k).toFixed(3);
  const abs = (style: Style, children?: unknown) => h({ position: 'absolute', ...style }, children);

  return h({ position: 'relative', width: size, height: size }, [
    abs({
      left: n(6), top: n(6), width: n(108), height: n(108), borderRadius: n(27),
      backgroundImage: `linear-gradient(180deg, ${t.top}, ${t.bottom})`,
      boxShadow: `0 ${n(6)}px ${n(14)}px ${n(-6)}px rgba(0,0,0,.45)`,
    }),
    abs({
      left: n(6), top: n(6), width: n(108), height: n(54),
      borderTopLeftRadius: n(27), borderTopRightRadius: n(27),
      backgroundImage: `linear-gradient(180deg, rgba(255,255,255,${t.gloss}), rgba(255,255,255,.08) 60%, rgba(255,255,255,0))`,
    }),
    abs({
      left: n(26), top: n(26), width: n(68), height: n(68), borderRadius: n(18),
      backgroundColor: t.keyFill, border: `${n(1)}px solid ${t.keyStroke}`,
      boxShadow: `0 ${n(2.5)}px ${n(5)}px rgba(11,27,77,.3)`,
    }),
    abs({
      left: 0, top: n(23), width: size, justifyContent: 'center',
      fontFamily: 'JetBrains Mono', fontWeight: 800, fontSize: n(54), lineHeight: `${n(66)}px`, color: t.fg,
    }, 'R'),
    abs({ left: n(42), top: n(80), width: n(36), height: n(5), borderRadius: n(3), backgroundColor: t.bar }),
    abs({
      left: n(6.5), top: n(6.5), width: n(107), height: n(107), borderRadius: n(26.5),
      border: `${n(1)}px solid rgba(255,255,255,.35)`,
    }),
  ]);
}

export async function renderSvg(tree: Node, width: number, height: number): Promise<string> {
  // satori принимает React-подобные элементы; наш Node структурно совместим.
  return satori(tree as unknown as Parameters<typeof satori>[0], { width, height, fonts: await loadFonts() });
}

export const toPng = (svg: string) => sharp(Buffer.from(svg)).png().toBuffer();

export { SITE_BG };
