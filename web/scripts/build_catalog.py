"""Build the public browser catalog from allowlisted course inputs only."""
import ast
import json
import re
import shutil
import subprocess
import sys
from pathlib import Path

WEB = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(WEB / "scripts"))
sys.path.insert(0, str(WEB.parent))
from js_catalog import js_suites, link_js_examples
from py_catalog import py_ids, link_examples

from dojo.catalog import KATAS, validate
from dojo.catalog_export import export_catalog
from dojo.practice import extract_followups, split_hints

DISPLAY = WEB / ".generated" / "catalog.json"
RUNNER = WEB / "src" / "generated.json"
MARKER = "PRIVATE_FIXTURE_DATA"
DISPLAY_BANNED = (
    "reference.py",
    "reference.js",
    "hints.md",
    "walkthrough.md",
    "lesson.md",
    "solution.py",
    "solution.js",
)


def _prompt(path: Path) -> str:
    prompt = path.read_text(encoding="utf8")
    prompt = prompt.split("\n", 1)[1].split("```bash")[0].strip()
    prompt = prompt.removesuffix("Edit `solution.py` or `solution.js`.").strip()
    # Native lesson links are relative to the repo and unavailable in the browser.
    return re.sub(r"\[([^\]]+)\]\(\.\./[^)]+\)", r"\1", prompt)


def literal_cases(prompt, spec):
    """Extract public input data only. Never execute example statements."""
    section = prompt.partition("## Examples\n")[2].partition("\n## ")[0]
    name = spec["entries"]["py"]
    cases = []
    for block in re.findall(r"^```python\n(.*?)^```", section, re.M | re.S):
        try:
            statements = ast.parse(block).body
        except SyntaxError:
            continue
        bindings = {}
        for stmt in statements:
            if isinstance(stmt, ast.Assign) and len(stmt.targets) == 1 and isinstance(stmt.targets[0], ast.Name):
                bindings[stmt.targets[0].id] = stmt.value
                continue
            if not isinstance(stmt, ast.Expr) or not isinstance(stmt.value, ast.Compare):
                continue
            expr = stmt.value
            call = expr.left
            if (not isinstance(call, ast.Call) or not isinstance(call.func, ast.Name)
                    or call.func.id != name or call.keywords or len(call.args) != spec["arity"]
                    or len(expr.ops) != 1 or not isinstance(expr.ops[0], (ast.Eq, ast.Is))):
                continue
            try:
                args = [ast.literal_eval(bindings.get(a.id, a) if isinstance(a, ast.Name) else a)
                        for a in call.args]
                values = ", ".join(json.dumps(a, ensure_ascii=False, allow_nan=False) for a in args)
            except (TypeError, ValueError):
                continue
            cases.append(dict(input=f"{name}({values})", expected=ast.unparse(expr.comparators[0])))
    return cases


def example_spec(item):
    """Expose only simple, matching public entry points from both starters."""
    body = ast.parse(item["py"]["stub"]).body
    functions = [node for node in body if isinstance(node, ast.FunctionDef)]
    js = re.findall(r"^export function (\w+)\(([^)]*)\)", item["js"]["stub"], re.M)
    if len(js) != 1 or len(functions) != 1 or any(isinstance(n, ast.ClassDef) for n in body):
        return None
    fn = functions[0]
    args = fn.args
    if args.vararg or args.kwarg or args.kwonlyargs or args.posonlyargs:
        return None
    names = [name.strip() for name in js[0][1].split(",") if name.strip()]
    if not 1 <= len(names) == len(args.args) <= 8:
        return None
    params = []
    for arg in args.args:
        annotation = ast.unparse(arg.annotation) if arg.annotation else ""
        kind = {"int": "integer", "str": "string", "list | None": "nullable-array"}.get(annotation)
        if not kind and re.match(r"^(list|tuple)(\[|$)", annotation) and set(
            re.findall(r"\w+", annotation)
        ) <= {"list", "tuple", "int", "str", "None"}:
            kind = "array"
        if not kind:
            return None
        params.append(kind)
    return dict(id=item["id"], entries=dict(js=js[0][0], py=fn.name), arity=len(names), params=params)


