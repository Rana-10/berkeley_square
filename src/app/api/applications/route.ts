import { NextResponse } from "next/server";
import { createApplication, setApplicationConfirmationEmailId } from "@/lib/application-repository";
import { applicationInputSchema } from "@/lib/application-validation";
import { notifySubmission } from "@/lib/email";
import { FORM_SUBMISSION_LIMIT, rateLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const limited = rateLimit(request, "applications", FORM_SUBMISSION_LIMIT);
  if (limited) return limited;

  const body = await request.json().catch(() => null);
  const parsed = applicationInputSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid application." },
      { status: 400 },
    );
  }

  try {
    const application = await createApplication(parsed.data);
    const applicantName = `${application.guest_first_name} ${application.guest_last_name}`;

    const confirmationEmailId = await notifySubmission({
      kind: "property application",
      reference: `APP-${application.id}`,
      applicantName,
      applicantEmail: application.guest_email,
      details: [
        ["Applicant", applicantName],
        ["Email", application.guest_email],
        ["Phone", application.guest_phone_number],
        ["Property ID", String(application.property_id)],
      ],
    });
    if (confirmationEmailId) {
      await setApplicationConfirmationEmailId(application.id, confirmationEmailId).catch((error) => {
        console.error("Unable to record the confirmation email id", error);
      });
    }

    return NextResponse.json(
      {
        id: application.id,
        status: application.status,
        submitted_at: application.submitted_at,
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Unable to submit application", error);
    return NextResponse.json(
      { error: "Unable to submit application." },
      { status: 500 },
    );
  }
}
