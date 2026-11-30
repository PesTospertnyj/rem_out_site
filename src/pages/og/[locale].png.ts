import type { APIRoute } from 'astro';
import { LOCALES, getCopy } from '../../i18n';
import { INTER, h, iconNode, renderSvg, toPng } from '../../lib/og';

const C = { bg: '#f5f5f9', sf: '#ffffff', bd: '#e2e1eb', fg: '#0d0c18', mu: '#56566a', ac: '#6d4aff' };

export const getStaticPaths = () => LOCALES.map((locale) => ({ params: { locale } }));

export const GET: APIRoute = async ({ params }) => {
  const t = getCopy(params.locale);
  const title = { fontFamily: INTER, fontWeight: 800, fontSize: 68, lineHeight: 1.04, letterSpacing: '-0.045em' };

  const tree = h(
    { width: 1200, height: 630, backgroundColor: C.bg, padding: 72, alignItems: 'center', justifyContent: 'space-between', fontFamily: INTER },
    [
      h({ flexDirection: 'column', width: 660, flexShrink: 0, gap: 28 }, [
        h({ alignItems: 'center', gap: 14 }, [
          iconNode('light', 52),
          h({ fontFamily: INTER, fontWeight: 800, fontSize: 32, letterSpacing: '-0.02em', color: C.fg }, t.brand),
        ]),
        h({ flexDirection: 'column' }, [
          h({ ...title, color: C.fg }, t.hero.titleStart),
          h({ ...title, color: C.ac }, t.hero.titleAccent),
        ]),
      ]),
      h(
        {
          width: 340, height: 340, flexShrink: 0, borderRadius: 56, backgroundColor: C.sf, border: `2px solid ${C.bd}`,
          alignItems: 'center', justifyContent: 'center',
        },
        [iconNode('light', 220)],
      ),
    ],
  );

  const svg = await renderSvg(tree, 1200, 630);
  return new Response(new Uint8Array(await toPng(svg)), { headers: { 'Content-Type': 'image/png' } });
};
