import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { teamMatch } = await loadKata(kataDir);

test("examples_1", () => {
  assert.equal(teamMatch(3, 3, [[0, 1], [1, 0], [1, 1], [2, 2]]), 3);
});

test("examples_2", () => {
  assert.equal(teamMatch(2, 2, [[0, 0], [1, 0]]), 1);
});

test("examples_3", () => {
  assert.equal(teamMatch(1, 1, []), 0);
});

test("gives_a_task_back", () => {
  assert.equal(teamMatch(2, 2, [[0, 0], [0, 1], [1, 0]]), 2);
});