def assemble(katas):
    """Return the runner JSON and the versioned display index.

    The runner keeps prompts, stubs, and test ids. The display index is the
    CAT-001 projection. Reference, hint, walkthrough, and solution files are
    never read.
    """
    if not katas:
        raise ValueError("Empty kata catalog")
    javascript = js_suites({
        kata.id: (kata.path / "test_kata.js").read_text(encoding="utf8") for kata in katas
    })
    catalog = []
    for kata in katas:
        item = dict(id=kata.id, slug=kata.slug, title=kata.title, minutes=kata.minutes,
                    difficulty=kata.difficulty, prompt=_prompt(kata.path / "prompt.md"))
        for lang in ("js", "py"):
            try:
                if lang == "js":
                    tests = javascript[kata.id]
                    ids = json.loads(tests)["names"]
                else:
                    tests = (kata.path / "test_kata.py").read_text(encoding="utf8")
                    ids = py_ids(tests)
                if not ids or len(set(ids)) != len(ids):
                    raise ValueError("Missing or duplicate tests")
                stub = (kata.path / f"stub.{lang}").read_text(encoding="utf8")
                item[lang] = dict(stub=stub, tests=tests, ids=ids, caseIds=[])
            except Exception as error:
                raise ValueError(f"{kata.key} ({lang}): {error}") from error
        spec = example_spec(item)
        if spec:
            item["example"] = spec
            examples = literal_cases(item["prompt"], spec)
            if examples:
                item["literalCases"] = examples
                item["py"]["tests"] = link_examples(
                    item["py"]["tests"], spec["entries"]["py"], examples, item["py"]["caseIds"]
                )
        catalog.append(item)
    linked = link_js_examples(catalog)
    for item in catalog:
        if item["id"] in linked:
            suite = json.loads(linked[item["id"]])
            item["js"]["caseIds"] = suite.pop("caseIds")
            item["js"]["tests"] = json.dumps(suite, ensure_ascii=False)
        for lang in ("js", "py"):
            suite = item[lang]
            public = suite["caseIds"]
            if None in public:
                raise ValueError(f"{item['slug']} ({lang}): missing standalone test for case {public.index(None) + 1}")
            # Number public examples in prompt order, then remaining tests in native order.
            suite["caseIds"] = public + [name for name in suite["ids"] if name not in public]
            if sorted(suite["caseIds"]) != sorted(suite["ids"]):
                raise ValueError(f"{item['slug']} ({lang}): ambiguous case mapping")
    display = export_catalog(katas)
    payload = json.dumps(catalog)
    if MARKER in display or MARKER in payload:
        raise ValueError("private marker leaked into the build")
    for name in DISPLAY_BANNED:
        if name in display:
            raise ValueError(f"display index contains {name}")
    return payload, display


def publish(katas, runner_path: Path = RUNNER, display_path: Path = DISPLAY) -> None:
    payload, display = assemble(katas)
    runner_path.parent.mkdir(parents=True, exist_ok=True)
    display_path.parent.mkdir(parents=True, exist_ok=True)
    runner_path.write_text(payload, encoding="utf8")
    display_path.write_text(display, encoding="utf8")


LESSON_NAME = re.compile(r"^[a-z0-9-]+$")
NESTED_LESSON = re.compile(r"\]\((?:\.\./)*lessons/([a-z0-9-]+)\.md\)")
LOCAL_LESSON = re.compile(r"\]\(([a-z0-9-]+)\.md\)")


def _extract(payload: dict) -> dict:
    completed = subprocess.run(
        ["node", str(WEB / "scripts" / "course" / "extract.ts")],
        input=json.dumps(payload),
        text=True,
        capture_output=True,
        check=False,
        timeout=60,
        cwd=WEB,
    )
    if completed.returncode != 0:
        message = completed.stderr.strip().splitlines()
        raise ValueError(message[-1] if message else "course extract failed")
    return json.loads(completed.stdout)


def _check_parser() -> None:
    sample = "# Hints\n\n## 1\nFirst.\n\n## 2\nSecond.\n\n## 3\nThird.\n"
    walk = "# Walk\n\n## Follow-ups\n\n- One.\n\n## Next\n\nLater.\n"
    parsed = _extract({"lessons": {}, "katas": [
        {"slug": "sample", "hints": sample, "walkthrough": walk},
    ]})
    item = parsed["katas"][0]
    if item["hints"] != split_hints(sample) or item["followups"] != extract_followups(walk):
        raise ValueError("course extract drifted from the CLI helpers")
    if item["followups"] != "- One." or "Later." in item["followups"]:
        raise ValueError("follow-ups did not stop at the next heading")
    missing = _extract({"lessons": {}, "katas": [
        {"slug": "sample", "hints": sample, "walkthrough": "no heading"},
    ]})
    if missing["katas"][0]["followups"] != "":
        raise ValueError("missing follow-ups were not empty")
    try:
        _extract({"lessons": {}, "katas": [
            {"slug": "sample", "hints": "# Hints\n", "walkthrough": ""},
        ]})
    except ValueError:
        return
    raise ValueError("malformed hints were accepted")


