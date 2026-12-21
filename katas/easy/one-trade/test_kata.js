import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { oneTrade } = await loadKata(kataDir);

test("examples", () => {
  assert.equal(oneTrade([7, 1, 5, 3, 6, 4]), 5);
  assert.equal(oneTrade([7, 6, 4, 3, 1]), 0);
  assert.equal(oneTrade([]), 0);
});

test("no_later_day", () => {
  assert.equal(oneTrade([1]), 0);
  assert.equal(oneTrade([2, 1]), 0);
  assert.equal(oneTrade([1, 4, 2]), 3);
});
