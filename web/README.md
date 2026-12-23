# Algo Ninja · Local practice and design studio

Browse the course by title, ID or difficulty and run each kata in JavaScript or Python. The build uses the native catalog order, public prompts, blank stubs and course tests.
The browser stores practice locally. It never edits CLI sheets or records CLI progress.

## Run locally

From the repository root, with Python 3.11+, Node 22.12+ or a newer supported Node release, npm and uv installed, run

```sh
npm --prefix web ci
npm --prefix web run build
npm --prefix web run preview -- --port 4196 --strictPort
```

Open [Practice](http://127.0.0.1:4196/algo-dojo/) and choose a kata with **Browse**. Edit the worksheet, press **Run tests** or Ctrl/Command + Enter, and inspect **Results** and **Console**. **Stop** interrupts a run. Changing the sheet or language cancels it. Kata 01 offers a separate **Logging demo** and **Run example** with custom arguments. Neither updates progress.

**Editing** — Tab indents a selection or inserts spaces to the next stop. Shift+Tab outdents. Enter uses the active language (two spaces for JavaScript, four for Python). Ctrl+M switches Tab to focus navigation. Escape leaves the editor. Use Ctrl/Command+Z and Shift+Ctrl/Command+Z for undo and redo within a sheet. Switching worksheets resets undo history.

Choose **Format** or Alt+Shift+F to format the entire draft. The dedicated same-origin worker loads Prettier for JS or Ruff WebAssembly for Python on demand. A first Python format downloads roughly 11 MB of uncompressed WASM. Syntax or worker errors keep the original draft. Changing drafts or editing cancels pending formatting. Formatting does not run tests or send source to a remote service. The browser needs to serve Vite worker modules and WASM under the configured base path.

In [System design](http://127.0.0.1:4196/algo-dojo/#/system-design), open any question and choose **Build design**. Connect components, check structure, run a hypothetical stress test and export Mermaid. Open a reference diagram only when you want to compare approaches. A structural match cannot verify consistency, isolation or recovery guarantees.

## Keep your work

Practice drafts, progress per language, attempts and hint depth survive refresh in this browser profile if storage succeeds. A full passing run marks that language passed. A later failing run clears that flag. Archived passes still count as solves. Redo archives changed work and restores the blank sheet. Older browser drill records remain in backups. The CLI still supports timed and untimed drills.

Use **Download backup** before changing devices, clearing browser data or switching origins. **Restore backup** validates the file and asks before replacing stored work. A storage warning means you should download your work before leaving. Studio drafts live separately in IndexedDB. Export each design from its workspace. Practice backups do not contain drawings.

After checking a nonempty design, use **Finish attempt** to record the review counts, timestamp and rubric version locally. Each check can be recorded once, even with gaps. Completion records an attempt and makes no claim of mastery or identity. **Local attempts** shows earlier rubric versions and offers a separate JSON download and restore for this exercise. Restoring history merges matching records once. **Clear history** removes all attempts for that exercise in this browser, leaving drawings and practice untouched. Before switching browsers, export both the draft and its history. The history limit is 5,000 attempts per exercise. Export and clear to start a new collection.

Keep using the same host and port. For example, localhost and 127.0.0.1 use separate storage, as do different ports. Local practice state is independent of CLI history. Avoid sharing backups containing personal code.

Use the preview server for this build. The sandbox pages are generated during the build. Local preview serves the five pinned Python runtime files from the installed npm package. The published site fetches them from jsDelivr. To update Pyodide, review the version, regenerate the hashes with `node web/scripts/pin-runtime.mjs`, and verify both delivery paths.

## Verify

After building, run `npm --prefix web run test:startup` to [check startup and cache budgets](../docs/startup.md) with Chromium on port 4233.

```sh
uv sync --frozen
npm --prefix web run test:unit
(cd web && npx playwright install chromium firefox webkit)
npm --prefix web run test:e2e
```

The last command uses a separate preview on port 4194 and the repository’s Python virtual environment. Set DOJO_PYTHON to override the interpreter. Native parity runs the two controlled fixtures in temporary directories. The browser tests compare named outcomes with Node and pytest. Keep fixtures, references, node_modules and local work out of the web artifact.

## Full catalog verification

Leave the local preview running on port 4196. From the repository root run

```sh
PARITY_URL=http://127.0.0.1:4196/algo-dojo/ PYTHON="$PWD/.venv/bin/python" node web/scripts/parity.mjs
```

This compares Chromium against native Node and pytest per test ID for both reference and blank-stub fixtures, using temporary sheets. Verification loads controlled passing and failing inputs in disposable browser contexts. The artifact excludes reference files and working sheets. Hints, lessons and design answers are public course content, loaded on demand. Pass IDs after the command to focus browser checks on specific katas. Use PARITY_INVENTORY_ONLY=1 to compare manifests without launching Chromium.

The JS build validates the course loader and assertions with Vite's parser. Deep comparisons cover primitives, nested arrays and records. Python supports plain test functions and pytest.raises for ValueError and KeyError. Test locals stay alive until worker termination to avoid recursive destruction of very deep trees on the WebAssembly stack. Adding new test forms may require updating these adapters.

## Boundaries

The trusted page only passes the selected sheet, tests and verified assets into a new opaque sandbox. A hashed controller starts a classic blob worker. JavaScript modules load from worker-local blob URLs. Python boots from verified bytes via a temporary two-URL in-memory fetch adapter, restores fetch and writes the worksheet into its virtual filesystem. The worker checks opaque origin and a blocked connection before evaluation. Its CSP intentionally rejects a data URL probe, which can produce a developer-console warning.

Runtime startup has 30 seconds. Sheet evaluation and tests share two seconds. The controller terminates the worker and the page discards the frame. The parent checks test IDs, result types and output ordering. Displayed logs are bounded to 500 messages or 64 KiB, including event metadata. Hard termination can lose buffered output. The sandbox reduces access, but cannot prevent all resource exhaustion or tampered results. This is local practice, unsuitable for trusted grading.

## Progress

Open **Progress** from the local header or visit [your practice list](http://127.0.0.1:4196/algo-dojo/#/progress). A kata counts once if either language is solved. Both means the same kata has a solve in each language. A failed run clears the current pass, while passes archived by Redo still count. Language filters leave the editor preference alone. Back returns to the filtered list during the same session.

The list uses browser practice marks on the current origin. Restore an exported practice backup to transfer your progress between sites. Progress is local by default. Set `DOJO_FEATURE_progress=false` for a local build without it.

## Feature flags

[The registry](features.ts) defines the description and defaults for every flag. The local profile enables System Design on localhost, 127.0.0.1 and [::1]. Pages explicitly builds with the production profile, which omits the studio, its course assets and its links. Old bookmarks return to Practice. Local drawings stay in their original browser storage.

To try the public configuration on your machine, use the same profile for the build, unit tests and smoke test.

```sh
DOJO_PROFILE=production npm --prefix web run build -- --base=/
DOJO_PROFILE=production npm --prefix web run test:unit
npm --prefix web run preview -- --base=/ --port 4216 --strictPort
# In another terminal
DOJO_PROFILE=production node web/scripts/pages-smoke.mjs http://127.0.0.1:4216/
```

For a single build, pass `DOJO_FEATURE_systemDesign=false` or `true` before the build command. Explicit values override the profile. Unknown keys, profiles and invalid booleans stop the build. Run the normal local build again to restore defaults. Changing a flag requires a rebuild. A URL or browser preference cannot enable an omitted feature. Flags control releases and cannot protect secrets.

For a new feature, add its key and both defaults to the registry, expose a guarded value in [src/features.ts](src/features.ts), and use it for navigation, routes and content links. Guard lazy imports with the literal `__FLAGS__.key` and skip any matching asset output in Vite. Test both profiles and update the Pages smoke check when promoting a feature. Remove the flag and its guards when rollout is complete.

## GitHub Pages

[Open Algo Ninja](https://algo.ninja/). The Pages workflow builds from `main`, scans `web/dist` and tests both runners and the production feature settings in Chromium before publishing. A pull request that changes the deployment workflow, smoke test or Vite configuration runs the build checks without deploying.

The default deployment path follows the repository name. Local preview keeps `/algo-dojo/`. To verify the project path locally, use the same base for both commands.

```sh
npm --prefix web run build -- --base=/algo-ninja/
npm --prefix web run preview -- --base=/algo-ninja/ --port 4216 --strictPort
```

From another terminal run `node web/scripts/pages-smoke.mjs http://127.0.0.1:4216/algo-ninja/`. To verify the hosted Python downloads, repeat with the live HTTPS URL. The smoke test needs Playwright Chromium and uses a fresh browser profile.

Keep the Pages publishing source set to GitHub Actions. The custom domain uses `PAGES_BASE_PATH=/`. Export practice and studio backups before changing origins.

To recover a prior release, revert the faulty change through a pull request and verify the automatic deployment. If the issue is a temporary build failure, rerun the workflow on `main`. A failed preflight leaves the previous site in place.
