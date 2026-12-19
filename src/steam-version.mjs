// The game's current public version, read from the newest Steam post whose title names a version
// (for example "v2.0.20" or "Version 2.0.13"). No imports, so config.mjs can use it safely.
export const versionIn = (title = '') => title.match(/\b(?:v|version\s*)(\d+\.\d+\.\d+(?:\.\d+)?)\b/i)?.[1] || null;

export function currentVersion(posts = [], fallback = null) {
  const newest = [...posts].filter((post) => versionIn(post.title)).sort((a, b) => Date.parse(b.date) - Date.parse(a.date))[0];
  return newest ? versionIn(newest.title) : fallback;
}
