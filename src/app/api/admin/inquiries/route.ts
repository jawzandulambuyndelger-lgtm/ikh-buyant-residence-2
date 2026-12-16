import { requireAdminApi } from "@/lib/server/auth";
import { apiFailure, privateJson } from "@/lib/server/http";
import { listInquiries } from "@/lib/server/inquiry-service";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    await requireAdminApi();
    return privateJson(await listInquiries(new URL(request.url).searchParams));
  } catch (error) { return apiFailure(error); }
}
