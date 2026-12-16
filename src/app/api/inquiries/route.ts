import { apiFailure, jsonBody, limitRequest, privateJson, requestAddress, sameOrigin } from "@/lib/server/http";
import { saveInquiry } from "@/lib/server/inquiry-service";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    sameOrigin(request, false);
    await limitRequest("inquiry", requestAddress(request), 5, 15 * 60 * 1000);
    await limitRequest("inquiry-global", "all", 100, 60 * 1000);
    const receipt = await saveInquiry(await jsonBody(request), request.headers.get("idempotency-key"));
    return privateJson({ saved: true, id: receipt.id }, 201);
  } catch (error) { return apiFailure(error); }
}
