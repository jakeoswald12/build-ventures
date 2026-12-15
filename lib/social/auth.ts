import "server-only";
import { cookies } from "next/headers";
import { createHmac, timingSafeEqual } from "node:crypto";
import { createRemoteJWKSet, jwtVerify } from "jose";

/** The desk is behind DESK_PASSWORD (falls back to REVIEW_PASSWORD if that is unset). */
const COOKIE = "desk_auth";
const deskPassword = () => (process.env.DESK_PASSWORD ?? "").trim() || process.env.REVIEW_PASSWORD;
const token = (pw: string) => createHmac("sha256", pw).update("build-social-desk").digest("hex");

export async function deskAuthed(): Promise<boolean> {
  const pw = deskPassword();
  if (!pw) return false;
  const c = (await cookies()).get(COOKIE)?.value;
  if (!c) return false;
  const a = Buffer.from(c, "hex"), b = Buffer.from(token(pw), "hex");
  return a.length === b.length && timingSafeEqual(a, b);
}

export const deskPasswordSet = () => Boolean(deskPassword());

export async function deskLogin(password: string): Promise<boolean> {
  const pw = deskPassword()?.trim();
  if (!pw || password.trim() !== pw) return false;
  (await cookies()).set(COOKIE, token(pw), {
    httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: 60 * 60 * 24 * 60,
  });
  return true;
}

/**
 * The generator runs in GitHub Actions on this repo. It proves who it is with GitHub's
 * OIDC token, so no shared secret has to be copied anywhere: only a workflow on
 * jakeoswald12/build-ventures, on main (or the social-tick backstop branch), can upload.
 */
const JWKS = createRemoteJWKSet(new URL("https://token.actions.githubusercontent.com/.well-known/jwks"));
export const OIDC_AUDIENCE = "build-ventures-social";
const REPO = "jakeoswald12/build-ventures";

export async function verifyGenerator(req: Request): Promise<boolean> {
  const auth = req.headers.get("authorization") ?? "";
  const jwt = auth.startsWith("Bearer ") ? auth.slice(7) : "";
  if (!jwt) return false;
  try {
    const { payload } = await jwtVerify(jwt, JWKS, { issuer: "https://token.actions.githubusercontent.com", audience: OIDC_AUDIENCE });
    return payload.repository === REPO && (payload.ref === "refs/heads/main" || payload.ref === "refs/heads/social-tick");
  } catch {
    return false;
  }
}
