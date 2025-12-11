const WINDOW_MS = 60_000;
const MAX_HITS = Number(process.env.LOGO_FORGE_RATE_LIMIT ?? 20);

const hits = new Map<string, number[]>();

export function rateLimit(key: string) {
  const now = Date.now();
  const windowStart = now - WINDOW_MS;
  const existing = hits.get(key) ?? [];
  const filtered = existing.filter((timestamp) => timestamp > windowStart);
  if (filtered.length >= MAX_HITS) {
    hits.set(key, filtered);
    return { ok: false, remaining: 0 };
  }
  filtered.push(now);
  hits.set(key, filtered);
  return { ok: true, remaining: Math.max(0, MAX_HITS - filtered.length) };
}
