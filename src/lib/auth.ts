import { cookies } from "next/headers";
import { and, eq, gt } from "drizzle-orm";
import { db } from "@/db";
import { authSessions, users } from "@/db/schema";

export async function getCurrentUser() {
  if (!db) return null;
  const sessionId = (await cookies()).get("lingano_session")?.value;
  if (!sessionId) return null;
  try {
    const rows = await db
      .select({ id: users.id, name: users.name, phone: users.phone, email: users.email })
      .from(authSessions)
      .innerJoin(users, eq(authSessions.userId, users.id))
      .where(and(eq(authSessions.id, sessionId), gt(authSessions.expiresAt, new Date())))
      .limit(1);
    return rows[0] ?? null;
  } catch {
    return null;
  }
}
