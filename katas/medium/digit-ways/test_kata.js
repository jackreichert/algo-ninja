import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { digitWays } = await loadKata(kataDir);

test("examples_1", () => {
  assert.equal(digitWays("12"), 2);
});

test("examples_2", () => {
  assert.equal(digitWays("226"), 3);
});

test("examples_3", () => {
  assert.equal(digitWays("06"), 0);
});

test("examples_4", () => {
  assert.equal(digitWays(""), 1);
});

test("zero_and_twenty_seven_1", () => {
  assert.equal(digitWays("10"), 1);
});

test("zero_and_twenty_seven_2", () => {
  assert.equal(digitWays("27"), 1);
});

test("zero_and_twenty_seven_3", () => {
  assert.equal(digitWays("0"), 0);
});

test("long_run_of_ones", () => {
  assert.equal(digitWays("1".repeat(78)), 14472334024676221n);
});
