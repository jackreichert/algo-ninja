import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { expressionWays } = await loadKata(kataDir);

test("examples_1", () => {
  assert.deepEqual(expressionWays("2-1-1"), [0, 2]);
});

test("examples_2", () => {
  assert.deepEqual(expressionWays("2*3-4*5"), [-34, -14, -10, 10]);
});

test("single_digit_1", () => {
  assert.deepEqual(expressionWays("7"), [7]);
});

test("single_digit_2", () => {
  assert.deepEqual(expressionWays("1-2*3"), [-5, -3]);
});

test("single_digit_3", () => {
  assert.deepEqual(expressionWays("1+2*3"), [7, 9]);
});
