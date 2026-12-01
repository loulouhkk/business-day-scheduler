// Dependency-free date-only business calendar, adapted from CRM scheduling needs.
// All dates use UTC calendar days; callers supply local holidays explicitly.
"use strict";
function parseDay(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) throw new TypeError("Expected YYYY-MM-DD");
  const date = new Date(value + "T00:00:00Z");
  if (!Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== value) throw new RangeError("Invalid calendar date");
  return date;
}
const format = date => date.toISOString().slice(0, 10);
function calendar(holidays = []) {
  const closed = new Set(holidays.map(value => format(parseDay(value))));
  const open = date => ![0, 6].includes(date.getUTCDay()) && !closed.has(format(date));
  function isBusinessDay(value) { return open(parseDay(value)); }
  function addBusinessDays(value, count) {
    if (!Number.isSafeInteger(count) || Math.abs(count) > 10000) throw new RangeError("Expected integer between -10000 and 10000");
    const date = parseDay(value);
    const step = Math.sign(count);
    let remaining = Math.abs(count);
    while (remaining) {
      date.setUTCDate(date.getUTCDate() + step);
      if (open(date)) remaining--;
    }
    return format(date);
  }
  function nextBusinessDay(value) {
    const date = parseDay(value);
    while (!open(date)) date.setUTCDate(date.getUTCDate() + 1);
    return format(date);
  }
  function nextWorkingSlot(value, hour, start = 9, end = 18) {
    if (![hour, start, end].every(Number.isInteger) || hour < 0 || hour > 23 || start < 0 || end > 24 || start >= end) throw new RangeError("Invalid hours");
    if (isBusinessDay(value) && hour < end) return { date: value, hour: Math.max(hour, start) };
    return { date: addBusinessDays(value, 1), hour: start };
  }
  return { isBusinessDay, addBusinessDays, nextBusinessDay, nextWorkingSlot };
}
module.exports = { calendar };
if (require.main === module) {
  const assert = require("node:assert/strict");
  const c = calendar(["2026-12-25"]);
  assert.equal(c.addBusinessDays("2026-12-24", 1), "2026-12-28");
  assert.equal(c.addBusinessDays("2026-12-28", -1), "2026-12-24");
  assert.equal(c.nextBusinessDay("2026-12-26"), "2026-12-28");
  assert.equal(c.isBusinessDay("2026-12-25"), false);
  assert.deepEqual(c.nextWorkingSlot("2026-12-24", 18), { date: "2026-12-28", hour: 9 });
  assert.throws(() => c.isBusinessDay("2026-02-30"));
  console.log("All business calendar tests passed.");
}
