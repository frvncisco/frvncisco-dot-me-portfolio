const DAY = 60 * 60 * 24;
// Must match `media-src` in next.config.mjs.
const HOST = "https://audio-ssl.itunes.apple.com/";

/**
 * The address of Apple's 30-second preview of a song, looked up again once a day, or null when
 * Apple doesn't answer. The sound itself is streamed from Apple and never stored, as its terms ask.
 */
export async function getSongPreview(trackId: string): Promise<string | null> {
  try {
    const response = await fetch(`https://itunes.apple.com/lookup?id=${trackId}`, {
      next: { revalidate: DAY },
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) return null;
    const { results } = (await response.json()) as { results?: { previewUrl?: string }[] };
    const url = results?.[0]?.previewUrl;
    return url?.startsWith(HOST) ? url : null;
  } catch {
    return null;
  }
}
