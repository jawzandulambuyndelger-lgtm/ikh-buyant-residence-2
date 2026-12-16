import { createSession, SESSION_COOKIE, sessionCookieOptions, verifyCredentials } from "@/lib/server/auth";
import { ApiError, apiFailure, jsonBody, limitRequest, privateJson, requestAddress, sameOrigin } from "@/lib/server/http";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    sameOrigin(request);
    await limitRequest("login", requestAddress(request), 8, 15 * 60 * 1000);
    await limitRequest("login-global", "all", 60, 15 * 60 * 1000);
    const body = await jsonBody(request);
    if (typeof body.username !== "string" || typeof body.password !== "string" || body.username.length > 100 || body.password.length > 512) throw new ApiError(400, "Нэвтрэх мэдээллээ шалгана уу.");
    if (!await verifyCredentials(body.username, body.password)) throw new ApiError(401, "Нэвтрэх нэр эсвэл нууц үг буруу байна.");
    const token = await createSession();
    const response = privateJson({ authenticated: true });
    response.cookies.set(SESSION_COOKIE, token, sessionCookieOptions);
    return response;
  } catch (error) { return apiFailure(error); }
}
