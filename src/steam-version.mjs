// The game's current public version, read from the newest Steam post whose title names a version
// (for example "v2.0.20" or "Version 2.0.13"). No imports, so config.mjs can use it safely.
export const versionIn = (title = '') => title.match(/\b(?:v|version\s*)(\d+\.\d+\.\d+(?:\.\d+)?)\b/i)?.[1] || null;

export function currentVersion(posts = [], fallback = null) {
  const newest = [...posts].filter((post) => versionIn(post.title)).sort((a, b) => Date.parse(b.date) - Date.parse(a.date))[0];
  return newest ? versionIn(newest.title) : fallback;
}

// Compares dotted versions number by number (2.0.20.1 is newer than 2.0.20). Either may be null.
export function newerVersion(a, b) {
  if (!a || !b) return a || b;
  const x = a.split('.').map(Number), y = b.split('.').map(Number);
  for (let i = 0; i < Math.max(x.length, y.length); i++) if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0) ? a : b;
  return a;
}
