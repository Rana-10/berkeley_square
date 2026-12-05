import assert from "node:assert/strict";
import test from "node:test";
import { buildAdminNotification, buildApplicantConfirmation, sendEmail, type EmailClient } from "./email";

const submission = {
  kind: "appointment request",
  reference: "BSQ-APT-1",
  applicantName: "Sam Taylor",
  applicantEmail: "sam@example.com",
  details: [
    ["Applicant", "Sam Taylor"],
    ["Phone", undefined]
  ] as Array<[string, string | undefined]>
};

const message = { to: "a@example.com", subject: "Line one\r\nBcc: evil@example.com", text: "Body" };

test("does nothing when email is not configured", async () => {
  assert.equal(await sendEmail(message, null, "from@example.com"), null);
});

test("sends through the client, strips newlines from the subject, and returns the id", async () => {
  let sentSubject = "";
  const client: EmailClient = {
    emails: {
      send: async (payload) => {
        sentSubject = payload.subject;
        return { data: { id: "msg_1" }, error: null };
      }
    }
  };
  assert.equal(await sendEmail(message, client, "from@example.com"), "msg_1");
  assert.equal(sentSubject, "Line one Bcc: evil@example.com");
});

test("a provider error or a thrown failure returns null instead of throwing", async () => {
  const originalError = console.error;
  console.error = () => {};
  try {
    const rejected: EmailClient = { emails: { send: async () => ({ data: null, error: new Error("bad key") }) } };
    const throwing: EmailClient = {
      emails: {
        send: async () => {
          throw new Error("network");
        }
      }
    };
    assert.equal(await sendEmail(message, rejected, "from@example.com"), null);
    assert.equal(await sendEmail(message, throwing, "from@example.com"), null);
  } finally {
    console.error = originalError;
  }
});

test("confirmation needs an applicant email and quotes the reference", () => {
  assert.equal(buildApplicantConfirmation({ ...submission, applicantEmail: null }), null);
  const confirmation = buildApplicantConfirmation(submission);
  assert.equal(confirmation?.to, "sam@example.com");
  assert.match(confirmation?.text ?? "", /BSQ-APT-1/);
});

test("admin alert leaves out empty details", () => {
  const alert = buildAdminNotification(submission, "admin@example.com");
  assert.equal(alert.to, "admin@example.com");
  assert.match(alert.text, /Applicant: Sam Taylor/);
  assert.doesNotMatch(alert.text, /Phone/);
});
