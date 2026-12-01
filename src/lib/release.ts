import { RELEASES_LATEST } from './links';

const FALLBACK_VERSION = '1.0.0';
const API = 'https://api.github.com/repos/PesTospertnyj/rem_out/releases/latest';
const DOWNLOAD_PREFIX = 'https://github.com/PesTospertnyj/rem_out/releases/download/';

export interface Release {
  version: string;
  dmgUrl: string;
}

const FALLBACK: Release = { version: FALLBACK_VERSION, dmgUrl: RELEASES_LATEST };

interface GithubAsset {
  name?: unknown;
  browser_download_url?: unknown;
}

let cached: Promise<Release> | undefined;

async function fetchRelease(): Promise<Release> {
  try {
    const headers: Record<string, string> = {
      Accept: 'application/vnd.github+json',
      'User-Agent': 'remout-site-build',
    };
    if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    const res = await fetch(API, { headers, signal: AbortSignal.timeout(5000) });
    if (!res.ok) return FALLBACK;
    const data = (await res.json()) as { tag_name?: unknown; assets?: unknown };

    const tag = typeof data.tag_name === 'string' ? data.tag_name.replace(/^v/i, '').trim() : '';
    const version = /^\d+(\.\d+)*([-+][\w.]+)?$/.test(tag) ? tag : FALLBACK_VERSION;

    const assets = Array.isArray(data.assets) ? (data.assets as GithubAsset[]) : [];
    const dmg = assets.find(
      (a) =>
        typeof a.name === 'string' &&
        a.name.toLowerCase().endsWith('.dmg') &&
        typeof a.browser_download_url === 'string' &&
        a.browser_download_url.startsWith(DOWNLOAD_PREFIX),
    );

    return { version, dmgUrl: (dmg?.browser_download_url as string | undefined) ?? RELEASES_LATEST };
  } catch {
    return FALLBACK;
  }
}

/**
 * Последний релиз GitHub: версия и прямая ссылка на .dmg.
 * При любой ошибке — «1.0.0» и страница релиза. Запрашивается один раз за сборку.
 */
export function getRelease(): Promise<Release> {
  return (cached ??= fetchRelease());
}

/** Версия последнего релиза GitHub; при любой ошибке — «1.0.0». */
export async function getVersion(): Promise<string> {
  return (await getRelease()).version;
}
