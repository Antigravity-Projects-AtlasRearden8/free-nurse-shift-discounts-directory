# Free Nurse Shift Discounts Directory

An ad-free, local-first directory of **standing discounts and freebies** for nurses and allied healthcare workers—organized by **verification method** (`ID.me`, `Badge / SheerID`, `.edu / .org Email`) and **category** (`Footwear`, `Scrubs`, `Travel`, `Software`, `CEUs`).

Built by **Asdale Dynamics, LLC** to replace SEO-bloated blog lists full of expired 2020–2021 promo codes and broken links.

## What's Inside

- **`docs/`** — Plain-English Markdown guides covering standing offers, verification playbooks, and how to avoid expired-code traps:
  - [Directory by Verification Method](docs/by-verification-method.md)
  - [Directory by Category](docs/by-category.md)
  - [Verification Playbook (ID.me, SheerID, Badge, .edu)](docs/verification-playbook.md)
- **`site/`** — Offline-ready static HTML/CSS/JS directory with instant filtering by verification method, category, and search keyword.
- **`tests/`** — Automated offline test suite (`node --test`) verifying word counts, local Markdown links, and directory data integrity.

## Usage

### 1. Browse the Static Site Locally

Open `site/index.html` directly in your browser, or serve it locally with Python or Node:

```bash
# Option A: Python built-in server
python3 -m http.server 8080 --directory site

# Option B: Open directly on Linux
xdg-open site/index.html
```

Then visit `http://localhost:8080` in your browser to filter by verification method (`ID.me`, `Badge / SheerID`, `.edu / .org Email`) or category (`Footwear`, `Scrubs`, `Travel`, `Software`, `CEUs`).

### 2. Read the Markdown Guides

Read the guides directly in any Markdown viewer or terminal:

```bash
cat docs/by-verification-method.md
cat docs/by-category.md
cat docs/verification-playbook.md
```

### 3. Run the Automated Tests

```bash
node --test tests/directory.test.mjs
```

## License

MIT License — Copyright (c) 2026 Asdale Dynamics, LLC. See [LICENSE](LICENSE) for details.
