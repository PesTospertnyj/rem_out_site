import type { APIRoute } from 'astro';
import { h, iconNode, renderSvg, toPng, SITE_BG } from '../lib/og';

export const GET: APIRoute = async () => {
  // iOS заливает прозрачность чёрным, поэтому кладём иконку на сплошной фон сайта.
  const svg = await renderSvg(
    h({ width: 180, height: 180, backgroundColor: SITE_BG.light, alignItems: 'center', justifyContent: 'center' }, [
      iconNode('light', 180),
    ]),
    180,
    180,
  );
  return new Response(new Uint8Array(await toPng(svg)), { headers: { 'Content-Type': 'image/png' } });
};
