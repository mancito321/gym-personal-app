import { NextResponse } from "next/server";
import { cacheControlForSource } from "@/lib/api/cache-headers";
import { okResponse } from "@/lib/schemas/api.schema";
import { listRoutinesService } from "@/lib/services/routine.service";

export async function GET() {
  const result = await listRoutinesService();
  return NextResponse.json(okResponse(result.data, result.meta), {
    headers: {
      "Cache-Control": cacheControlForSource(result.meta.source),
    },
  });
}
