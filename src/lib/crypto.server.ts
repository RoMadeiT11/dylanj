import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";

// ─── Password Hashing ───

export function hashPassword(password: string): string {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

export function verifyPassword(password: string, stored: string): boolean {
  const [salt, hash] = stored.split(":");
  const derived = scryptSync(password, salt ?? "", 64);
  const expected = Buffer.from(hash ?? "", "hex");
  return derived.length === expected.length && timingSafeEqual(derived, expected);
}

// ─── Session ───

export function generateToken(): string {
  return randomBytes(32).toString("hex");
}

export function getSessionCookie(token: string): string {
  return `session=${token}; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=604800`;
}

export function clearSessionCookie(): string {
  return `session=; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=0`;
}