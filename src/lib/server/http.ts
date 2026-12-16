import "server-only";

import { createHash } from "node:crypto";
import { NextResponse } from "next/server";
import { updateDatabase } from "./storage";

export class ApiError extends Error {
  constructor(public status: number, message: string, public retryAfter?: number) { super(message); }
}

export function privateJson(value: unknown, status = 200) {
  return NextResponse.json(value, {
    status,
    headers: {
      "Cache-Control": "private, no-store, max-age=0", "Vary": "Cookie",
      "X-Content-Type-Options": "nosniff", "X-Robots-Tag": "noindex, nofollow",
    },
  });
}

export function apiFailure(error: unknown) {
  const response = privateJson({ error: error instanceof ApiError ? error.message : "Сервер хүсэлтийг боловсруулж чадсангүй. Дахин оролдоно уу." }, error instanceof ApiError ? error.status : 503);
  if (error instanceof ApiError && error.retryAfter) response.headers.set("Retry-After", String(error.retryAfter));
  return response;
}

export function sameOrigin(request: Request, required = true) {
  const origin = request.headers.get("origin");
  const expected = new URL(process.env.APP_ORIGIN || request.url).origin;
  if ((required && !origin) || (origin && origin !== expected) || request.headers.get("sec-fetch-site") === "cross-site") {
    throw new ApiError(403, "Энэ хүсэлтийг зөвшөөрөхгүй.");
  }
}

export async function jsonBody(request: Request): Promise<Record<string, unknown>> {
  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) throw new ApiError(415, "JSON хүсэлт шаардлагатай.");
  if (Number(request.headers.get("content-length")) > 8192) throw new ApiError(413, "Илгээсэн мэдээлэл хэт урт байна.");
  const reader = request.body?.getReader();
  if (!reader) throw new ApiError(400, "Хүсэлтийн мэдээлэл дутуу байна.");
  let bytes = 0;
  const chunks: Uint8Array[] = [];
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > 8192) { await reader.cancel(); throw new ApiError(413, "Илгээсэн мэдээлэл хэт урт байна."); }
      chunks.push(value);
    }
    const body = JSON.parse(Buffer.concat(chunks).toString("utf8"));
    if (!body || typeof body !== "object" || Array.isArray(body)) throw new Error("Invalid JSON object");
    return body;
  } catch (error) {
    if (error instanceof ApiError) throw error;
    throw new ApiError(400, "Хүсэлтийн мэдээлэл буруу байна.");
  } finally { reader.releaseLock(); }
}

export function requestAddress(request: Request) {
  // Enable only when the trusted reverse proxy overwrites this header.
  return process.env.TRUST_PROXY === "true" ? (request.headers.get("x-forwarded-for")?.split(",")[0].trim().slice(0, 100) || "unknown") : "unknown";
}

export async function limitRequest(namespace: string, address: string, maximum: number, windowMs: number) {
  const key = createHash("sha256").update(`${namespace}:${address}`).digest("hex");
  const retryAfter = await updateDatabase((state) => {
    const bucket = state.rateLimits[key] || { count: 0, expiresAt: Date.now() + windowMs };
    if (bucket.count >= maximum) return Math.max(1, Math.ceil((bucket.expiresAt - Date.now()) / 1000));
    bucket.count++;
    state.rateLimits[key] = bucket;
    return 0;
  });
  if (retryAfter) throw new ApiError(429, "Хэт олон оролдлого хийсэн байна. Түр хүлээгээд дахин оролдоно уу.", retryAfter);
}
