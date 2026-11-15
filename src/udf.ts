import type { DataFeed } from '@tradecanvas/chart';

/** What `udfFeed` returns: a DataFeed that can say when the server's /config has answered. */
type UdfFeed = DataFeed & { ready(): Promise<unknown> };
type UdfFeedFactory = (options: { url: string }) => UdfFeed;

/**
 * A feed reading a UDF server (`/config`, `/symbols`, `/search`, `/history`),
 * or `null` when the installed @tradecanvas/chart has no `udfFeed`.
 *
 * `udfFeed` arrived in @tradecanvas/chart 2.10.0. This looks it up at run time
 * so the starter still builds against 2.9.x. On 2.10.0 or later you can write
 * `import { udfFeed } from '@tradecanvas/chart'` instead.
 */
export async function createUdfFeed(url: string): Promise<UdfFeed | null> {
  const lib: Record<string, unknown> = await import('@tradecanvas/chart');
  const make = lib['udfFeed'];
  if (typeof make !== 'function') return null;
  const feed = (make as UdfFeedFactory)({ url });
  // Wait for /config, so the chart knows which timeframes the server serves.
  await feed.ready();
  return feed;
}
