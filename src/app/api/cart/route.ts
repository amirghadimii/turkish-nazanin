import { cookies } from "next/headers";
import { randomUUID } from "crypto";
import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import { cartItems } from "@/db/schema";
import { getCourse } from "@/lib/data";
import { readCart, removeFromCart } from "@/lib/commerce";

async function session(create = false) {
  const store = await cookies();
  let id = store.get("lingano_cart")?.value;
  if (!id && create) {
    id = randomUUID();
    store.set("lingano_cart", id, { httpOnly: true, sameSite: "lax", path: "/", maxAge: 60 * 60 * 24 * 30 });
  }
  return id;
}

export async function GET() {
  const id = await session();
  const items = await readCart(id);
  return Response.json({ items });
}

export async function POST(request: Request) {
  try {
    const { slug } = await request.json() as { slug?: string };
    const course = getCourse(String(slug ?? ""));
    if (!course) return Response.json({ message: "دوره انتخاب‌شده وجود ندارد." }, { status: 404 });
    if (!db) return Response.json({ message: "برای ثبت‌نام در این دوره از دایرکت @turkish_nazaniin پیام دهید." }, { status: 503 });
    const id = await session(true);
    const existing = await db.select().from(cartItems).where(and(eq(cartItems.sessionId, id!), eq(cartItems.courseSlug, course.slug))).limit(1);
    if (!existing.length) await db.insert(cartItems).values({ sessionId: id!, courseSlug: course.slug, quantity: 1 });
    return Response.json({ ok: true, items: await readCart(id), message: "دوره به سبد خرید اضافه شد." });
  } catch {
    return Response.json({ message: "افزودن به سبد خرید انجام نشد." }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  const id = await session();
  if (!id || !db) return Response.json({ items: [] });
  const slug = new URL(request.url).searchParams.get("slug");
  if (slug) await removeFromCart(id, slug);
  else await db.delete(cartItems).where(eq(cartItems.sessionId, id));
  return Response.json({ ok: true, items: await readCart(id) });
}
