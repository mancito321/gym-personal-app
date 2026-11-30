import type { ApiMeta } from "@/lib/schemas/api.schema";

const DATABASE_CACHE =
  "public, s-maxage=3600, stale-while-revalidate=86400";
const NO_STORE = "no-store, no-cache, must-revalidate, max-age=0";

export function cacheControlForSource(source: ApiMeta["source"] | undefined): string {
  return source === "database" ? DATABASE_CACHE : NO_STORE;
}

export const noStoreHeaders = {
  "Cache-Control": NO_STORE,
  Pragma: "no-cache",
  Expires: "0",
} as const;
