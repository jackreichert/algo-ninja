import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { starMatch } = await loadKata(kataDir);

test("examples", () => {
  assert.equal(starMatch("adceb", "*a*b"), true);
  assert.equal(starMatch("acdcb", "a*c?b"), false);
  assert.equal(starMatch("", "*"), true);
  assert.equal(starMatch("abc", ""), false);
});

test("edges", () => {
  assert.equal(starMatch("", ""), true);
  assert.equal(starMatch("", "?"), false);
  assert.equal(starMatch("abc", "*"), true);
  assert.equal(starMatch("abc", "a?c"), true);
  assert.equal(starMatch("ab", "a"), false);
});
