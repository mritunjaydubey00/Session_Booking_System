import "server-only";
import { cookies } from "next/headers";
import { SignJWT, jwtVerify } from "jose";

const cookieName = "pps_admin_session";

function secret() {
  if (!process.env.AUTH_SECRET) throw new Error("AUTH_SECRET is not configured");
  return new TextEncoder().encode(process.env.AUTH_SECRET);
}

export async function createSession(user: { id: string; email: string; role: string }) {
  const token = await new SignJWT({ sub: user.id, email: user.email, role: user.role })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("8h")
    .sign(secret());
  const cookieStore = await cookies();
  cookieStore.set(cookieName, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 8,
  });
}

export async function getSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(cookieName)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret());
    return payload;
  } catch {
    return null;
  }
}

export async function clearSession() {
  const cookieStore = await cookies();
  cookieStore.delete(cookieName);
}
