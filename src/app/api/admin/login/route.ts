import { NextRequest, NextResponse } from "next/server";
import { createSession } from "@/lib/auth";
import { checkRateLimit } from "@/lib/rate-limit";

function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export async function POST(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (!checkRateLimit(`admin-login:${ip}`, 8)) return NextResponse.json({ error: "Too many attempts." }, { status: 429 });
  try {
    const { email, password } = await request.json();
    if (typeof email !== "string" || typeof password !== "string") return NextResponse.json({ error: "Invalid credentials." }, { status: 400 });
    const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
    const adminPassword = process.env.ADMIN_PASSWORD ?? "";
    if (!adminEmail || !adminPassword) return NextResponse.json({ error: "Authentication is unavailable." }, { status: 503 });
    const emailOk = timingSafeEqual(email.trim().toLowerCase(), adminEmail);
    const passOk = timingSafeEqual(password, adminPassword);
    if (!emailOk || !passOk) return NextResponse.json({ error: "Invalid credentials." }, { status: 401 });
    await createSession({ id: "owner", email: adminEmail, role: "OWNER" });
    return NextResponse.json({ ok: true });
  } catch {
    console.error("Admin login failed");
    return NextResponse.json({ error: "Authentication is unavailable." }, { status: 503 });
  }
}