def _linked_lessons(walks: list[str]) -> dict[str, str]:
    folder = WEB.parent / "lessons"
    names: set[str] = set()
    bodies: dict[str, str] = {}
    queue = [name for walk in walks for name in NESTED_LESSON.findall(walk)]
    while queue:
        name = queue.pop()
        if name in names or not LESSON_NAME.fullmatch(name):
            continue
        path = folder / f"{name}.md"
        if not path.is_file():
            raise ValueError(f"missing lesson {name}")
        names.add(name)
        body = path.read_text(encoding="utf8")
        bodies[name] = body
        queue.extend(NESTED_LESSON.findall(body))
        queue.extend(LOCAL_LESSON.findall(body))
    return {name: bodies[name] for name in sorted(names)}


def publish_guides(katas, guide_dir: Path, media_dir: Path) -> None:
    """Write hint, follow-up, and lesson fragments outside the runner catalog.

    The runner payload stays free of hint and walkthrough text. A pass reads
    the small guide file. The walkthrough file is fetched only when opened.
    """
    _check_parser()
    walks = [(kata.path / "walkthrough.md").read_text(encoding="utf8") for kata in katas]
    studies = [(kata.path / "lesson.md").read_text(encoding="utf8") for kata in katas]
    lessons = _linked_lessons(walks + studies)
    payload = {
        "lessons": lessons,
        "katas": [{
            "slug": kata.slug,
            "hints": (kata.path / "hints.md").read_text(encoding="utf8"),
            "walkthrough": walk,
            "study": study,
        } for kata, walk, study in zip(katas, walks, studies)],
    }
    parsed = _extract(payload)
    blob = json.dumps(parsed)
    if MARKER in blob:
        raise ValueError("private marker leaked into the guide")
    by_slug = {item["slug"]: item for item in parsed["katas"]}
    if set(by_slug) != {kata.slug for kata in katas}:
        raise ValueError("guide extract did not cover the catalog")
    for kata, walk, study in zip(katas, walks, studies):
        item = by_slug[kata.slug]
        hints = (kata.path / "hints.md").read_text(encoding="utf8")
        if item["hints"] != split_hints(hints) or item["followups"] != extract_followups(walk):
            raise ValueError(f"{kata.key}: guide sections do not match the CLI")
        if not LESSON_NAME.fullmatch(kata.slug):
            raise ValueError(f"{kata.key}: unsafe slug")
    if guide_dir.exists():
        shutil.rmtree(guide_dir)
    if media_dir.exists():
        shutil.rmtree(media_dir)
    lesson_dir = guide_dir / "lessons"
    lesson_dir.mkdir(parents=True)
    media_dir.mkdir(parents=True)
    for name, markdown in parsed["lessons"].items():
        if not LESSON_NAME.fullmatch(name):
            raise ValueError("unsafe lesson name")
        (lesson_dir / f"{name}.json").write_text(
            json.dumps({"markdown": markdown}, ensure_ascii=False) + "\n",
            encoding="utf8",
        )
    for kata in katas:
        item = by_slug[kata.slug]
        (guide_dir / f"{kata.slug}.json").write_text(
            json.dumps({
                "hints": item["hints"],
                "followups": item["followupsMarkdown"],
            }, ensure_ascii=False) + "\n",
            encoding="utf8",
        )
        (guide_dir / f"{kata.slug}.lesson.json").write_text(
            json.dumps({"markdown": item["study"]}, ensure_ascii=False) + "\n",
            encoding="utf8",
        )
        (guide_dir / f"{kata.slug}.walkthrough.json").write_text(
            json.dumps({"markdown": item["lesson"]}, ensure_ascii=False) + "\n",
            encoding="utf8",
        )
        if f"media/{kata.slug}/sort.gif" not in item["lesson"]:
            continue
        source = kata.path / "sort.gif"
        if not source.is_file():
            raise ValueError(f"{kata.key}: missing sort animation")
        target = media_dir / kata.slug
        target.mkdir()
        shutil.copyfile(source, target / "sort.gif")


def _publish_designs() -> None:
    completed = subprocess.run(
        [
            sys.executable,
            str(WEB / "scripts" / "system-designs" / "publish.py"),
            str(WEB.parent / "system-designs"),
            str(WEB / ".generated" / "system-designs"),
        ],
        check=False,
    )
    if completed.returncode != 0:
        raise ValueError("system-design publish failed")


def build() -> None:
    katas = validate(KATAS)
    publish(katas)
    publish_guides(katas, WEB / ".generated" / "guide", WEB / ".generated" / "media")
    _publish_designs()


if __name__ == "__main__":
    build()
