"""Emit native kata 01 outcomes for the two browser prototype fixtures."""

import json
import os
import shutil
import subprocess
import sys
from pathlib import Path
from tempfile import TemporaryDirectory
from xml.etree import ElementTree

WEB = Path(__file__).resolve().parents[1]
ROOT = WEB.parent
sys.path.insert(0, str(ROOT))
from dojo.catalog import resolve


def run_fixture(kata: Path, lang: str, case: str):
    with TemporaryDirectory() as temp:
        root = Path(temp)
        folder = kata.relative_to(ROOT)
        (root / folder).mkdir(parents=True)
        (root / "dojo").mkdir()
        helpers = ("load_kata.js", "compare.js") if lang == "js" else (
            "__init__.py", "loader.py", "compare.py"
        )
        for name in helpers:
            shutil.copyfile(ROOT / "dojo" / name, root / "dojo" / name)
        test = folder / f"test_kata.{lang}"
        shutil.copyfile(ROOT / test, root / test)
        fixture = WEB / "fixtures" / f"{case}.{lang}.txt"
        shutil.copyfile(fixture, root / folder / f"solution.{lang}")
        if lang == "js":
            shutil.copyfile(ROOT / "package.json", root / "package.json")
            command = ["node", "--test", "--test-reporter=junit",
                       "--test-reporter-destination=result.xml"]
        else:
            command = [sys.executable, "-m", "pytest", "--junitxml=result.xml"]
        process = subprocess.run(
            [*command, test], cwd=root, capture_output=True, timeout=20,
            env={**os.environ, "DOJO_REFERENCE": "0", "DOJO_SUBMIT": "0"},
        )
        report = ElementTree.parse(root / "result.xml")
        results = [
            {"id": item.attrib["name"], "passed": item.find("failure") is None}
            for item in report.iter("testcase")
        ]
        failed = any(not row["passed"] for row in results)
        if (not results or report.find(".//error") is not None
                or report.find(".//skipped") is not None
                or failed != (case == "fail") or process.returncode != int(failed)):
            raise RuntimeError(f"Unexpected native result for {case}.{lang}")
        return results


if __name__ == "__main__":
    kata = resolve("01").path
    print(json.dumps({
        lang: {case: run_fixture(kata, lang, case) for case in ("pass", "fail")}
        for lang in ("js", "py")
    }))
