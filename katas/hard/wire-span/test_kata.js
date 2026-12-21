import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { wireSpan } = await loadKata(kataDir);

test("examples", () => {
  assert.equal(wireSpan([[0, 0], [2, 2], [3, 10], [5, 2], [7, 0]]), 20);
  assert.equal(wireSpan([[0, 0]]), 0);
});

test("two points", () => {
  assert.equal(wireSpan([[0, 0], [3, 4]]), 7);
  assert.equal(wireSpan([]), 0);
});
