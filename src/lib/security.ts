import crypto from "node:crypto";
import path from "node:path";

const globalForSecrets = globalThis as unknown as {
  __sheetcraftAppSecret?: string;
  __sheetcraftWebhookSecret?: string;
};

const APP_SECRET =
  process.env.SHEETCRAFT_SECRET ||
  (globalForSecrets.__sheetcraftAppSecret ??= crypto.randomBytes(32).toString("hex"));

const WEBHOOK_SECRET =
  process.env.SHEETCRAFT_WEBHOOK_SECRET ||
  (globalForSecrets.__sheetcraftWebhookSecret ??= crypto.randomBytes(32).toString("hex"));

export const PRIVATE_STORAGE_ROOT = path.join(process.cwd(), "storage", "products");

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const [salt, keyHex] = storedHash.split(":");
  if (!salt || !keyHex) return false;
  const derived = crypto.scryptSync(password, salt, 64);
  const keyBuf = Buffer.from(keyHex, "hex");
  if (derived.length !== keyBuf.length) return false;
  return crypto.timingSafeEqual(derived, keyBuf);
}

export interface SessionPayload {
  userId: string;
  email: string;
  name: string;
  role: "customer" | "admin";
  exp: number;
}

export function signSessionToken(payload: Omit<SessionPayload, "exp">): string {
  const fullPayload: SessionPayload = {
    ...payload,
    exp: Date.now() + 7 * 24 * 60 * 60 * 1000,
  };
  const encoded = Buffer.from(JSON.stringify(fullPayload)).toString("base64url");
  const sig = crypto
    .createHmac("sha256", APP_SECRET)
    .update(encoded)
    .digest("base64url");
  return `${encoded}.${sig}`;
}

export function verifySessionToken(token: string | undefined): SessionPayload | null {
  if (!token) return null;
  const [encoded, sig] = token.split(".");
  if (!encoded || !sig) return null;
  const expectedSig = crypto
    .createHmac("sha256", APP_SECRET)
    .update(encoded)
    .digest("base64url");
  const a = Buffer.from(sig);
  const b = Buffer.from(expectedSig);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return null;
  }
  try {
    const parsed = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8")) as SessionPayload;
    if (!parsed.exp || parsed.exp < Date.now()) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function signWebhookPayload(rawBody: string): string {
  return crypto
    .createHmac("sha256", WEBHOOK_SECRET)
    .update(rawBody)
    .digest("hex");
}

export function verifyWebhookSignature(rawBody: string, signatureHex: string | null): boolean {
  if (!signatureHex) return false;
  const expected = signWebhookPayload(rawBody);
  const a = Buffer.from(signatureHex, "utf8");
  const b = Buffer.from(expected, "utf8");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export interface DownloadTokenPayload {
  downloadId: string;
  orderId: string;
  fileId: string;
  exp: number;
}

export function signDownloadToken(payload: DownloadTokenPayload): string {
  const encoded = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const sig = crypto
    .createHmac("sha256", APP_SECRET)
    .update(`dl:${encoded}`)
    .digest("base64url");
  return `${encoded}.${sig}`;
}

export function verifyDownloadToken(token: string): DownloadTokenPayload | null {
  const [encoded, sig] = token.split(".");
  if (!encoded || !sig) return null;
  const expected = crypto
    .createHmac("sha256", APP_SECRET)
    .update(`dl:${encoded}`)
    .digest("base64url");
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return null;
  }
  try {
    const parsed = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8")) as DownloadTokenPayload;
    if (!parsed.exp || parsed.exp < Date.now()) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function resolvePrivateAssetPath(relativeFilePath: string): string | null {
  const cleanName = path.basename(relativeFilePath);
  if (cleanName !== relativeFilePath) return null;
  const resolved = path.resolve(PRIVATE_STORAGE_ROOT, cleanName);
  if (!resolved.startsWith(PRIVATE_STORAGE_ROOT + path.sep)) return null;
  return resolved;
}

// Simple sliding-window rate limiter for sensitive endpoints (auth, checkout, contact)
const rateBuckets = new Map<string, { count: number; resetAt: number }>();

export function checkRateLimit(key: string, maxRequests = 30, windowMs = 60_000): boolean {
  const now = Date.now();
  const entry = rateBuckets.get(key);
  if (!entry || entry.resetAt <= now) {
    rateBuckets.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (entry.count >= maxRequests) {
    return false;
  }
  entry.count += 1;
  return true;
}
