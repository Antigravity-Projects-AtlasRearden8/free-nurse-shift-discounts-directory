import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const rootDir = path.resolve(import.meta.dirname, "..");

test("docs/ has at least 3 markdown files totaling 3000+ words with valid local links", () => {
  const docsDir = path.join(rootDir, "docs");
  const files = fs.readdirSync(docsDir).filter((f) => f.endsWith(".md"));
  assert.ok(files.length >= 3, `Expected >= 3 markdown files, found ${files.length}`);

  let totalWords = 0;
  for (const file of files) {
    const content = fs.readFileSync(path.join(docsDir, file), "utf8");
    const words = content.trim().split(/\s+/).filter(Boolean).length;
    totalWords += words;

    // Verify all local markdown links resolve to existing files
    const linkRegex = /\[[^\]]+\]\(([^)]+)\)/g;
    for (const match of content.matchAll(linkRegex)) {
      const target = match[1];
      if (target.startsWith("http://") || target.startsWith("https://") || target.startsWith("#")) {
        continue;
      }
      const cleanTarget = target.split("#")[0];
      const resolved = path.resolve(docsDir, cleanTarget);
      assert.ok(fs.existsSync(resolved), `Broken local link in ${file}: ${target}`);
    }
  }

  assert.ok(totalWords >= 3000, `Expected >= 3000 words in docs/, found ${totalWords}`);
});

test("site/data.js entries have valid required fields and allowed categories/verifications", () => {
  const { DISCOUNTS } = require(path.join(rootDir, "site", "data.js"));
  assert.ok(Array.isArray(DISCOUNTS) && DISCOUNTS.length >= 25, "Expected at least 25 discount entries");

  const allowedCategories = new Set(["Footwear", "Scrubs", "Travel", "Software", "CEUs"]);
  const allowedVerifications = new Set(["ID.me", "Badge / SheerID", ".edu / .org Email"]);

  for (const item of DISCOUNTS) {
    assert.ok(item.name && item.name.trim().length > 0, "Missing name");
    assert.ok(allowedCategories.has(item.category), `Invalid category: ${item.category}`);
    assert.ok(allowedVerifications.has(item.verification), `Invalid verification: ${item.verification}`);
    assert.ok(item.offer && item.offer.trim().length > 0, `Missing offer for ${item.name}`);
    assert.ok(item.notes && item.notes.trim().length > 0, `Missing notes for ${item.name}`);
  }
});

test("LICENSE, README.md, and site/index.html meet project requirements", () => {
  const license = fs.readFileSync(path.join(rootDir, "LICENSE"), "utf8");
  assert.ok(license.includes("Copyright (c) 2026 Asdale Dynamics, LLC"), "LICENSE missing exact copyright line");

  const readme = fs.readFileSync(path.join(rootDir, "README.md"), "utf8");
  assert.ok(readme.includes("## Usage"), "README.md missing Usage section");
  assert.ok(readme.includes("Asdale Dynamics, LLC"), "README.md missing Asdale Dynamics, LLC credit");

  const html = fs.readFileSync(path.join(rootDir, "site", "index.html"), "utf8");
  assert.ok(html.includes('<script src="data.js"></script>'), "site/index.html missing data.js script");
});
