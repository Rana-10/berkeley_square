import { Resend } from "resend";

// Without RESEND_API_KEY and RESEND_FROM_EMAIL nothing is sent. Sending never throws: callers check
// the returned ids, because without a database the team alert is the only record of a submission.

type OutgoingEmail = { to: string; subject: string; text: string };

export type EmailClient = {
  emails: {
    send(payload: { from: string; to: string; subject: string; text: string }): Promise<{
      data: { id: string } | null;
      error: unknown;
    }>;
  };
};

function configuredClient(): EmailClient | null {
  const apiKey = process.env.RESEND_API_KEY;
  return apiKey ? new Resend(apiKey) : null;
}

/** Returns the provider's message id, or null if email is not configured or the send failed. */
export async function sendEmail(
  message: OutgoingEmail,
  client: EmailClient | null = configuredClient(),
  from = process.env.RESEND_FROM_EMAIL
): Promise<string | null> {
  if (!client || !from || !message.to) return null;

  try {
    const { data, error } = await client.emails.send({
      from,
      to: message.to,
      subject: message.subject.replace(/[\r\n]+/g, " "),
      text: message.text
    });
    if (error) {
      console.error("Email provider rejected a message", error);
      return null;
    }
    return data?.id ?? null;
  } catch (error) {
    console.error("Unable to send email", error);
    return null;
  }
}

type Submission = {
  kind: string;
  reference: string;
  applicantName: string;
  applicantEmail?: string | null;
  details: Array<[label: string, value: string | null | undefined]>;
};

export function buildApplicantConfirmation(submission: Submission): OutgoingEmail | null {
  if (!submission.applicantEmail) return null;
  const greeting = submission.applicantName.trim() ? `Dear ${submission.applicantName.trim()},` : "Hello,";

  return {
    to: submission.applicantEmail,
    subject: `We have received your ${submission.kind} (${submission.reference})`,
    text: [
      greeting,
      "",
      `Thank you. We have received your ${submission.kind}. Your reference is ${submission.reference}.`,
      "",
      "A member of our team will review it and contact you shortly.",
      "",
      "Berkeley Square Capital"
    ].join("\n")
  };
}

export function buildAdminNotification(submission: Submission, adminEmail: string): OutgoingEmail {
  const lines = submission.details
    .filter(([, value]) => Boolean(value))
    .map(([label, value]) => `${label}: ${value}`);

  return {
    to: adminEmail,
    subject: `New ${submission.kind}: ${submission.reference}`,
    text: [`New ${submission.kind} received.`, "", `Reference: ${submission.reference}`, ...lines].join("\n")
  };
}

/** Sends the applicant confirmation and the admin alert. Returns each message's id, or null if it was not sent. */
export async function notifySubmission(submission: Submission) {
  const confirmation = buildApplicantConfirmation(submission);
  const adminEmail = process.env.ADMIN_NOTIFICATION_EMAIL;

  const [confirmationId, adminNotificationId] = await Promise.all([
    confirmation ? sendEmail(confirmation) : Promise.resolve(null),
    adminEmail ? sendEmail(buildAdminNotification(submission, adminEmail)) : Promise.resolve(null)
  ]);

  return { confirmationId, adminNotificationId };
}
