# STATUS

## What was built

A beginner manual for small offices that want to run AI offline, for privacy and cost. Credited to Asdale Dynamics, LLC, written by founder Dylan Asdale.

Files in this folder:

- `idea.md` — quality-gate idea record (Problem, Who, Today, Alternatives, Why this wins, VERDICT: BUILD)
- `README.md` — project overview with a Usage section containing copy-paste commands
- `LICENSE` — MIT License, copyright line exactly "Copyright (c) 2026 Asdale Dynamics, LLC"
- `package.json` — test script (`npm test` runs `node --test`)
- `docs/` — beginner manual in Markdown:
  - `00-welcome.md`
  - `01-install-models.md`
  - `02-pick-tools.md`
  - `03-set-rules.md`
  - `04-printable-worksheet.md`
- `site/` — same manual as a static HTML site, print-friendly:
  - `index.html`, `welcome.html`, `install-models.html`, `pick-tools.html`, `set-rules.html`, `worksheet.html`, `style.css`
- `test/site.mjs` — 11 offline tests
- `STATUS.md` — this file

## How to run it

Open the static site in any browser:

```bash
open site/index.html        # macOS
xdg-open site/index.html    # Linux
```

Or read the Markdown in `docs/`. Print any page from your browser; navigation is hidden for print so worksheets and checklists lay out cleanly.

Install a local model on one office computer:

```bash
curl -fsSL https://ollama.com/install.sh | sh
ollama serve
ollama run llama3.2
```

Run the offline test suite:

```bash
npm test
```

## Verification results

`npm test` (node --test): 11 tests, 11 pass, 0 fail.

Tests cover: HTML files exist, CSS exists with print styles, docs exist, every page has title/main/h1, all internal links resolve, stylesheet linked, no stubs/TODOs/placeholder content, README has a Usage section with copy-paste commands, README credits Asdale Dynamics, LLC, LICENSE contains the exact copyright line.

## Known gaps

- AI model files are not included; the user downloads one (about 2 GB for Llama 3.2) on first use.
- Open WebUI setup requires Docker, flagged as optional with a note to ask someone comfortable installing software.
- This guide is education only; it is not legal, medical, or compliance advice. Rules should be reviewed by an attorney or compliance officer.
- No build pipeline; the site is static HTML that opens directly in a browser.
