import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { dropDigits } = await loadKata(kataDir);

test("examples", () => {
  assert.equal(dropDigits("1432219", 3), "1219");
  assert.equal(dropDigits("10200", 1), "200");
  assert.equal(dropDigits("10", 2), "0");
  assert.equal(dropDigits("112", 1), "11");
});

test("edges", () => {
  assert.equal(dropDigits("9", 0), "9");
  assert.equal(dropDigits("100", 1), "0");
  assert.equal(dropDigits("10", 1), "0");
});
