# REL-005 · Practice and studio recovery

## Protect work before changing builds

In the original browser profile and origin, use **Download backup** for coding practice. For each design, use **Download draft** and download any kept or unsaved copies separately. Name copies by release, date and exercise. Store them privately. Backups contain source and notes. If saving failed, copy any visibly unsaved text separately before closing the tab. A later update cannot recover a draft that was never stored.

| Data | Location | Recovery boundary |
|---|---|---|
| Practice drafts, shared hints, language marks, archives and legacy drill data | Local storage key `algo-dojo:v1` | Restore the complete practice JSON. Replacement is not a merge. |
| Design document, layout, decisions and notes | IndexedDB `algo-dojo-studio`, stores `drafts` and `kept` | Restore each JSON drawing in its matching exercise. Mermaid omits layout and settings. |
| CLI practice | Local checkout | Browser backups do not include or modify CLI state. |

The scheme, host and port define the storage origin. Path changes on the same origin retain access. A separate domain, profile or local preview needs manual transfer. Leave the original origin reachable until recovery is confirmed.

## Roll back without overwriting records

1. Stop edits and close other editing tabs after exporting. Keep the current and last known good artifacts and the original backup files. Record which catalog and schema versions each reader understands.
2. In a fresh profile, try the backups against the proposed rollback build. Verify both languages, hints, solve counts, archives and historical drill rounds. Check each drawing, note and layout after a reload. Compare downloaded JSON by value.
3. Stop if the earlier build rejects a file, omits data or cannot recognize an exercise. Do not edit version numbers, remove IDs, clear storage or force replacement. Keep the newer compatible reader available. For a regression unrelated to storage, prepare a narrow revert retaining the compatible reader and get owner review.
4. Only after compatibility is verified, the owner can restore the reviewed site on the original origin. Reopen the saved state before attempting any import. If needed, restore validated files with explicit replacement confirmation, reload and compare again. Keep old exports until the restored build and the next upgrade both pass.

## Repeat the rehearsal

Use a disposable checkout with full Git history, Python, uv and Node as described in [browser setup](../web/README.md). The two [synthetic JSON files](../web/fixtures/backups/) were downloaded from the pre-rename release candidate `af04a51`. They include a timed round, archived solve, hints, two language drafts and a Notifications design with an API, note and zoom. Do not regenerate them from the current serializer.

```sh
uv sync --frozen
npm --prefix web ci
(cd web && npx playwright install chromium firefox webkit)
npm --prefix web run build
npm --prefix web run test:unit
legacy=$(mktemp -d)
git archive af04a51 | tar -x -C "$legacy"
npm --prefix "$legacy/web" ci
npm --prefix "$legacy/web" run build
REL005_LEGACY_DIST="$legacy/web/dist" npm --prefix web run test:e2e -- REL-005.spec.ts
```

The optional environment variable points to a trusted, locally built historical artifact. Playwright serves it at the same URL inside the test page, verifies the old title and exports, then switches back to the candidate in the same profile. Without this variable the suite still checks imports, rejection, reload and export on the candidate.

## Evidence and limits

On `2b50bbe` with the REL-005 changes, 98 web unit checks and six Playwright checks passed on a local preview using port 4232. Chromium, Firefox and WebKit restored the old files, refused truncated JSON, preserved the saved records after reload and re-exported matching data through both release transitions. The artifact scan passed.

The old app only accepts its own catalog and two-digit IDs. The round trip to that app covers shared IDs only. The candidate previously rejected valid local writes for three-digit and slug IDs. Three of four new unit cases failed before the fix. The corrected validator checks exact membership in the catalog. IDs `01`, `100`, `200` and a synthetic hyphenated ID pass, while unknown IDs are refused. All three browsers retained drafts and hints for 100 and 200 after reload. **Do not roll a profile containing these newer IDs back to a two-digit reader.** No live deployment or domain transfer was performed.
