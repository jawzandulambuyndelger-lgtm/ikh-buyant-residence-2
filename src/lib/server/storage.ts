import "server-only";

import { randomUUID } from "node:crypto";
import { mkdir, open, readFile, rename, unlink } from "node:fs/promises";
import path from "node:path";
import { lock } from "proper-lockfile";
import { INQUIRY_STATUSES, type Inquiry } from "../inquiries";

export interface StoredSession {
  tokenHash: string;
  username: string;
  credentialVersion: string;
  expiresAt: number;
}

interface RateBucket { count: number; expiresAt: number }
export interface DatabaseState {
  version: 1;
  inquiries: Inquiry[];
  sessions: StoredSession[];
  rateLimits: Record<string, RateBucket>;
  submissions: Record<string, { id: string; digest: string; expiresAt: number }>;
}

export class StorageUnavailable extends Error {
  constructor() { super("Persistent storage is unavailable or not configured for this host."); }
}

function locations() {
  // These hosts do not guarantee durable local writes across invocations/deploys.
  if (process.env.VERCEL || process.env.NETLIFY || process.env.AWS_LAMBDA_FUNCTION_NAME) throw new StorageUnavailable();
  const directory = path.resolve(process.env.INQUIRY_DATA_DIR || path.join(process.cwd(), ".data", "inquiries"));
  const publicDirectory = path.resolve(process.cwd(), "public");
  const relative = path.relative(publicDirectory, directory);
  if (!relative || (!relative.startsWith(`..${path.sep}`) && relative !== ".." && !path.isAbsolute(relative))) throw new StorageUnavailable();
  return { directory, filename: path.join(directory, "store.json") };
}

function emptyState(): DatabaseState {
  return { version: 1, inquiries: [], sessions: [], rateLimits: {}, submissions: {} };
}

function validState(state: DatabaseState) {
  if (!state || state.version !== 1 || !Array.isArray(state.inquiries) || !Array.isArray(state.sessions) ||
    !state.rateLimits || typeof state.rateLimits !== "object" || Array.isArray(state.rateLimits) ||
    !state.submissions || typeof state.submissions !== "object" || Array.isArray(state.submissions)) return false;
  const timestamp = (value: unknown) => typeof value === "string" && Number.isFinite(Date.parse(value));
  const digest = (value: unknown) => typeof value === "string" && /^[a-f0-9]{64}$/.test(value);
  const id = (value: unknown) => typeof value === "string" && /^[a-f0-9-]{36}$/i.test(value);
  return state.inquiries.every((inquiry) => inquiry && id(inquiry.id) && typeof inquiry.name === "string" &&
    typeof inquiry.phone === "string" && typeof inquiry.message === "string" && timestamp(inquiry.createdAt) && timestamp(inquiry.updatedAt) &&
    INQUIRY_STATUSES.includes(inquiry.status) && (inquiry.apartmentType === null || /^[A-G]$/.test(inquiry.apartmentType)) &&
    (inquiry.apartmentArea === null || (typeof inquiry.apartmentArea === "number" && inquiry.apartmentArea > 0)) &&
    (inquiry.rooms === null || (Number.isSafeInteger(inquiry.rooms) && inquiry.rooms > 0))) &&
    state.sessions.every((session) => session && digest(session.tokenHash) && digest(session.credentialVersion) && typeof session.username === "string" && Number.isFinite(session.expiresAt)) &&
    Object.values(state.rateLimits).every((bucket) => bucket && Number.isSafeInteger(bucket.count) && bucket.count >= 0 && Number.isFinite(bucket.expiresAt)) &&
    Object.values(state.submissions).every((submission) => submission && id(submission.id) && digest(submission.digest) && Number.isFinite(submission.expiresAt));
}

async function load(filename: string): Promise<DatabaseState> {
  try {
    const state = JSON.parse(await readFile(filename, "utf8"));
    if (!validState(state)) throw new StorageUnavailable();
    return state;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return emptyState();
    // A corrupt store must never be replaced with an empty database.
    throw new StorageUnavailable();
  }
}

async function writeAtomic(filename: string, state: DatabaseState) {
  const temporary = `${filename}.${randomUUID()}.tmp`;
  try {
    const file = await open(temporary, "wx", 0o600);
    try { await file.writeFile(JSON.stringify(state), "utf8"); await file.sync(); }
    finally { await file.close(); }
    await rename(temporary, filename);
    // POSIX directory sync makes the rename durable as well. Windows does not
    // support opening a directory this way, but the file itself is still synced.
    if (process.platform !== "win32") {
      const directory = await open(path.dirname(filename), "r");
      try { await directory.sync(); } finally { await directory.close(); }
    }
  } catch {
    await unlink(temporary).catch(() => undefined);
    throw new StorageUnavailable();
  }
}

/** Readers see either the complete old file or the complete replacement. */
export async function readDatabase() {
  return load(locations().filename);
}

/** The lock coordinates all Node workers sharing this local, persistent disk. */
export async function updateDatabase<T>(operation: (state: DatabaseState) => T): Promise<T> {
  const { directory, filename } = locations();
  await mkdir(directory, { recursive: true, mode: 0o700 });
  const release = await lock(directory, {
    realpath: false, stale: 15_000, update: 5_000,
    retries: { retries: 40, factor: 1.3, minTimeout: 15, maxTimeout: 150 },
  });
  try {
    const state = await load(filename);
    const now = Date.now();
    state.sessions = state.sessions.filter((session) => session.expiresAt > now);
    for (const [key, bucket] of Object.entries(state.rateLimits)) if (bucket.expiresAt <= now) delete state.rateLimits[key];
    for (const [key, submission] of Object.entries(state.submissions)) if (submission.expiresAt <= now) delete state.submissions[key];
    const result = operation(state);
    await writeAtomic(filename, state);
    return result;
  } finally { await release(); }
}
