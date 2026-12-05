import { calculatePercentageAmount } from "./loan-money";
import { findApplicableLtvRule } from "./loan-ltv-rule-service";
import { LoanBusinessError, type LoanLtvRule } from "./loan-types";

export type LoanApplicationSnapshot = {
  propertyValue: number | null;
  requestedLoanAmount: number | null;
  maximumLoanAmount: number | null;
  ltvPercentage: number | null;
  ltvRuleId: number | null;
};

function parseMoney(value: string | undefined) {
  const amount = Number((value ?? "").replace(/[^0-9.]/g, ""));
  return Number.isFinite(amount) && amount > 0 ? amount : null;
}

/**
 * Records the figures and LTV rule that applied when the application was received, so later rule
 * changes don't alter its history. The application form doesn't ask for a loan term, so interest
 * and repayment snapshots can't be worked out and stay empty.
 */
export function buildLoanApplicationSnapshot(
  security: { estimatedValue?: string; purchasePrice?: string; loanAmountRequired?: string },
  ltvRules: LoanLtvRule[],
): LoanApplicationSnapshot {
  const propertyValue = parseMoney(security.estimatedValue) ?? parseMoney(security.purchasePrice);
  const snapshot: LoanApplicationSnapshot = {
    propertyValue,
    requestedLoanAmount: parseMoney(security.loanAmountRequired),
    maximumLoanAmount: null,
    ltvPercentage: null,
    ltvRuleId: null,
  };
  if (propertyValue === null) return snapshot;

  try {
    const rule = findApplicableLtvRule(propertyValue, ltvRules);
    snapshot.maximumLoanAmount = calculatePercentageAmount(propertyValue, rule.ltvPercentage);
    snapshot.ltvPercentage = rule.ltvPercentage;
    snapshot.ltvRuleId = rule.id ?? null;
  } catch (error) {
    if (!(error instanceof LoanBusinessError)) throw error;
  }
  return snapshot;
}
