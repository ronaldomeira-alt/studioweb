import { cookies } from "next/headers";
import crypto from "crypto";

const DEFAULT_ADMIN_EMAIL = process.env.ADMIN_EMAIL || "admin@studioweb.com";
const DEFAULT_ADMIN_PASS = process.env.ADMIN_PASSWORD || "admin123";
const AUTH_SECRET = process.env.AUTH_SECRET || "studioweb-secret-jwt-key-2025-secure";

export const COOKIE_NAME = "studioweb_admin_token";

export function generateToken(email: string): string {
  const payload = `${email}:${Date.now()}`;
  const signature = crypto
    .createHmac("sha256", AUTH_SECRET)
    .update(payload)
    .digest("hex");
  return Buffer.from(`${payload}:${signature}`).toString("base64");
}

export function verifyToken(token: string): boolean {
  try {
    const decoded = Buffer.from(token, "base64").toString("utf-8");
    const [email, timestampStr, signature] = decoded.split(":");
    if (!email || !timestampStr || !signature) return false;

    const payload = `${email}:${timestampStr}`;
    const expectedSignature = crypto
      .createHmac("sha256", AUTH_SECRET)
      .update(payload)
      .digest("hex");

    if (signature !== expectedSignature) return false;

    // Check expiry (7 days)
    const timestamp = parseInt(timestampStr, 10);
    const now = Date.now();
    const sevenDaysMs = 7 * 24 * 60 * 60 * 1000;
    if (now - timestamp > sevenDaysMs) return false;

    return email === DEFAULT_ADMIN_EMAIL;
  } catch {
    return false;
  }
}

export async function isAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const tokenCookie = cookieStore.get(COOKIE_NAME);
  if (!tokenCookie || !tokenCookie.value) return false;
  return verifyToken(tokenCookie.value);
}

export function validateCredentials(email: string, pass: string): boolean {
  return (
    email.trim().toLowerCase() === DEFAULT_ADMIN_EMAIL.toLowerCase() &&
    pass.trim() === DEFAULT_ADMIN_PASS
  );
}
