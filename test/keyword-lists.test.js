import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();

function read(rel) {
  return fs.readFileSync(path.join(ROOT, rel), "utf8");
}

function exists(rel) {
  return fs.existsSync(path.join(ROOT, rel));
}

const REQUIRED_FILES = [
  "idea.md",
  "LICENSE",
  "README.md",
  "STATUS.md",
  "worksheet/kdp-keyword-worksheet.html",
  "keywords/romance.md",
  "keywords/mystery.md",
  "keywords/nonfiction.md",
  "guides/choosing-kdp-keywords.md",
  "guides/kdp-categories-explained.md",
  "guides/using-the-worksheet.md",
];

test("all required files exist", () => {
  for (const rel of REQUIRED_FILES) {
    assert.ok(exists(rel), `missing required file: ${rel}`);
  }
});

test("LICENSE contains the exact copyright line", () => {
  const license = read("LICENSE");
  assert.ok(
    license.includes("Copyright (c) 2026 Asdale Dynamics, LLC"),
    "LICENSE missing exact copyright line"
  );
});

test("README has a Usage section with copy-paste commands", () => {
  const readme = read("README.md");
  assert.ok(/^#+\s*Usage\s*$/m.test(readme), "README missing Usage section");
  assert.ok(
    /node --test/.test(readme),
    "README missing copy-paste test command"
  );
  assert.ok(
    /xdg-open|open .*html/.test(readme),
    "README missing copy-paste worksheet command"
  );
  assert.ok(
    readme.includes("Asdale Dynamics, LLC"),
    "README missing Asdale Dynamics, LLC credit"
  );
});

test("idea.md carries VERDICT: BUILD", () => {
  const idea = read("idea.md");
  assert.ok(idea.includes("VERDICT: BUILD"), "idea.md missing VERDICT: BUILD");
  for (const label of [
    "Problem:",
    "Who:",
    "Today:",
    "Alternatives:",
    "Why this wins:",
  ]) {
    assert.ok(idea.includes(label), `idea.md missing label: ${label}`);
  }
});

test("each keyword list has twenty or more keyword phrases", () => {
  for (const genre of ["romance", "mystery", "nonfiction"]) {
    const content = read(`keywords/${genre}.md`);
    const body = content
      .split("\n")
      .filter((line) => !line.startsWith("#"))
      .join(" ");
    const phrases = body
      .split(",")
      .map((p) => p.replace(/[\[\]()*#`*_]/g, " ").trim())
      .filter((p) => p.length > 2);
    assert.ok(
      phrases.length >= 20,
      `${genre} keyword list has only ${phrases.length} phrases`
    );
    for (const phrase of phrases) {
      assert.ok(phrase.length > 0, `${genre} contains an empty keyword`);
    }
  }
});

test("each guide has 3000 or more words", () => {
  const strip = (s) =>
    s
      .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
      .replace(/\[[^\]]*\]\([^)]*\)/g, " ")
      .replace(/#{1,6}\s?/g, " ")
      .replace(/\*\*|__/g, " ")
      .replace(/\*|_/g, " ")
      .replace(/`{1,3}/g, " ")
      .replace(/&mdash;/g, " ")
      .replace(/&hellip;/g, " ")
      .replace(/&rsquo;/g, "'")
      .replace(/&ldquo;|&rdquo;/g, '"')
      .replace(/&amp;/g, " ")
      .replace(/&gt;/g, " ")
      .replace(/&lt;/g, " ")
      .replace(/[^\w\s'-]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  for (const guide of [
    "guides/choosing-kdp-keywords.md",
    "guides/kdp-categories-explained.md",
    "guides/using-the-worksheet.md",
  ]) {
    const words = strip(read(guide)).split(/\s+/).filter(Boolean).length;
    assert.ok(words >= 3000, `${guide} has only ${words} words`);
  }
});

test("no stubs, TODOs, or placeholder content anywhere", () => {
  const stubs = /\bTODO\b|\bFIXME\b|\bplaceholder\b|\blorem ipsum\b/gi;
  for (const rel of REQUIRED_FILES) {
    const content = read(rel);
    assert.ok(
      !stubs.test(content),
      `${rel} contains stub or placeholder content`
    );
  }
});

test("worksheet HTML is printable and links to kit files", () => {
  const sheet = read("worksheet/kdp-keyword-worksheet.html");
  assert.ok(/@media\s*print/.test(sheet), "worksheet missing print style");
  assert.ok(sheet.includes("../guides/choosing-kdp-keywords.md"));
  assert.ok(sheet.includes("../guides/kdp-categories-explained.md"));
  assert.ok(sheet.includes("../guides/using-the-worksheet.md"));
  assert.ok(sheet.includes("../keywords/romance.md"));
  assert.ok(sheet.includes("../keywords/mystery.md"));
  assert.ok(sheet.includes("../keywords/nonfiction.md"));
});

test("all local links in markdown files resolve to existing files", () => {
  const linkRe = /\[[^\]]*\]\(([^)]+)\)/g;
  const files = REQUIRED_FILES.filter((f) => f.endsWith(".md"));
  for (const rel of files) {
    const dir = path.dirname(rel);
    const content = read(rel);
    let match;
    while ((match = linkRe.exec(content)) !== null) {
      const target = match[1];
      if (target.startsWith("http://") || target.startsWith("https://")) {
        continue;
      }
      const resolved = path.resolve(ROOT, dir, target);
      assert.ok(
        fs.existsSync(resolved),
        `broken link in ${rel}: ${target}`
      );
    }
  }
});
