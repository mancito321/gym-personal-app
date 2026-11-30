import { NextResponse } from "next/server";
import { getInfoService } from "@/lib/services/getInfo.service";
import { noStoreHeaders } from "@/lib/api/cache-headers";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function GET() {
  const data = await getInfoService();
  console.info(`[GET /api/getinfo] hit at ${data.serverDateIso}`);

  return NextResponse.json(
    {
      ok: true,
      data,
    },
    {
      headers: noStoreHeaders,
    },
  );
}
