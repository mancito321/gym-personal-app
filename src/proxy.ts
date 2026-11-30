import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { errorResponse } from "@/lib/schemas/api.schema";
import { rateLimit, rateLimitHeaders } from "@/lib/rate-limit";

export function proxy(request: NextRequest) {
  const result = rateLimit(request);
  if (!result.allowed) {
    return NextResponse.json(
      errorResponse("RATE_LIMITED", "Rate limit exceeded"),
      {
        status: 429,
        headers: rateLimitHeaders(result),
      },
    );
  }

  const response = NextResponse.next();
  const headers = rateLimitHeaders(result);
  for (const [key, value] of Object.entries(headers)) {
    response.headers.set(key, value);
  }
  return response;
}

export const config = {
  matcher: "/api/:path*",
};
