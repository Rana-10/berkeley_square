import assert from "node:assert/strict";
import test from "node:test";
import { buildLoanApplicationSnapshot } from "./loan-application-snapshot";
import { RuleStatus, type LoanLtvRule } from "./loan-types";

const rules: LoanLtvRule[] = [
  { id: 7, minimumPropertyValue: 100000, maximumPropertyValue: null, ltvPercentage: 75, status: RuleStatus.ACTIVE }
];

test("records the figures and the LTV rule in force", () => {
  assert.deepEqual(buildLoanApplicationSnapshot({ estimatedValue: "£400,000", loanAmountRequired: "250,000" }, rules), {
    propertyValue: 400000,
    requestedLoanAmount: 250000,
    maximumLoanAmount: 300000,
    ltvPercentage: 75,
    ltvRuleId: 7
  });
});

test("falls back to purchase price when there is no estimated value", () => {
  assert.equal(buildLoanApplicationSnapshot({ purchasePrice: "500000" }, rules).propertyValue, 500000);
});

test("keeps the applicant's figures when no rule applies", () => {
  const snapshot = buildLoanApplicationSnapshot({ estimatedValue: "400000", loanAmountRequired: "250000" }, []);
  assert.equal(snapshot.propertyValue, 400000);
  assert.equal(snapshot.maximumLoanAmount, null);
  assert.equal(snapshot.ltvRuleId, null);
});

test("short enquiries with no figures are fine", () => {
  assert.deepEqual(buildLoanApplicationSnapshot({}, rules), {
    propertyValue: null,
    requestedLoanAmount: null,
    maximumLoanAmount: null,
    ltvPercentage: null,
    ltvRuleId: null
  });
});
