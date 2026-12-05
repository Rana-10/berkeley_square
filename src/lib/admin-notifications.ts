import { ensureAppointmentTable } from "@/lib/appointment-repository";
import { ensureLoanApplicationTable } from "@/lib/loan-application-repository";
import { ensureSchemaOnce, getPgPool } from "@/lib/postgres";

export interface AdminNotification {
  id: string;
  type: "application" | "appointment" | "loan";
  title: string;
  message: string;
  referenceId?: string;
  link?: string;
  timestamp: string;
  isRead: boolean;
}

const MAX_NOTIFICATIONS = 30;

async function ensureStateTable() {
  const pool = getPgPool();
  await ensureSchemaOnce("admin_notification_state", async () => {
    await pool.query(`
      create table if not exists admin_notification_state (
        id int primary key default 1 check (id = 1),
        last_read_at timestamp not null
      )
    `);
  });
  return pool;
}

type Row = {
  id: number;
  title: string | null;
  person: string | null;
  reference: string | null;
  at: Date;
};

/** Builds alerts from the real submissions in the database, newest first. */
export async function getAdminNotifications() {
  const pool = await ensureStateTable();
  await Promise.all([ensureAppointmentTable(), ensureLoanApplicationTable()]);

  const state = await pool.query<{ last_read_at: Date }>("select last_read_at from admin_notification_state where id = 1");
  const lastReadAt = state.rows[0]?.last_read_at?.getTime() ?? 0;

  // The application table is created by TypeORM, so it may not exist on a brand-new database.
  const applicationTable = await pool.query<{ exists: string | null }>("select to_regclass('public.application') as exists");

  const [applications, appointments, loans] = await Promise.all([
    applicationTable.rows[0]?.exists
      ? pool.query<Row>(
          `select a.id, p.title, a.guest_first_name || ' ' || a.guest_last_name as person, null as reference, a.submitted_at as at
           from application a left join property p on p.id = a.property_id
           order by a.submitted_at desc limit ${MAX_NOTIFICATIONS}`,
        )
      : Promise.resolve({ rows: [] as Row[] }),
    pool.query<Row>(
      `select id, service as title, name as person, reference, received_at as at
       from appointment order by received_at desc limit ${MAX_NOTIFICATIONS}`,
    ),
    pool.query<Row>(
      `select id, net_amount as title, applicant_name as person, reference, received_at as at
       from loan_application order by received_at desc limit ${MAX_NOTIFICATIONS}`,
    ),
  ]);

  const toNotification = (
    row: Row,
    type: AdminNotification["type"],
    title: string,
    message: string,
  ): AdminNotification => ({
    id: `${type}-${row.id}`,
    type,
    title,
    message,
    referenceId: row.reference ?? undefined,
    link: "/admin/applications",
    timestamp: new Date(row.at).toISOString(),
    isRead: new Date(row.at).getTime() <= lastReadAt,
  });

  const notifications = [
    ...applications.rows.map((row) =>
      toNotification(row, "application", `New property application: ${row.title ?? "Property"}`, `${row.person ?? "An applicant"} submitted an application.`),
    ),
    ...appointments.rows.map((row) =>
      toNotification(row, "appointment", `New appointment request: ${row.title ?? "General"}`, `${row.person ?? "A client"} requested an appointment (Ref: ${row.reference}).`),
    ),
    ...loans.rows.map((row) =>
      toNotification(row, "loan", "New loan application", `${row.person ?? "An applicant"} submitted a loan application (Ref: ${row.reference}).`),
    ),
  ]
    .sort((left, right) => right.timestamp.localeCompare(left.timestamp))
    .slice(0, MAX_NOTIFICATIONS);

  return { notifications, unreadCount: notifications.filter((item) => !item.isRead).length };
}

export async function markAdminNotificationsRead() {
  const pool = await ensureStateTable();
  await pool.query(`
    insert into admin_notification_state (id, last_read_at) values (1, now())
    on conflict (id) do update set last_read_at = excluded.last_read_at
  `);
}
