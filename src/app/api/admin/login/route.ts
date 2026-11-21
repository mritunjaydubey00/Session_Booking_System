import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { createSession } from "@/lib/auth";
import { checkRateLimit } from "@/lib/rate-limit";

export async function POST(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (!checkRateLimit(`admin-login:${ip}`, 8)) return NextResponse.json({ error: "Too many attempts." }, { status: 429 });
  try {
    const { email, password } = await request.json();
    if (typeof email !== "string" || typeof password !== "string") return NextResponse.json({ error: "Invalid credentials." }, { status: 400 });
    const user = await prisma.adminUser.findUnique({ where: { email: email.trim().toLowerCase() } });
    if (!user || !(await bcrypt.compare(password, user.passwordHash))) return NextResponse.json({ error: "Invalid credentials." }, { status: 401 });
    await createSession({ id: user.id, email: user.email, role: user.role });
    return NextResponse.json({ ok: true });
  } catch {
    console.error("Admin login failed");
    return NextResponse.json({ error: "Authentication is unavailable." }, { status: 503 });
  }
}
