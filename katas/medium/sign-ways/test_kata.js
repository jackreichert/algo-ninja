import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { signWays } = await loadKata(kataDir);

test("examples", () => {
  assert.equal(signWays([1, 1, 1, 1, 1], 3), 5);
  assert.equal(signWays([1], 2), 0);
  assert.equal(signWays([1], 1), 1);
});

test("parity_blocks", () => {
  assert.equal(signWays([1], -1), 1);
  assert.equal(signWays([1, 2], 2), 0);
});
