import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { ensureAppointmentTable } from "@/lib/appointment-repository";
import { notifySubmission } from "@/lib/email";
import { FORM_SUBMISSION_LIMIT, rateLimit } from "@/lib/rate-limit";
import { appointmentSchema } from "@/lib/validation";

export async function POST(request: Request) {
  const limited = rateLimit(request, "appointment", FORM_SUBMISSION_LIMIT);
  if (limited) return limited;

  try {
    const body = await request.json();
    const parsed = appointmentSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please provide valid appointment details." },
        { status: 400 },
      );
    }

    const receivedAt = new Date();
    const reference = `BSQ-APT-${randomUUID().slice(0, 8).toUpperCase()}`;
    // The database is optional: without DATABASE_URL the email to the team is the record
    const saveToDatabase = Boolean(process.env.DATABASE_URL);

    if (saveToDatabase) {
      const pool = await ensureAppointmentTable();
      await pool.query(
        `
          insert into appointment (reference, name, email, phone, service, received_at)
          values ($1, $2, $3, $4, $5, $6)
        `,
        [
          reference,
          parsed.data.name,
          parsed.data.email,
          parsed.data.phone,
          parsed.data.service,
          receivedAt,
        ],
      );
    }

    const { adminNotificationId } = await notifySubmission({
      kind: "appointment request",
      reference,
      applicantName: parsed.data.name,
      applicantEmail: parsed.data.email,
      details: [
        ["Name", parsed.data.name],
        ["Email", parsed.data.email],
        ["Phone", parsed.data.phone],
        ["Service", parsed.data.service],
      ],
    });

    // With nowhere to keep the request, report a failure so the visitor can try again or call us
    if (!saveToDatabase && !adminNotificationId) {
      throw new Error("No database is configured and the team notification email was not sent.");
    }

    return NextResponse.json({
      reference,
      receivedAt: receivedAt.toISOString(),
    });
  } catch (error) {
    console.error("Unable to save appointment", error);
    return NextResponse.json(
      { error: "Unable to save appointment request." },
      { status: 500 },
    );
  }
}
