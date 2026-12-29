import { cookies } from "next/headers";
import { randomUUID } from "crypto";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { authSessions, users } from "@/db/schema";
import { isValidPhone, normalizePhone } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    const body = await request.json() as Record<string, unknown>;
    const name = String(body.name ?? "").trim();
    const phone = normalizePhone(body.phone);
    const email = String(body.email ?? "").trim();
    if (name.length < 3) return Response.json({ message: "نام و نام خانوادگی را کامل وارد کنید." }, { status: 400 });
    if (!isValidPhone(phone)) return Response.json({ message: "شماره همراه معتبر نیست." }, { status: 400 });
    if (!db) return Response.json({ message: "در نسخه نمایشی، ورود حساب کاربری غیرفعال است؛ برای ثبت‌نام در دایرکت @turkish_nazaniin پیام دهید." }, { status: 503 });
    const existing = await db.select().from(users).where(eq(users.phone, phone)).limit(1);
    const user = existing[0] ?? (await db.insert(users).values({ name, phone, email: email || null }).returning())[0];
    const id = randomUUID();
    await db.insert(authSessions).values({ id, userId: user.id, expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 30) });
    (await cookies()).set("lingano_session", id, { httpOnly: true, sameSite: "lax", path: "/", maxAge: 60 * 60 * 24 * 30 });
    return Response.json({ ok: true, user: { name: user.name, phone: user.phone } });
  } catch {
    return Response.json({ message: "ورود انجام نشد؛ دوباره تلاش کنید." }, { status: 500 });
  }
}

export async function DELETE() {
  const store = await cookies();
  const id = store.get("lingano_session")?.value;
  if (id && db) await db.delete(authSessions).where(eq(authSessions.id, id));
  store.delete("lingano_session");
  return Response.json({ ok: true });
}
