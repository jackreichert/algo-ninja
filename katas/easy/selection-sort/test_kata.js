import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { selectionSort } = await loadKata(kataDir);

test("is hand written", () => {
  if (process.env.DOJO_REFERENCE === "1") {
    return;
  }
  const source = readFileSync(path.join(kataDir, "solution.js"), "utf8");
  for (const banned of [".sort(", ".toSorted("]) {
    assert.equal(source.includes(banned), false);
  }
});

test("orders and leaves the input", () => {
  const samples = [[], [1], [2, 1], [1, 2, 2, 1], [5, 4, 3, 2, 1], [1, 2, 3], [-2, 0, -2, 5, 3], [3, 3, 3]];
  for (const sample of samples) {
    const snapshot = sample.slice();
    const result = selectionSort(sample);
    assert.deepEqual(result, snapshot.slice().sort((left, right) => left - right));
    assert.deepEqual(sample, snapshot);
    assert.notEqual(result, sample);
  }
});

test("a longer list", () => {
  const values = Array.from({ length: 50 }, (_, index) => ((index * 17) % 61) - 20);
  const snapshot = values.slice();
  const result = selectionSort(values);
  assert.deepEqual(result, snapshot.slice().sort((left, right) => left - right));
  assert.deepEqual(values, snapshot);
  assert.notEqual(result, values);
});

test("a reversed run", () => {
  assertSortedCopy(Array.from({ length: 40 }, (_, index) => 39 - index));
});

test("a repeated block", () => {
  assertSortedCopy(Array.from({ length: 6 }, () => [4, -3, 4, 0, -3, 8, 1, 2]).flat());
});

function assertSortedCopy(values) {
  const snapshot = values.slice();
  const result = selectionSort(values);
  const expected = snapshot.slice().sort((left, right) => left - right);
  const problems = [];
  if (!sameList(values, snapshot)) {
    problems.push(`input changed to ${JSON.stringify(values)}`);
  }
  if (result === values) {
    problems.push("result is the input object itself");
  }
  if (Array.isArray(result) && sameList(result, expected)) {
    if (problems.length > 0) {
      assert.fail(problems.join("\n"));
    }
    return;
  }
  problems.push(orderProblem(snapshot, expected, result));
  assert.fail(problems.join("\n"));
}

function orderProblem(snapshot, expected, result) {
  let detail = "lists differ";
  let index = 0;
  if (!Array.isArray(result)) {
    detail = `expected a list, got ${result === null ? "null" : typeof result}`;
  } else if (result.length !== expected.length) {
    detail = `length ${result.length} vs ${expected.length}`;
  } else {
    for (let cursor = 0; cursor < expected.length; cursor += 1) {
      if (result[cursor] !== expected[cursor]) {
        index = cursor;
        detail = `index ${cursor}: got ${result[cursor]}, expected ${expected[cursor]}`;
        break;
      }
    }
  }
  const lines = [
    detail,
    `input:    ${JSON.stringify(snapshot)}`,
    `expected: ${JSON.stringify(expected)}`,
    `actual:   ${JSON.stringify(result)}`,
  ];
  if (Array.isArray(result) && result.length > 0 && expected.length > 0) {
    lines.push(`around input:    ${around(snapshot, index)}`);
    lines.push(`around expected: ${around(expected, index)}`);
    lines.push(`around actual:   ${around(result, index)}`);
  }
  return lines.join("\n");
}

function around(items, index) {
  const start = Math.max(index - 3, 0);
  const stop = Math.min(index + 4, items.length);
  return `${JSON.stringify(items.slice(start, stop))} (indexes ${start}..${stop - 1})`;
}

function sameList(left, right) {
  if (left.length !== right.length) {
    return false;
  }
  for (let index = 0; index < left.length; index += 1) {
    if (left[index] !== right[index]) {
      return false;
    }
  }
  return true;
}

test("test_public_example_1", () => {
  assert.deepEqual(selectionSort([5, 1, 4, 2]), [1, 2, 4, 5]);
});

test("test_public_example_2", () => {
  assert.deepEqual(selectionSort([3, 3, 1]), [1, 3, 3]);
});
