# STATUS

Free KDP Keyword Research Kit &mdash; project status.

## What was built

A free, printable KDP keyword research kit for authors publishing romance,
mystery, and nonfiction on Amazon KDP. Published by Asdale Dynamics, LLC under
the MIT License (Copyright (c) 2026 Asdale Dynamics, LLC).

Files in this folder:

- `idea.md` &mdash; product idea with Problem / Who / Today / Alternatives /
  Why this wins / VERDICT: BUILD
- `LICENSE` &mdash; MIT License, Copyright (c) 2026 Asdale Dynamics, LLC
- `README.md` &mdash; overview, Usage section with copy-paste commands, credit
  to Asdale Dynamics, LLC
- `STATUS.md` &mdash; this file
- `worksheet/kdp-keyword-worksheet.html` &mdash; printable worksheet with seven
  KDP keyword slots, brainstorming areas, category-code fields, and a pre-publish
  checklist; print CSS included
- `keywords/romance.md` &mdash; starter keyword phrases for romance
- `keywords/mystery.md` &mdash; starter keyword phrases for mystery
- `keywords/nonfiction.md` &mdash; starter keyword phrases for nonfiction
- `guides/choosing-kdp-keywords.md` &mdash; free Amazon search-bar keyword
  research method (~3650 words)
- `guides/kdp-categories-explained.md` &mdash; KDP categories and BISAC codes
  explained (~3450 words)
- `guides/using-the-worksheet.md` &mdash; step-by-step worksheet walkthrough
  (~3350 words)
- `test/keyword-lists.test.js` &mdash; automated tests run with `node --test`

## How to run it

1. Open `worksheet/kdp-keyword-worksheet.html` in your browser and print it
   (File &rarr; Print). The page is styled for printing.
2. Fill in your book details using `guides/using-the-worksheet.md`.
3. Research phrases with Amazon's search bar using
   `guides/choosing-kdp-keywords.md`.
4. Copy candidate phrases from `keywords/romance.md`,
   `keywords/mystery.md`, or `keywords/nonfiction.md`, verify each in Amazon's
   search bar, and paste your seven final phrases into KDP separated by commas.
5. Choose categories with `guides/kdp-categories-explained.md`.

Run the automated tests:

```bash
node --test
```

No installation, account, credit card, or API key is required. Everything works
offline.

## Verification results

- `node --test` passes: 9 tests, 0 failures. Tests cover file existence, the
  exact LICENSE copyright line, the README Usage section and copy-paste
  commands, VERDICT: BUILD in idea.md, twenty-plus keyword phrases per genre,
  3000+ words per guide, absence of stubs/TODOs/placeholders, printable
  worksheet markup, and resolution of every local link.
- Word counts (readable text, markdown syntax stripped): choosing-kdp-keywords
  3588, kdp-categories-explained 3176, using-the-worksheet 3083. All above the
  3000-word guide requirement.
- README includes a Usage section with copy-paste commands and credits
  Asdale Dynamics, LLC.
- No secrets, API keys, or personal data in any file.
- No `.github/workflows` files present.

## Known gaps

- Category codes in `guides/kdp-categories-explained.md` are illustrative.
  Amazon changes its category list without notice; verify each code in KDP's
  category picker before publishing.
- The worksheet is HTML designed for browser printing; there is no separate PDF
  file. Print from the browser to PDF or paper.
- Starter keyword lists are starting points, not a guarantee of sales. Always
  verify phrases in Amazon's search bar before publishing.
- This kit is educational only. Not affiliated with or endorsed by Amazon.com,
  Inc.

## Maintenance

Review keywords and categories per book every sixty to ninety days, or whenever
organic sales slow down.

&mdash; Asdale Dynamics, LLC
