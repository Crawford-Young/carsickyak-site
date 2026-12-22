// Preloaded into the e2e build and server (playwright.config.ts): the placeholder
// API key gets no videos from YouTube, so cards would never render. Requests made
// with any other key go through untouched. The items carry no thumbnail, so no test
// asks YouTube's image server for a made-up video.
const realFetch = globalThis.fetch
const CARD_COUNT = 2

globalThis.fetch = async (input, init) => {
  const url = String(input?.url ?? input)
  if (
    !url.startsWith('https://www.googleapis.com/youtube/') ||
    new Headers(init?.headers).get('x-goog-api-key') !== 'playwright-youtube-key'
  ) {
    return realFetch(input, init)
  }
  const items = Array.from({ length: CARD_COUNT }, (_, index) => ({
    snippet: {
      title: `Fixture cover ${index + 1}`,
      publishedAt: '2026-11-01T12:00:00Z',
      resourceId: { videoId: `fixture${index}` },
      thumbnails: {},
    },
  }))
  return Response.json({ items })
}
