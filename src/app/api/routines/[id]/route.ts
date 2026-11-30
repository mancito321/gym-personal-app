import { NextResponse } from "next/server";
import { cacheControlForSource } from "@/lib/api/cache-headers";
import { errorResponse, okResponse } from "@/lib/schemas/api.schema";
import { routineIdParamSchema } from "@/lib/schemas/routine.schema";
import { getRoutineService } from "@/lib/services/routine.service";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(_request: Request, context: RouteContext) {
  const { id } = await context.params;
  const parsed = routineIdParamSchema.safeParse(id);

  if (!parsed.success) {
    return NextResponse.json(
      errorResponse("BAD_REQUEST", "Invalid routine id"),
      { status: 400 },
    );
  }

  const result = await getRoutineService(parsed.data);
  if (!result) {
    return NextResponse.json(
      errorResponse("NOT_FOUND", "Routine not found"),
      { status: 404 },
    );
  }

  return NextResponse.json(okResponse(result.data, result.meta), {
    headers: {
      "Cache-Control": cacheControlForSource(result.meta.source),
    },
  });
}
