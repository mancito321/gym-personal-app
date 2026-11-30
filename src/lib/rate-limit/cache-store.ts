export type CacheItem = {
  timestamp: number;
  count: number;
};

const MAX_KEYS = 5_000;
const cacheStore = new Map<string, CacheItem>();

export function getCacheItem(key: string): CacheItem | undefined {
  return cacheStore.get(key);
}

export function setCacheItem(key: string, item: CacheItem) {
  if (!cacheStore.has(key) && cacheStore.size >= MAX_KEYS) {
    const oldest = cacheStore.keys().next().value;
    if (oldest !== undefined) {
      cacheStore.delete(oldest);
    }
  }
  cacheStore.set(key, item);
}

export function deleteCacheItem(key: string) {
  cacheStore.delete(key);
}

export function sweepExpired(windowMs: number, now = Date.now()): number {
  let removed = 0;
  for (const [key, item] of cacheStore) {
    if (item.timestamp + windowMs <= now) {
      cacheStore.delete(key);
      removed++;
    }
  }
  return removed;
}

/** @internal for tests */
export function clearCacheStore(): void {
  cacheStore.clear();
}

/** @internal for tests */
export function cacheStoreSize(): number {
  return cacheStore.size;
}
