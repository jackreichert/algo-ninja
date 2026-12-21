async function loadPython(assets) {
  async function importAsset(name) {
    const url = URL.createObjectURL(new Blob([assets[name]], { type: 'text/javascript' }))
    try {
      return await import(url)
    } finally {
      URL.revokeObjectURL(url)
    }
  }

  await importAsset('pyodide.asm.js')
  const { loadPyodide } = await importAsset('pyodide.mjs')
  const indexURL = 'https://runtime.invalid/'
  const lockFileContents = JSON.parse(new TextDecoder().decode(assets['pyodide-lock.json']))
  // Pyodide 0.29.3 fetches these two URLs internally, even with lock data supplied.
  // Serve only verified bytes during bootstrap. No URL reaches the network.
  const originalFetch = globalThis.fetch
  globalThis.fetch = async url => {
    if (String(url) === indexURL + 'pyodide.asm.wasm') {
      return new Response(assets['pyodide.asm.wasm'], {
        headers: { 'Content-Type': 'application/wasm' },
      })
    }
    if (String(url) === indexURL + 'python_stdlib.zip') {
      return new Response(assets['python_stdlib.zip'])
    }
    throw new Error('Unexpected Python runtime request')
  }
  try {
    return await loadPyodide({ indexURL, lockFileContents, env: { PYTHONUNBUFFERED: "1" } })
  } finally {
    globalThis.fetch = originalFetch
  }
}

// Pyodide prints the innermost frame last. Only the worksheet has this path.
function learnerLine(error) {
  let line
  for (const frame of String(error?.message).matchAll(/^  File "\/kata\/solution\.py", line (\d+)(?:, in .*)?$/gm)) {
    line = Number(frame[1])
  }
  return line
}

async function execute(source, tests, assets, emit, ready) {
  const py = await loadPython(assets)
  return runPythonSuite(py, source, tests, emit, ready)
}

// Each execution owns a fresh worker, interpreter and virtual filesystem.
export function runPythonSuite(py, source, tests, emit, ready) {
  const { FS } = py
  FS.mkdir('/kata')
  FS.mkdir('/kata/dojo')
  FS.writeFile('/kata/solution.py', source)
  FS.writeFile('/kata/test_kata.py', tests)
  FS.writeFile('/kata/pytest.py', `
from contextlib import contextmanager

@contextmanager
def raises(expected):
    if expected not in (ValueError, KeyError):
        raise TypeError("Unsupported pytest.raises exception")
    try:
        yield
    except expected:
        return
    raise AssertionError(f"Expected {expected.__name__} to be raised")
`)
  FS.writeFile('/kata/dojo/loader.py', `
from importlib.util import module_from_spec, spec_from_file_location

def load_kata(kata_dir):
    spec = spec_from_file_location("dojo_kata_solution", kata_dir / "solution.py")
    solution = module_from_spec(spec)
    spec.loader.exec_module(solution)
    return solution
`)
  py.runPython(`
import sys
sys.path.insert(0, "/kata")
`)

  let testId, caseIndex
  py.globals.set('_case_index', index => { caseIndex = index < 0 ? undefined : index })
  function stream(channel) {
    const decoder = new TextDecoder()
    return {
      write(bytes) {
        const text = decoder.decode(bytes, { stream: true })
        if (text) emit(channel, text, testId, caseIndex)
        return bytes.length
      },
    }
  }
  py.setStdout(stream('stdout'))
  py.setStderr(stream('stderr'))
  ready()
  let ids
  try {
    ids = py.runPython(`
import test_kata
from contextlib import contextmanager
import json, reprlib
_checks = []

@contextmanager
def _dojo_case(index):
    row = dict(index=index, passed=False)
    _checks.append(row)
    def capture(value):
        try:
            row["actual"] = reprlib.repr(value)[:512]
        except Exception:
            row["actual"] = "[Unprintable]"
        return value
    _case_index(index)
    try:
        yield capture
        row["passed"] = True
    finally:
        _case_index(-1)

test_kata._dojo_case = _dojo_case
cases = {name: fn for name, fn in vars(test_kata).items()
         if name.startswith("test_") and callable(fn)}

# Releasing a long chain of nodes recursively can exhaust the Wasm stack
# after the assertions pass. Keep test locals alive until worker termination.
held = []
def keep_locals(code, offset, result):
    held.append(dict(sys._getframe(1).f_locals))

monitor = sys.monitoring
tool = monitor.PROFILER_ID
monitor.use_tool_id(tool, "dojo")
monitor.register_callback(tool, monitor.events.PY_RETURN, keep_locals)
for case in cases.values():
    monitor.set_local_events(tool, case.__code__, monitor.events.PY_RETURN)
list(cases)
`).toJs()
    if (!ids.length) throw new Error('No Python tests found')
  } catch (error) {
    emit('stderr', error.message)
    throw new Error('Python collection error: ' + error.message)
  }

  return ids.map(id => {
    testId = id
    py.globals.set('test_name', id)
    py.runPython('_checks.clear()')
    let result
    try {
      py.runPython('getattr(test_kata, test_name)()')
      result = { id, passed: true }
    } catch (error) {
      const kind = error.type === 'AssertionError' ? 'Assertion failed' : 'Runtime error'
      const failed = py.runPython('next((c["index"] for c in _checks if not c["passed"]), None)')
      emit('stderr', error.message, id, failed ?? undefined)
      result = { id, passed: false, line: learnerLine(error), error: kind + ': ' + error.message.slice(-1000) }
    }
    const checks = JSON.parse(py.runPython('json.dumps(_checks)'))
    if (checks.length) result.checks = checks
    return result
  })
}

// The call reads dojo_entry and dojo_args from the interpreter. Arguments are not
// written into solution.py.
export async function executeExample(source, example, assets, emit, ready) {
  const { entry, args } = example
  const py = await loadPython(assets)
  const { FS } = py
  FS.mkdir('/kata')
  FS.writeFile('/kata/solution.py', source)
  let testId
  function stream(channel) {
    const decoder = new TextDecoder()
    return {
      write(bytes) {
        const text = decoder.decode(bytes, { stream: true })
        if (text) emit(channel, text, testId)
        return bytes.length
      },
    }
  }
  py.setStdout(stream('stdout'))
  py.setStderr(stream('stderr'))
  py.globals.set('dojo_entry', entry)
  py.globals.set('dojo_args', typeof py.toPy === 'function' ? py.toPy(args) : args)
  ready()
  return py.runPython(`
import sys
sys.path.insert(0, "/kata")
import solution
target = getattr(solution, dojo_entry)
if not callable(target):
    raise TypeError("Example entry is not callable")
dojo_args = list(dojo_args)
target(*dojo_args)
`)
}
