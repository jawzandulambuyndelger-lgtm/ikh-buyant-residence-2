import { requireAdminApi } from "@/lib/server/auth";
import { apiFailure, jsonBody, privateJson, sameOrigin } from "@/lib/server/http";
import { changeInquiryStatus, deleteInquiry, findInquiry } from "@/lib/server/inquiry-service";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
type Context = { params: Promise<{ id: string }> };

export async function GET(_request: Request, context: Context) {
  try {
    await requireAdminApi();
    return privateJson({ inquiry: await findInquiry((await context.params).id) });
  } catch (error) { return apiFailure(error); }
}

export async function PATCH(request: Request, context: Context) {
  try {
    await requireAdminApi();
    sameOrigin(request);
    return privateJson({ inquiry: await changeInquiryStatus((await context.params).id, (await jsonBody(request)).status) });
  } catch (error) { return apiFailure(error); }
}

export async function DELETE(request: Request, context: Context) {
  try {
    await requireAdminApi();
    sameOrigin(request);
    await deleteInquiry((await context.params).id);
    return privateJson({ deleted: true });
  } catch (error) { return apiFailure(error); }
}
