const FALLBACK = '1.0.0';
const API = 'https://api.github.com/repos/PesTospertnyj/rem_out/releases/latest';

let cached: Promise<string> | undefined;

async function fetchVersion(): Promise<string> {
  try {
    const headers: Record<string, string> = {
      Accept: 'application/vnd.github+json',
      'User-Agent': 'remout-site-build',
    };
    if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    const res = await fetch(API, { headers, signal: AbortSignal.timeout(5000) });
    if (!res.ok) return FALLBACK;
    const data = (await res.json()) as { tag_name?: unknown };
    const tag = typeof data.tag_name === 'string' ? data.tag_name.replace(/^v/i, '').trim() : '';
    return /^\d+(\.\d+)*([-+][\w.]+)?$/.test(tag) ? tag : FALLBACK;
  } catch {
    return FALLBACK;
  }
}

/** Версия последнего релиза GitHub; при любой ошибке — «1.0.0». Запрашивается один раз за сборку. */
export function getVersion(): Promise<string> {
  return (cached ??= fetchVersion());
}
