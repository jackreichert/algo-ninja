import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const kata = await loadKata(kataDir);
const { RecentCache } = kata;

test("test_capacity_must_be_positive", () => {
  assert.throws(() => new RecentCache(0), Error);
  assert.throws(() => new RecentCache(-2), Error);
});

test("test_example_evicts_least_recently_used", () => {
  const cache = new RecentCache(2);
  cache.put("a", 1);
  cache.put("b", 2);
  assert.equal(cache.get("a"), 1);
  cache.put("c", 3);
  assert.equal(cache.get("b"), null);
  assert.equal(cache.get("a"), 1);
  assert.equal(cache.get("c"), 3);
});

test("test_update_refreshes_and_does_not_grow", () => {
  const cache = new RecentCache(2);
  cache.put("a", 1);
  cache.put("b", 2);
  cache.put("a", 3);
  cache.put("c", 4);
  assert.equal(cache.get("b"), null);
  assert.equal(cache.get("a"), 3);
  assert.equal(cache.get("c"), 4);
});

test("test_capacity_one_and_missing_key", () => {
  const cache = new RecentCache(1);
  assert.equal(cache.get("missing"), null);
  cache.put("a", 1);
  cache.put("b", 2);
  assert.equal(cache.get("a"), null);
  assert.equal(cache.get("b"), 2);
});

test("test_get_on_the_oldest_key_saves_it", () => {
  const cache = new RecentCache(2);
  cache.put("a", 1);
  cache.put("b", 2);
  assert.equal(cache.get("a"), 1);
  cache.put("c", 3);
  assert.equal(cache.get("a"), 1);
  assert.equal(cache.get("b"), null);
  assert.equal(cache.get("c"), 3);
});

test("zero value refreshes recency", () => {
  const cache = new RecentCache(2);
  cache.put("a", 0);
  cache.put("b", 1);
  assert.deepEqual(cache.get("a"), 0);
  cache.put("c", 2);
  assert.deepEqual(cache.get("b"), null);
  assert.deepEqual(cache.get("a"), 0);
});
