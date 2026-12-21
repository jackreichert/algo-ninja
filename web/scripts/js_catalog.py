"""Compile the browser suites in one parser process without running kata code."""
import json
import subprocess
from pathlib import Path

_DRIVER = """
import {json} from 'node:stream/consumers';
import {adaptJavaScript} from './scripts/js_catalog.mjs';
const suites = await json(process.stdin);
for (const [id, tests] of Object.entries(suites)) {
  try {
    suites[id] = JSON.stringify(adaptJavaScript(tests));
  } catch (error) {
    console.error(id + ': ' + error.message);
    process.exit(1);
  }
}
console.log(JSON.stringify(suites));
"""


def js_suites(tests_by_id: dict[str, str]) -> dict[str, str]:
    result = subprocess.run(
        ["node", "--input-type=module", "-e", _DRIVER],
        cwd=Path(__file__).resolve().parents[1],
        input=json.dumps(tests_by_id), text=True, capture_output=True, timeout=30,
    )
    if result.returncode:
        raise ValueError(result.stderr.strip())
    return json.loads(result.stdout)


def js_suite(tests: str) -> str:
    return js_suites({"suite": tests})["suite"]


def js_ids(tests: str) -> list[str]:
    return json.loads(js_suite(tests))["names"]


def link_js_examples(catalog):
    """Instrument public assertions in the adapted suites in a single parser pass."""
    payload = {
        item["id"]: [json.loads(item["js"]["tests"]), item["example"]["entries"]["js"],
                     item["literalCases"]]
        for item in catalog if item.get("literalCases")
    }
    driver = """
import {json} from 'node:stream/consumers';
import {linkExamples} from './scripts/js_catalog.mjs';
const input = await json(process.stdin);
for (const [id, args] of Object.entries(input)) input[id] = JSON.stringify(linkExamples(...args));
console.log(JSON.stringify(input));
"""
    result = subprocess.run(
        ["node", "--input-type=module", "-e", driver],
        cwd=Path(__file__).resolve().parents[1],
        input=json.dumps(payload), text=True, capture_output=True, timeout=30, check=True,
    )
    return json.loads(result.stdout)
