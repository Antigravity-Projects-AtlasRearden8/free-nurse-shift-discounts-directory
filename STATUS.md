# Project Status

## What Was Built
- **`idea.md`**: Problem, audience, alternatives, and `VERDICT: BUILD`.
- **`docs/`** (4 Markdown guides, 3,151 total words, all local links verified):
  - `docs/by-verification-method.md`
  - `docs/by-category.md`
  - `docs/verification-playbook.md`
  - `docs/expired-myths-and-shift-checklist.md`
- **`site/`** (offline-ready static directory):
  - `site/index.html`, `site/styles.css`, `site/data.js` (31 standing offers across Footwear, Scrubs, Travel, Software, and CEUs, filterable by `ID.me`, `Badge / SheerID`, and `.edu / .org Email`).
- **`tests/directory.test.mjs`**: Offline `node --test` suite checking word counts, local Markdown links, data schema, `LICENSE`, `README.md`, and `site/index.html`.
- **`LICENSE`** & **`README.md`**: MIT License (`Copyright (c) 2026 Asdale Dynamics, LLC`) and `README.md` with copy-paste `Usage` commands.

## How to Run It
- **Static site**: Open `site/index.html` in a browser or run `python3 -m http.server 8080 --directory site`.
- **Tests**: Run `node --test tests/directory.test.mjs`.

## Verification Results
- `wc -w docs/*.md`: 3,151 words across 4 files.
- `node --test tests/directory.test.mjs`: 3/3 tests passed (0 failed, 0 skipped).

## Known Gaps
- Brand discount percentages and eligibility terms can change seasonally; users should confirm on the brand's verification portal at checkout.
