import { readFileSync } from "node:fs";
import { expect, test, vi } from "vitest";
import { adaptJavaScript } from "../../scripts/js_catalog.mjs";
import { preview } from "../../src/javascript-worker.js";

const tests = readFileSync(
  new URL("../../../katas/easy/phrase-palindrome/test_kata.js", import.meta.url), "utf8",
);

test("registers native IDs and keeps every assertion intact", () => {
  const { names, body } = adaptJavaScript(tests);
  expect(names).toHaveLength(10);
  expect(names[0]).toBe("test_panama");
  expect(names.at(-1)).toBe("test_digits_across_punctuation");
  expect(body).toBe(tests.slice(tests.indexOf('test("')).replaceAll("\r\n", "\n"));
  expect(() => adaptJavaScript(tests.replace("node:fs", "node:os"))).toThrow(/loader/);
  expect(() => adaptJavaScript(tests.replace("test_panama", "test_race_a_car"))).toThrow(/duplicate/);
  expect(() => adaptJavaScript(tests.slice(0, tests.indexOf('test("')))).toThrow(/Missing/);
});

test("console snapshots skip accessors and retain text without following cycles", () => {
  const get = vi.fn(() => { throw new Error("unexpected access"); });
  const item = { name: "<tag> 🌿" };
  Object.defineProperty(item, "danger", { enumerable: true, get });
  item.self = item;
  const snapshot = preview([item]);
  item.name = "changed";
  expect(snapshot).toBe("{name: <tag> 🌿, self: [Circular]}");
  expect(get).not.toHaveBeenCalled();
});

test("console snapshots bound depth, breadth and message size", () => {
  expect(preview([[[[["hidden"]]]]])).not.toContain("hidden");
  expect(preview([[...Array(12).fill(0), "hidden"]])).not.toContain("hidden");
  expect(preview(["x".repeat(9000)])).toHaveLength(4096);
});
