import type { APIRoute } from 'astro';
import { iconNode, renderSvg } from '../lib/og';

/** Достаёт содержимое <svg> и делает id уникальными, чтобы две темы не конфликтовали. */
function inner(svg: string, prefix: string): string {
  const body = svg.replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
  return body.replace(/id="([^"]+)"/g, `id="${prefix}$1"`).replace(/url\(#([^)]+)\)/g, `url(#${prefix}$1)`);
}

export const GET: APIRoute = async () => {
  const [light, dark] = await Promise.all(
    (['light', 'dark'] as const).map((t) => renderSvg(iconNode(t, 120), 120, 120)),
  );
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120">` +
    `<style>.d{display:none}@media (prefers-color-scheme:dark){.l{display:none}.d{display:inline}}</style>` +
    `<g class="l">${inner(light, 'l-')}</g><g class="d">${inner(dark, 'd-')}</g></svg>`;
  return new Response(svg, { headers: { 'Content-Type': 'image/svg+xml' } });
};
