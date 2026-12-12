// free signals: https://194-242-56-10.sslip.io/m/gh
import { sessionWallet } from "./db.ts";

import { readCookie } from "../../../lib/cookies.ts";
export { readCookie };

export function sessionFrom(req: Request) {
  const token = readCookie(req, "et_session");
  if (!token) return null;
  return sessionWallet(token);
}

export function sessionCookie(token: string) {
  return `et_session=${token}; HttpOnly;${process.env.NODE_ENV === "production" ? " Secure;" : ""} SameSite=Lax; Path=/; Max-Age=${30 * 24 * 3600}`;
}

export function refCookie(code: string) {
  return `et_ref=${encodeURIComponent(code)}; SameSite=Lax; Path=/; Max-Age=${30 * 24 * 3600}`;
}
