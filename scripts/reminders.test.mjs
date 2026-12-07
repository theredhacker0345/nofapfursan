import test from "node:test";
import assert from "node:assert/strict";

import { HOUR_MS, msUntilNextReminder } from "../src/lib/reminderSchedule.ts";

test("first ever run waits a full interval", () => {
  assert.equal(msUntilNextReminder(3, 1_000, null), 3 * HOUR_MS);
});

test("a later reminder waits only the remainder", () => {
  const now = 90 * 60_000;
  const lastShown = 30 * 60_000;
  assert.equal(msUntilNextReminder(2, now, lastShown), HOUR_MS);
});

test("an interval that elapsed while the app was closed fires at once", () => {
  assert.equal(msUntilNextReminder(1, 5 * HOUR_MS, HOUR_MS), 0);
});

test("a clock that moved backwards starts the interval over", () => {
  assert.equal(msUntilNextReminder(2, 1_000, 10 * HOUR_MS), 2 * HOUR_MS);
});

test("intervals are clamped to 1-24 hours", () => {
  assert.equal(msUntilNextReminder(0, 0, null), HOUR_MS);
  assert.equal(msUntilNextReminder(48, 0, null), 24 * HOUR_MS);
});
