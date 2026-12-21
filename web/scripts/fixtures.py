"""Emit native outcomes only. Never open the learner's worksheets."""
import json
import os
import shutil
import subprocess
import sys
from pathlib import Path
from tempfile import TemporaryDirectory
from xml.etree import ElementTree

SCRIPTS = Path(__file__).resolve().parent
ROOT = SCRIPTS.parents[1]
sys.path.insert(0, str(ROOT))
from dojo.catalog import discover


def run(root, command, expected):
    env = os.environ.copy()
    for key in ("DOJO_REFERENCE", "DOJO_SUBMIT", "PYTEST_ADDOPTS", "PYTHONPATH"):
        env.pop(key, None)
    env.update(PYTHONDONTWRITEBYTECODE="1", PYTEST_DISABLE_PLUGIN_AUTOLOAD="1")
    result = subprocess.run(command, env=env, cwd=root, capture_output=True, timeout=150)
    if result.returncode != expected:
        raise RuntimeError(f"Native runner {command[0]} exited {result.returncode}, expected {expected}")
    return result.stdout.decode()


def python_results(root, expected):
    pytest = [sys.executable, "-m", "pytest", "-o", "addopts=--import-mode=importlib"]
    collected = run(root, [*pytest, "--collect-only", "-q", "katas"], 0)
    ids = [line.split("::") for line in collected.splitlines() if line.startswith("katas/")]
    run(root, [*pytest, "-q", "--tb=no", "--junitxml=results.xml", "katas"], expected)
    tests = list(ElementTree.parse(root / "results.xml").iter("testcase"))
    for (path, name), test in zip(ids, tests, strict=True):
        classname = path.removesuffix(".py").replace("/", ".")
        if (test.get("classname") != classname or test.get("name") != name
                or test.find("error") is not None or test.find("skipped") is not None):
            raise RuntimeError(f"Skipped, errored or unmatched Python test {path}::{name}")
        yield path, name, test.find("failure") is None


def javascript_results(root, expected, paths):
    command = ["node", "--test", f"--test-reporter={SCRIPTS / 'parity-reporter.mjs'}", *paths]
    for line in run(root, command, expected).splitlines():
        row = json.loads(line)
        if row["skipped"]:
            raise RuntimeError(f"Skipped JS test {row['file']}::{row['name']}")
        path = Path(row["file"])
        yield str(path.relative_to(root) if path.is_absolute() else path), row["name"], row["passed"]


def fixture(katas, root, case, lang):
    tests = {}
    for kata in katas:
        folder = kata.path.relative_to(ROOT)
        (root / folder).mkdir(parents=True, exist_ok=True)
        path = folder / f"test_kata.{lang}"
        tests[str(path)] = kata.slug
        shutil.copyfile(ROOT / path, root / path)
        shutil.copyfile(kata.path / f"{case}.{lang}", root / folder / f"solution.{lang}")
    expected = int(case == "stub")
    results = {slug: {} for slug in tests.values()}
    rows = (python_results(root, expected) if lang == "py"
            else javascript_results(root, expected, tests))
    for path, name, passed in rows:
        suite = results[tests[path]]
        if name in suite:
            raise RuntimeError(f"Duplicate {path}::{name}")
        suite[name] = passed
    for slug, suite in results.items():
        if not suite or all(suite.values()) != (case == "reference"):
            failures = [key for key, passed in suite.items() if not passed]
            raise RuntimeError(f"Empty or unexpected outcomes {slug}.{lang}/{case}: {failures}")
    return results


def main():
    katas = discover()
    if not katas:
        raise RuntimeError("Empty catalog")
    report = [{"slug": k.slug, "id": k.id, "folder": str(k.path.relative_to(ROOT))} for k in katas]
    for case in ("reference", "stub"):
        with TemporaryDirectory() as directory:
            root = Path(directory).resolve()
            (root / "dojo").mkdir()
            for name in ("package.json", "pyproject.toml", "dojo/__init__.py", "dojo/loader.py",
                         "dojo/load_kata.js", "dojo/compare.py", "dojo/compare.js"):
                shutil.copyfile(ROOT / name, root / name)
            for lang in ("py", "js"):
                results = fixture(katas, root, case, lang)
                for kata in report:
                    pair = kata.setdefault(lang, {})
                    rows = results[kata["slug"]]
                    if pair and rows.keys() != pair["reference"].keys():
                        raise RuntimeError(f"Native inventory changed {kata['slug']}.{lang}")
                    pair[case] = rows
                print(f"Native {case}.{lang}: {len(katas)} suites, "
                      f"{sum(map(len, results.values()))} tests", file=sys.stderr)
    print(json.dumps(report))


if __name__ == "__main__":
    main()
