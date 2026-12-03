/** How long to use a manifest file before fetching it again. */
export const MANIFEST_TTL_MS = 5 * 60 * 1000;

type CachedManifest = { body: string; fetchedAt: number };

// Kept per Worker instance, so most requests don't fetch from GitHub Pages.
const manifestCache = new Map<string, CachedManifest>();

export function clearManifestCache() {
  manifestCache.clear();
}

/**
 * Fetches a manifest file from the published Storybook, e.g.
 * `./manifests/components.json` or one of the files it references.
 *
 * Files are cached for MANIFEST_TTL_MS. If a refetch fails, the last good copy
 * is used, so a GitHub Pages outage doesn't take the server down.
 */
export async function fetchManifest(
  storybookUrl: string,
  path: string,
  now = Date.now()
): Promise<string> {
  const url = new URL(path, storybookUrl);
  // Paths come from the manifests, but never fetch anything outside the
  // Storybook (e.g. a protocol-relative "//other.host/...").
  if (!url.href.startsWith(storybookUrl)) {
    throw new Error(`Refusing to fetch ${url.href}: outside ${storybookUrl}`);
  }

  const cached = manifestCache.get(url.href);
  if (cached && now - cached.fetchedAt < MANIFEST_TTL_MS) {
    return cached.body;
  }

  let response: Response;
  try {
    response = await fetch(url.href);
  } catch (error) {
    if (cached) return cached.body;
    throw error;
  }
  if (!response.ok) {
    if (cached) return cached.body;
    throw new Error(`Couldn't load ${url.href}: HTTP ${response.status}`);
  }

  const body = await response.text();
  manifestCache.set(url.href, { body, fetchedAt: now });
  return body;
}
