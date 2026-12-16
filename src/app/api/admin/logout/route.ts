import { cookies } from "next/headers";
import { requireAdminApi, revokeSession, SESSION_COOKIE, sessionCookieOptions } from "@/lib/server/auth";
import { apiFailure, privateJson, sameOrigin } from "@/lib/server/http";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    await requireAdminApi();
    sameOrigin(request);
    const cookieStore = await cookies();
    await revokeSession(cookieStore.get(SESSION_COOKIE)?.value);
    const response = privateJson({ authenticated: false });
    response.cookies.set(SESSION_COOKIE, "", { ...sessionCookieOptions, maxAge: 0 });
    return response;
  } catch (error) { return apiFailure(error); }
}
