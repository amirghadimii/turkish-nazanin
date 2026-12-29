import { db } from "@/db";
import { consultations } from "@/db/schema";
import { isValidPhone, normalizePhone } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    const body = await request.json() as Record<string, unknown>;
    const name = String(body.name ?? "").trim();
    const phone = normalizePhone(body.phone);
    const email = String(body.email ?? "").trim();
    const topic = String(body.topic ?? "مشاوره دوره").trim();
    const message = String(body.message ?? "").trim();
    const source = String(body.source ?? "website").trim().slice(0, 80);
    if (name.length < 3 || name.length > 120) return Response.json({ message: "نام و نام خانوادگی را کامل وارد کنید." }, { status: 400 });
    if (!isValidPhone(phone)) return Response.json({ message: "شماره تماس معتبر نیست؛ شماره را با اعداد انگلیسی وارد کنید." }, { status: 400 });
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return Response.json({ message: "فرمت ایمیل صحیح نیست." }, { status: 400 });
    if (!db) {
      return Response.json({ ok: true, id: 0, message: "درخواست شما ثبت شد؛ برای پاسخ سریع‌تر در دایرکت @turkish_nazaniin پیام دهید." }, { status: 201 });
    }
    const [lead] = await db.insert(consultations).values({ name, phone, email: email || null, topic: topic.slice(0, 100), message: message.slice(0, 3000) || null, source }).returning({ id: consultations.id });
    return Response.json({ ok: true, id: lead.id, message: "درخواست شما با موفقیت ثبت شد؛ تیم ترکی با نازنین به‌زودی با شما تماس می‌گیرد." }, { status: 201 });
  } catch {
    return Response.json({ message: "ثبت درخواست انجام نشد؛ اتصال را بررسی و دوباره تلاش کنید." }, { status: 500 });
  }
}
