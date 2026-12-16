import "server-only";

import { createHash, randomBytes, scrypt as scryptCallback, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ApiError } from "./http";
import { readDatabase, updateDatabase, type StoredSession } from "./storage";

const scrypt = promisify(scryptCallback);
const DURATION = 8 * 60 * 60 * 1000;
export const SESSION_COOKIE = process.env.NODE_ENV === "production" ? "__Host-ibr_admin" : "ibr_admin";

function credentials() {
  const username = process.env.ADMIN_USERNAME;
  const password = process.env.ADMIN_PASSWORD;
  const hash = process.env.ADMIN_PASSWORD_HASH;
  if (!username || (!password && !hash)) throw new ApiError(503, "Админ нэвтрэх тохиргоо хийгдээгүй байна.");
  if (hash && !/^scrypt\$[a-f0-9]{32}\$[a-f0-9]{128}$/.test(hash)) throw new ApiError(503, "Админ нэвтрэх тохиргоо буруу байна.");
  return { username, password, hash, version: createHash("sha256").update(`${username}\0${hash || password}`).digest("hex") };
}

function equalText(a: string, b: string) {
  return timingSafeEqual(createHash("sha256").update(a).digest(), createHash("sha256").update(b).digest());
}

export async function verifyCredentials(username: string, password: string) {
  const config = credentials();
  let salt: string, expected: Buffer;
  if (config.hash) {
    const parts = config.hash.split("$");
    salt = parts[1];
    expected = Buffer.from(parts[2], "hex");
  } else {
    // Environment plaintext is supported for local setup, never stored in JSON.
    salt = createHash("sha256").update(config.username).digest("hex").slice(0, 32);
    expected = await scrypt(config.password!, salt, 64) as Buffer;
  }
  const actual = await scrypt(password, salt, 64) as Buffer;
  const passwordMatches = timingSafeEqual(actual, expected);
  return equalText(username, config.username) && passwordMatches;
}

export async function createSession() {
  const config = credentials();
  const token = randomBytes(32).toString("hex");
  const session: StoredSession = {
    tokenHash: createHash("sha256").update(token).digest("hex"),
    username: config.username, credentialVersion: config.version, expiresAt: Date.now() + DURATION,
  };
  await updateDatabase((state) => {
    // Keep a bounded number of concurrent sessions for this single admin account.
    state.sessions = state.sessions.slice(-19);
    state.sessions.push(session);
  });
  return token;
}

export async function getSession(token: string | undefined) {
  if (!token || !/^[a-f0-9]{64}$/.test(token)) return null;
  const config = credentials();
  const tokenHash = createHash("sha256").update(token).digest("hex");
  const state = await readDatabase();
  return state.sessions.find((session) => session.expiresAt > Date.now() &&
    equalText(session.tokenHash, tokenHash) && session.credentialVersion === config.version && session.username === config.username) || null;
}

export async function adminSession() {
  const cookieStore = await cookies();
  return getSession(cookieStore.get(SESSION_COOKIE)?.value);
}

export async function requireAdminApi() {
  const session = await adminSession();
  if (!session) throw new ApiError(401, "Админ эрхээр нэвтэрнэ үү.");
  return session;
}

export async function requireAdminPage() {
  const session = await adminSession();
  if (!session) redirect("/admin/login");
  return session;
}

export async function revokeSession(token: string | undefined) {
  if (!token) return;
  const hash = createHash("sha256").update(token).digest("hex");
  await updateDatabase((state) => { state.sessions = state.sessions.filter((session) => session.tokenHash !== hash); });
}

export const sessionCookieOptions = {
  httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict" as const,
  path: "/", maxAge: DURATION / 1000,
};
