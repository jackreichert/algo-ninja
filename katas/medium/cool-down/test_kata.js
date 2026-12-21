import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { coolDown } = await loadKata(kataDir);

test("examples_1", () => {
  assert.equal(coolDown([1, 2, 3, 0, 2]), 3);
});

test("examples_2", () => {
  assert.equal(coolDown([1]), 0);
});

test("single_price_1", () => {
  assert.equal(coolDown([]), 0);
});

test("single_price_2", () => {
  assert.equal(coolDown([2, 1, 4]), 3);
});
