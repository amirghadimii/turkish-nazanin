import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

// Build must pass without a database (employer preview deploy).
// Set a real DATABASE_URL in the host env for auth/cart/checkout APIs.
const databaseUrl =
  process.env.DATABASE_URL ?? "postgres://localhost:5432/turkish_nazanin";

const globalForDb = globalThis as typeof globalThis & {
  __arenaNextJsPostgresqlPool?: Pool;
};

export const pool =
  globalForDb.__arenaNextJsPostgresqlPool ??
  new Pool({
    connectionString: databaseUrl,
  });

if (process.env.NODE_ENV !== "production") {
  globalForDb.__arenaNextJsPostgresqlPool = pool;
}

export const db = drizzle(pool);
