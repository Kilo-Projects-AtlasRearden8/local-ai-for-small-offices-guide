# STATUS

## What was built

A beginner manual for small offices that want to run AI entirely offline, for privacy and cost. Install local models, pick tools your team will actually use, and set simple rules &mdash; plus a printable policy worksheet to post by the printer. Written like a friend would explain it: plain English, step by step, never condescending.

Credited to **Asdale Dynamics, LLC** (Indiana, formed October 2026), written by founder Dylan Asdale, a registered nurse turned AI author.

Files in this folder:

- `idea.md` &mdash; quality-gate idea record (Problem, Who, Today, Alternatives, Why this wins, VERDICT: BUILD)
- `README.md` &mdash; project overview with a Usage section containing copy-paste commands; credits Asdale Dynamics, LLC
- `LICENSE` &mdash; MIT License, copyright line exactly "Copyright (c) 2026 Asdale Dynamics, LLC"
- `package.json` &mdash; test script (`npm test` runs `node --test`)
- `docs/` &mdash; beginner manual in Markdown:
  - `00-welcome.md`
  - `01-install-models.md`
  - `02-pick-tools.md`
  - `03-set-rules.md`
  - `04-printable-worksheet.md`
- `site/` &mdash; same manual as a static HTML site, print-friendly:
  - `index.html`, `welcome.html`, `install-models.html`, `pick-tools.html`, `set-rules.html`, `worksheet.html`, `style.css`
- `test/site.mjs` &mdash; offline tests
- `STATUS.md` &mdash; this file

## How to run it

Open the static site in any browser:

```bash
open site/index.html        # macOS
xdg-open site/index.html    # Linux
# or double-click site/index.html
```

Or read the Markdown in `docs/`. Print any page from your browser (Ctrl+P / Cmd+P); the stylesheet hides navigation when printing so worksheets and checklists lay out cleanly on paper.

Install a local model on one office computer:

```bash
curl -fsSL https://ollama.com/install.sh | sh   # Linux
ollama serve
ollama run llama3.2
# Windows/macOS: download the Ollama installer from ollama.com
```

Run the offline test suite:

```bash
npm test
```

## Verification results

`npm test` (node --test): 14 tests, 14 pass, 0 fail.

Tests cover: HTML files exist, CSS exists with print styles, docs exist, every page has title/main/h1, all internal links resolve, stylesheet linked, no stubs/TODOs/placeholder content, README has a Usage section with copy-paste commands, README credits Asdale Dynamics, LLC, all docs credit Asdale Dynamics, LLC, no secrets or API keys in project files, LICENSE contains the exact copyright line exactly once, printable worksheet has checkboxes and fill-in blanks.

## Known gaps

- AI model files are not included; the user downloads one (about 2 GB for Llama 3.2) on first use.
- Open WebUI setup requires Docker, flagged as optional with a note to ask someone comfortable installing software.
- This guide is education only; it is not legal, medical, or compliance advice. Rules should be reviewed by an attorney or compliance officer.
- No build pipeline; the site is static HTML that opens directly in a browser.
