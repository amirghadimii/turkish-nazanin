import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import { cartItems } from "@/db/schema";
import { getCourse, type Course } from "./data";

export type CartLine = Course & { cartId: number; quantity: number };

export async function readCart(sessionId?: string): Promise<CartLine[]> {
  if (!sessionId) return [];
  const rows = await db.select().from(cartItems).where(eq(cartItems.sessionId, sessionId)).orderBy(cartItems.createdAt);
  return rows.flatMap((row) => {
    const course = getCourse(row.courseSlug);
    return course ? [{ ...course, cartId: row.id, quantity: row.quantity }] : [];
  });
}

export async function removeFromCart(sessionId: string, slug: string) {
  await db.delete(cartItems).where(and(eq(cartItems.sessionId, sessionId), eq(cartItems.courseSlug, slug)));
}
