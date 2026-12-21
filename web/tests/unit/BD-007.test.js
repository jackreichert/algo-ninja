import { expect, test } from 'vitest'
import { loadPyodide } from 'pyodide'
import { runPythonSuite } from '../../src/python-worker.js'
import { execFileSync } from 'node:child_process'

test('collection rejects unsupported imports, pytest features and test forms', () => {
  execFileSync('python3', ['-c', `
from scripts.py_catalog import py_ids
test = "def test_example(): pass"
assert py_ids("def _helper(): pass\\n" + test) == ["test_example"]
for source in ["", "import requests", "import pytest as p", "pytest.skip()", test,
               "class TestMore: pass", "def test_more(x): pass", "@pytest.mark.skip",
               "async def test_more(): pass", "def test_more(): yield 1",
               "def test_more():\\n    with pytest.raises(TypeError): pass",
               "def test_more():\\n    with pytest.raises(ValueError, match='x'): pass"]:
    try:
        py_ids(source and source + "\\n" + test)
    except ValueError:
        continue
    raise AssertionError(source)
`])
})

const suite = `
import pytest
from pathlib import Path
from dojo.loader import load_kata
sheet = load_kata(Path(__file__).parent)
def _run():
    sheet.Item().check()
def test_source():
    assert "banned" not in Path(__file__).with_name("solution.py").read_text()
def test_identity():
    item = sheet.Item()
    assert item.get() is item
def test_expected():
    with pytest.raises(ValueError):
        _run()
def test_key():
    with pytest.raises(KeyError):
        {}["missing"]
`

test('independent interpreters preserve source, identity, exceptions and test order', async () => {
  async function run(body, tests = suite) {
    const py = await loadPyodide()
    const source = `class Sub(ValueError): pass
class Item:
    def get(self): return self
    def check(self): ${body}`
    return runPythonSuite(py, source, tests, () => {}, () => {})
  }
  const good = await run('raise Sub()')
  expect(good.map(r => r.id)).toEqual(['test_source', 'test_identity', 'test_expected', 'test_key'])
  expect(good.every(r => r.passed)).toBe(true)
  const missing = await run('pass # banned')
  expect(missing.map(r => r.passed)).toEqual([false, true, false, true])
  expect(missing[2].error).toMatch(/Assertion failed:.*Expected ValueError/s)
  const wrong = await run('raise KeyError()')
  expect(wrong[2].error).toMatch(/Runtime error:.*KeyError/s)
  await expect(run('pass', 'raise ImportError("missing")')).rejects.toThrow(/collection error/)
}, 30000)
