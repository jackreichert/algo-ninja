import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { largestNumber } = await loadKata(kataDir);

test("examples_1", () => {
  assert.equal(largestNumber([10, 2]), "210");
});

test("examples_2", () => {
  assert.equal(largestNumber([3, 30, 34, 5, 9]), "9534330");
});

test("examples_3", () => {
  assert.equal(largestNumber([0, 0]), "0");
});

test("zero_does_not_lead", () => {
  const values = [0, 1];
  assert.equal(largestNumber(values), "10");
  assert.deepEqual(values, [0, 1]);
});

test("zero_does_not_lead_1", () => {
  assert.equal(largestNumber([0]), "0");
});
