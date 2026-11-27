# Local AI for Small Offices

A beginner manual for small offices that want to run AI entirely offline, for privacy and cost. Install local models, pick tools your team will actually use, and set simple rules &mdash; plus a printable policy worksheet to post by the printer.

Written like a friend would explain it: plain English, step by step, never condescending.

Brought to you by **Asdale Dynamics, LLC** (Indiana, formed October 2026), by founder Dylan Asdale, a registered nurse turned AI author.

## Why this exists

Small offices that handle client or patient data &mdash; dental and medical clinics, law offices, bookkeeping agencies, realty offices &mdash; often avoid AI because they don't want confidential information leaving the building. Or they pay per-seat cloud SaaS that scales with headcount and still sends data to someone else's servers.

This guide is for teams of 5 to 30 people with no IT staff who want AI that runs on a computer in the office, costs nothing per seat, and keeps working if the internet goes down.

## What is inside

- `docs/` &mdash; the beginner manual in Markdown:
  - `00-welcome.md` &mdash; why local AI, who this is for, how to use this guide
  - `01-install-models.md` &mdash; installing and running a local model (Ollama)
  - `02-pick-tools.md` &mdash; choosing a chat interface your team will actually use
  - `03-set-rules.md` &mdash; privacy and acceptable-use rules
  - `04-printable-worksheet.md` &mdash; printable policy worksheet
- `site/` &mdash; the same manual as a static HTML site, ready to open in any browser or print:
  - `index.html` &mdash; home
  - `welcome.html`, `install-models.html`, `pick-tools.html`, `set-rules.html`, `worksheet.html`
  - `style.css` &mdash; print-friendly stylesheet (navigation hides on print)
- `test/` &mdash; offline tests that verify the site builds and links resolve (`npm test`)
- `LICENSE` &mdash; MIT License
- `STATUS.md` &mdash; what was built, how to run it, verification results, known gaps

## Usage

Read the manual in order, or open the static site in your browser:

```bash
# Open the static site home page (macOS)
open site/index.html

# Open the static site home page (Linux)
xdg-open site/index.html

# Or just double-click site/index.html in your file explorer
```

Print any page from your browser (Ctrl+P / Cmd+P). The stylesheet hides navigation when you print, so worksheets and checklists lay out cleanly on paper.

Install a local model on one office computer:

```bash
# Linux
curl -fsSL https://ollama.com/install.sh | sh
ollama serve
ollama run llama3.2

# Windows or macOS: download the installer from ollama.com and run it
```

Run the offline test suite:

```bash
npm test
```

## Who this is for

Dental and medical clinics, law offices, bookkeeping agencies, realty offices, and other small teams of 5 to 30 people who handle client or patient records, are price-sensitive, and have no IT staff.

## Style

Clear, warm, polished, tested, local-first. No secrets, API keys, or personal data in any file.

## Credit

Written by Dylan Asdale, founder of Asdale Dynamics, LLC (Indiana, formed October 2026).
Credit: Asdale Dynamics, LLC.
Copyright (c) 2026 Asdale Dynamics, LLC.

## License

MIT License. Copyright (c) 2026 Asdale Dynamics, LLC.
