import { cookies } from "next/headers";
import { randomInt } from "crypto";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { cartItems, orderItems, orders } from "@/db/schema";
import { readCart } from "@/lib/commerce";
import { isValidPhone, normalizePhone } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    const body = await request.json() as Record<string, unknown>;
    const name = String(body.name ?? "").trim();
    const phone = normalizePhone(body.phone);
    const email = String(body.email ?? "").trim();
    const address = String(body.address ?? "").trim();
    if (name.length < 3) return Response.json({ message: "نام و نام خانوادگی را کامل وارد کنید." }, { status: 400 });
    if (!isValidPhone(phone)) return Response.json({ message: "شماره همراه معتبر نیست." }, { status: 400 });
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return Response.json({ message: "ایمیل معتبر نیست." }, { status: 400 });
    const sessionId = (await cookies()).get("lingano_cart")?.value;
    const items = await readCart(sessionId);
    if (!items.length) return Response.json({ message: "سبد خرید خالی است؛ ابتدا یک دوره انتخاب کنید." }, { status: 400 });
    if (!db) return Response.json({ message: "برای نهایی کردن ثبت‌نام در دایرکت @turkish_nazaniin پیام دهید." }, { status: 503 });
    const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const orderNumber = `LN-${Date.now().toString().slice(-7)}-${randomInt(100, 999)}`;
    const result = await db.transaction(async (tx) => {
      const [order] = await tx.insert(orders).values({ orderNumber, name, phone, email: email || null, address: address || null, total, status: "pending_payment" }).returning({ id: orders.id, orderNumber: orders.orderNumber });
      await tx.insert(orderItems).values(items.map((item) => ({ orderId: order.id, courseSlug: item.slug, title: item.title, price: item.price, quantity: item.quantity })));
      if (sessionId) await tx.delete(cartItems).where(eq(cartItems.sessionId, sessionId));
      return order;
    });
    return Response.json({ ok: true, orderNumber: result.orderNumber, total, message: "سفارش ثبت شد." }, { status: 201 });
  } catch {
    return Response.json({ message: "ثبت سفارش انجام نشد؛ دوباره تلاش کنید." }, { status: 500 });
  }
}
