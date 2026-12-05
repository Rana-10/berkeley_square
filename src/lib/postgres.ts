const { Pool } = require("pg");

type PgPool = {
  query: <Row extends Record<string, unknown> = Record<string, unknown>>(
    text: string,
    values?: unknown[],
  ) => Promise<{ rows: Row[] }>;
};

const globalForPg = globalThis as typeof globalThis & {
  appPgPool?: PgPool;
};

const globalForSchema = globalThis as typeof globalThis & {
  appSchemaSetup?: Map<string, Promise<void>>;
};

/**
 * Runs a table setup step once per server. `create table if not exists` can still fail when two
 * connections run it at the same moment on a new database, so a clash is retried once.
 */
export async function ensureSchemaOnce(key: string, setup: () => Promise<void>) {
  globalForSchema.appSchemaSetup ??= new Map();
  const running = globalForSchema.appSchemaSetup;

  let task = running.get(key);
  if (!task) {
    task = setup().catch((error: { code?: string }) => {
      if (error?.code === "23505" || error?.code === "42P07") return setup();
      throw error;
    });
    running.set(key, task);
    task.catch(() => running.delete(key));
  }
  await task;
}

export function getPgPool(): PgPool {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is not configured.");
  }

  if (!globalForPg.appPgPool) {
    globalForPg.appPgPool = new Pool({
      connectionString: process.env.DATABASE_URL,
      connectionTimeoutMillis: 5000,
    });
  }

  const pool = globalForPg.appPgPool;
  if (!pool) {
    throw new Error("Unable to initialize Postgres pool.");
  }

  return pool;
}
