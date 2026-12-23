import { test } from "node:test";
import assert from "node:assert/strict";
import { isChristmas } from "@/lib/season";

test("the Christmas design is on during December and all of 1 January, Dutch time", () => {
  assert.equal(isChristmas(new Date("2026-12-23T09:00:00+01:00")), true);
  assert.equal(isChristmas(new Date("2027-01-01T23:59:59+01:00")), true);
});

test("the Christmas design is off before 1 December and from 2 January, Dutch time", () => {
  assert.equal(isChristmas(new Date("2026-11-30T23:59:59+01:00")), false);
  assert.equal(isChristmas(new Date("2027-01-02T00:00:00+01:00")), false);
  assert.equal(isChristmas(new Date("2027-06-01T12:00:00+02:00")), false);
});
