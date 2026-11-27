# Local AI for Small Offices

A beginner manual for small offices that want to run AI offline, for privacy and cost. Install local models, pick tools, and set rules &mdash; plus a printable policy worksheet. Written like a friend would explain it: plain English, step by step, never condescending.

Brought to you by **Asdale Dynamics, LLC** (Indiana, formed October 2026), by founder Dylan Asdale, a registered nurse turned AI author.

## What is inside

- `docs/` &mdash; the beginner manual in Markdown:
  - `00-welcome.md` &mdash; why local AI, who this is for
  - `01-install-models.md` &mdash; installing and running a local model
  - `02-pick-tools.md` &mdash; choosing an interface for your team
  - `03-set-rules.md` &mdash; privacy and acceptable-use rules
  - `04-printable-worksheet.md` &mdash; printable policy worksheet
- `site/` &mdash; the same manual as a static HTML site, ready to open in any browser or print:
  - `index.html` &mdash; home
  - `welcome.html`, `install-models.html`, `pick-tools.html`, `set-rules.html`, `worksheet.html`
  - `style.css` &mdash; print-friendly stylesheet
- `test/` &mdash; offline tests that verify the site builds and links resolve

## Usage

Read the manual in order, or open the static site in your browser:

```bash
# Open the static site home page
open site/index.html
# or on Linux:
xdg-open site/index.html
# or on macOS:
open site/index.html
```

Install a local model on one office computer (Ollama on Linux):

```bash
curl -fsSL https://ollama.com/install.sh | sh
ollama serve
ollama run llama3.2
```

Print any page from your browser (Ctrl+P / Cmd+P). The stylesheet strips navigation for print so worksheets and checklists lay out cleanly on paper.

Run the offline test suite:

```bash
npm test
```

## Who this is for

Dental and medical clinics, law offices, bookkeeping agencies, realty offices, and other small teams of 5 to 30 people who handle client or patient records, are price-sensitive, and have no IT staff.

## Style

Clear, warm, polished, tested, local-first. No secrets, API keys, or personal data in any file.

## Credit

Written by Dylan Asdale, founder of Asdale Dynamics, LLC.
Copyright (c) 2026 Asdale Dynamics, LLC.

## License

MIT License. Copyright (c) 2026 Asdale Dynamics, LLC.
