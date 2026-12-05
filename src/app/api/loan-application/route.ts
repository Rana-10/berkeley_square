import { NextResponse } from "next/server";
import { notifySubmission } from "@/lib/email";
import { createLoanApplication } from "@/lib/loan-application-repository";
import { FORM_SUBMISSION_LIMIT, rateLimit } from "@/lib/rate-limit";
import { loanApplicationSchema } from "@/lib/validation";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const limited = rateLimit(request, "loan-application", FORM_SUBMISSION_LIMIT);
  if (limited) return limited;

  try {
    const body = await request.json();
    const parsed = loanApplicationSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid application." },
        { status: 400 },
      );
    }

    const result = await createLoanApplication(parsed.data);
    const { personalInformation: person, securityInformation: security } = parsed.data;
    const applicantName = [person.firstName, person.lastName].filter(Boolean).join(" ");

    await notifySubmission({
      kind: "loan application",
      reference: result.reference,
      applicantName,
      applicantEmail: person.email,
      details: [
        ["Applicant", applicantName],
        ["Email", person.email],
        ["Phone", person.phone],
        ["Loan amount required", security.loanAmountRequired],
        ["Transaction type", security.transactionType],
      ],
    });

    return NextResponse.json(result);
  } catch (error) {
    console.error("Unable to save loan application", error);
    return NextResponse.json(
      { error: "Unable to save loan application." },
      { status: 500 },
    );
  }
}
