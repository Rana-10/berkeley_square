import { ensureSchemaOnce, getPgPool } from "@/lib/postgres";

export async function ensureAppointmentTable() {
  const pool = getPgPool();
  await ensureSchemaOnce("appointment", async () => {
    await pool.query(`
      create table if not exists appointment (
        id serial primary key,
        reference varchar unique not null,
        name varchar not null,
        email varchar not null,
        phone varchar not null,
        service varchar not null,
        received_at timestamp not null default now()
      )
    `);
  });
  return pool;
}
