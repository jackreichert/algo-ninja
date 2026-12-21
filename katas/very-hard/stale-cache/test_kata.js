import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { StaleCache } = await loadKata(kataDir);

test("frequency tie", () => {
  const cache = new StaleCache(2);
  cache.put("a", 1);
  cache.put("b", 2);
  assert.equal(cache.get("a"), 1);
  cache.put("c", 3);
  assert.equal(cache.get("b"), null);
  assert.equal(cache.get("c"), 3);
  cache.put("d", 4);
  assert.equal(cache.get("a"), null);
  assert.equal(cache.get("c"), 3);
  assert.equal(cache.get("d"), 4);
});

test("update does not evict", () => {
  assert.throws(() => new StaleCache(0), Error);
  const cache = new StaleCache(2);
  cache.put("a", 1);
  cache.put("b", 2);
  cache.put("a", 9);
  assert.equal(cache.get("a"), 9);
  assert.equal(cache.get("b"), 2);
  cache.put("a", 0);
  assert.equal(cache.get("a"), 0);
});
