import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { ferryLoad } = await loadKata(kataDir);

test("searches the answer", () => {
  if (process.env.DOJO_REFERENCE === "1") {
    return;
  }
  const source = readFileSync(path.join(kataDir, "solution.js"), "utf8");
  assert.equal(source.includes("/ 2") || source.includes(">> 1"), true);
});

function scan(weights, days) {
  function packs(capacity) {
    let used = 1;
    let load = 0;
    for (const weight of weights) {
      if (load + weight <= capacity) {
        load += weight;
      } else {
        used += 1;
        load = weight;
      }
    }
    return used <= days;
  }
  let capacity = Math.max(...weights);
  while (!packs(capacity)) {
    capacity += 1;
  }
  return capacity;
}

test("examples", () => {
  const weights = [4, 2, 8, 1, 3, 5];
  const snapshot = weights.slice();
  for (let days = 1; days <= weights.length; days += 1) {
    assert.equal(ferryLoad(weights, days), scan(weights, days));
  }
  assert.deepEqual(weights, snapshot);
});

test("examples_1", () => {
  assert.equal(ferryLoad([1, 2, 3, 4, 5], 3), 6);
});

test("examples_2", () => {
  assert.equal(ferryLoad([1, 2, 3, 4, 5], 1), 15);
});

test("examples_3", () => {
  assert.equal(ferryLoad([1, 2, 3, 4, 5], 5), 5);
});

test("examples_4", () => {
  assert.equal(ferryLoad([3, 2, 2, 4, 1, 4], 3), 6);
});

test("examples_5", () => {
  assert.equal(ferryLoad([10], 1), 10);
});

test("invalid", () => {
  assert.throws(() => ferryLoad([], 1), Error);
  assert.throws(() => ferryLoad([1, 0], 1), Error);
  assert.throws(() => ferryLoad([1, -2], 1), Error);
  assert.throws(() => ferryLoad([1, 2], 0), Error);
  assert.throws(() => ferryLoad([1, 2], 3), Error);
});

test("order prevents perfect split", () => {
  assert.deepEqual(ferryLoad([4, 4, 2, 2], 2), 8);
});
