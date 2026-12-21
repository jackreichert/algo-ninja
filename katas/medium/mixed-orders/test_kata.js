import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { mixedOrders } = await loadKata(kataDir);

test("examples", () => {
  assert.deepEqual(mixedOrders([1, 1, 2]), [[1, 1, 2], [1, 2, 1], [2, 1, 1]]);
  assert.deepEqual(mixedOrders([]), [[]]);
  assert.deepEqual(mixedOrders([1, 1, 1]), [[1, 1, 1]]);
});

test("dictionary_order", () => {
  const values = [2, 1, 1];
  assert.deepEqual(mixedOrders(values), [[1, 1, 2], [1, 2, 1], [2, 1, 1]]);
  assert.deepEqual(values, [2, 1, 1]);
});
