import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { queueRebuild } = await loadKata(kataDir);

test("example", () => {
  assert.deepEqual(
    queueRebuild([[7, 0], [4, 4], [7, 1], [5, 0], [6, 1], [5, 2]]),
    [[5, 0], [7, 0], [5, 2], [6, 1], [4, 4], [7, 1]],
  );
});

test("same_height_uses_the_smaller_count", () => {
  const people = [[5, 1], [5, 0]];
  assert.deepEqual(queueRebuild(people), [[5, 0], [5, 1]]);
  assert.deepEqual(people, [[5, 1], [5, 0]]);
});

test("taller_person_between_equal_heights", () => {
  const people = [[5, 1], [5, 0], [6, 0]];
  assert.deepEqual(queueRebuild(people), [[5, 0], [5, 1], [6, 0]]);
  assert.deepEqual(people, [[5, 1], [5, 0], [6, 0]]);
});
