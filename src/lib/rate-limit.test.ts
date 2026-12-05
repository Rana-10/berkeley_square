import assert from "node:assert/strict";
import test from "node:test";
import { checkRateLimit, clientAddress, rateLimit } from "./rate-limit";

const rule = { limit: 2, windowMs: 1000 };

test("allows up to the limit, then blocks until the window resets", () => {
  assert.equal(checkRateLimit("a", rule, 0).allowed, true);
  assert.equal(checkRateLimit("a", rule, 10).allowed, true);
  const blocked = checkRateLimit("a", rule, 500);
  assert.equal(blocked.allowed, false);
  assert.equal(blocked.retryAfterSeconds, 1);
  assert.equal(checkRateLimit("a", rule, 1001).allowed, true);
});

test("counts each key separately", () => {
  checkRateLimit("b", rule, 0);
  checkRateLimit("b", rule, 0);
  assert.equal(checkRateLimit("b", rule, 0).allowed, false);
  assert.equal(checkRateLimit("c", rule, 0).allowed, true);
});

test("uses the first forwarded address", () => {
  const request = new Request("http://x", { headers: { "x-forwarded-for": "1.2.3.4, 5.6.7.8" } });
  assert.equal(clientAddress(request), "1.2.3.4");
});

test("returns a 429 with Retry-After once over the limit", () => {
  const request = new Request("http://x", { headers: { "x-forwarded-for": "9.9.9.9" } });
  assert.equal(rateLimit(request, "scope", { limit: 1, windowMs: 60000 }), null);
  const response = rateLimit(request, "scope", { limit: 1, windowMs: 60000 });
  assert.equal(response?.status, 429);
  assert.ok(Number(response?.headers.get("Retry-After")) > 0);
});
