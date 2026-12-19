import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { ChainMap } = await loadKata(kataDir);

test("is hand written", () => {
  if (process.env.DOJO_REFERENCE === "1") {
    return;
  }
  const source = readFileSync(path.join(kataDir, "solution.js"), "utf8");
  for (const banned of ['new Map', 'new WeakMap']) {
    assert.equal(source.includes(banned), false, 'Write the buckets. The tests reject Map.');
  }
});

test("example", () => {
  const store = new ChainMap();
  store.put("a", 1);
  store.put("b", 2);
  assert.equal(store.get("a"), 1);
  assert.equal(store.size(), 2);
  store.put("a", 3);
  assert.equal(store.get("a"), 3);
  assert.equal(store.size(), 2);
  store.delete("b");
  assert.equal(store.has("b"), false);
  assert.equal(store.size(), 1);
});

test("missing and empty key", () => {
  const store = new ChainMap();
  assert.equal(store.has("a"), false);
  assert.throws(() => store.get("a"), Error);
  assert.throws(() => store.delete("a"), Error);
  assert.equal(store.size(), 0);
  store.put("", 5);
  assert.equal(store.get(""), 5);
  assert.equal(store.has(""), true);
  store.delete("");
  assert.equal(store.has(""), false);
});

test("many keys", () => {
  const store = new ChainMap();
  for (let index = 0; index < 40; index += 1) {
    store.put(`k${index}`, index);
  }
  store.put("k0", 100);
  assert.equal(store.size(), 40);
  assert.equal(store.get("k0"), 100);
  assert.equal(store.get("k39"), 39);
  store.delete("k20");
  assert.equal(store.has("k20"), false);
  assert.equal(store.size(), 39);
  assert.throws(() => store.get("k20"), Error);
  store.put("k20", 7);
  assert.equal(store.get("k20"), 7);
  assert.equal(store.size(), 40);
});

test("delete and reinsert zero value", () => {
  const mapping = new ChainMap();
  mapping.put("__proto__", 0);
  assert.deepEqual(mapping.has("__proto__"), true);
  mapping.delete("__proto__");
  assert.deepEqual(mapping.has("__proto__"), false);
  mapping.put("__proto__", 3);
  assert.deepEqual(mapping.get("__proto__"), 3);
  assert.deepEqual(mapping.size(), 1);
});
