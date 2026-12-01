# RemOut — landing page

A static [Astro](https://astro.build) site for [RemOut](https://github.com/PesTospertnyj/rem_out), a macOS menu bar utility
that remembers the keyboard layout for each app and restores it when you switch back.

No UI frameworks, no Tailwind: plain CSS with custom properties. JavaScript is used only for the theme toggle.

## Commands

| Command           | Action                                  |
| :---------------- | :-------------------------------------- |
| `npm install`     | Install dependencies                    |
| `npm run dev`     | Start the dev server on `localhost:4321` |
| `npm run build`   | Build the static site into `./dist/`    |
| `npm run preview` | Preview the production build locally    |

Requires Node.js ≥ 22.23.4.

## Project structure

```
src/content/           copy: en.ts (source of truth and the Copy type), uk.ts, ru.ts
src/i18n.ts            locale list, getCopy(), localePath(), metadata for hreflang/og:locale
src/components/        Landing, Header, LangSwitcher, Hero, Features (+ features/*), Install, Cta, Footer, AppIcon, ThemeToggle
src/layouts/Layout.astro   <head>, SEO, inline theme script
src/styles/global.css  light/dark theme tokens and base styles
src/lib/               links, version from the GitHub release, icon geometry, image rendering
src/pages/             index.astro (en, /), [locale]/index.astro (/uk/, /ru/) and build-time endpoints:
                       og/[locale].png (1200×630), apple-touch-icon.png (180), favicon.svg, robots.txt
```

`og/{en,uk,ru}.png`, `apple-touch-icon.png` and `favicon.svg` are drawn at build time from the same parameters as the
`AppIcon` component (`src/lib/icon.ts`): [satori](https://github.com/vercel/satori) builds the SVG and
[sharp](https://sharp.pixelplumbing.com) turns it into PNG. No binary files are stored in the repository.

## Languages

There are three versions: English (the default, `/`), Ukrainian (`/uk/`) and Russian (`/ru/`).
There is no automatic redirect based on the browser language; visitors switch language with the menu in the header.
Every page has `canonical`, `hreflang` (en, uk, ru, x-default), `og:locale` and its own OG image in `<head>`,
and the sitemap contains the alternate links.

To change a text, edit `src/content/<language>.ts`. The structure of `uk.ts` and `ru.ts` must match `en.ts`
(TypeScript checks this, run `npx astro check`). To add a new language, add a copy file, an entry in `src/i18n.ts`
(`LOCALES`, `LOCALE_META`) and the locale in `astro.config.mjs` (`i18n` and the sitemap options).

## App version

The meta line in `Hero` shows the version of the latest release. At build time the site requests
`api.github.com/repos/PesTospertnyj/rem_out/releases/latest`; if the request fails, it falls back to `1.0.0`.
To avoid GitHub API rate limits on CI, you can set the `GITHUB_TOKEN` environment variable.
The visitor's browser makes no external requests.

The version is frozen at build time: after a new app release, rebuild the site
(Vercel → Deployments → Redeploy, or a deploy hook).

## Deploying to Vercel

1. In Vercel, go to **Add New… → Project → Import** and select this repository.
2. **Framework Preset: Astro**. Keep everything else at the defaults (Build: `npm run build`, Output: `dist`). No adapter is needed.
3. Deploy.

`vercel.json` only sets `Cache-Control: immutable` on `/_astro/*`.

The site URL used for canonical links, Open Graph and the sitemap comes from environment variables:
`SITE_URL` (for example `https://remout.app` if you attach a custom domain), otherwise `VERCEL_PROJECT_PRODUCTION_URL`
(set by Vercel automatically), otherwise `http://localhost:4321`.
