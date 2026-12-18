import test from "node:test";
import assert from "node:assert/strict";

// P25 Business Rules Verification Suite
function calculateScorePercent(earnedPoints, maxPoints) {
  if (!maxPoints || maxPoints <= 0) return 0;
  return Math.round((earnedPoints / maxPoints) * 100);
}

function shouldIssueCertificate(scorePercent, passingScore = 70) {
  return scorePercent >= passingScore;
}

function shouldLockAttempt(tabSwitchCount, maxAllowed = 3) {
  return tabSwitchCount >= maxAllowed;
}

test("T01: Score calculation returns accurate rounded percentage", () => {
  assert.equal(calculateScorePercent(12, 16), 75);
  assert.equal(calculateScorePercent(16, 16), 100);
  assert.equal(calculateScorePercent(0, 16), 0);
  assert.equal(calculateScorePercent(5, 0), 0);
});

test("T02: Certificate issuance enforces passing threshold (70%+)", () => {
  assert.equal(shouldIssueCertificate(70), true);
  assert.equal(shouldIssueCertificate(84), true);
  assert.equal(shouldIssueCertificate(69), false);
  assert.equal(shouldIssueCertificate(74, 75), false);
  assert.equal(shouldIssueCertificate(75, 75), true);
});

test("T03: Anti-cheat locks attempt on 3rd tab switch", () => {
  assert.equal(shouldLockAttempt(0), false);
  assert.equal(shouldLockAttempt(2), false);
  assert.equal(shouldLockAttempt(3), true);
  assert.equal(shouldLockAttempt(5), true);
});
