import assert from "node:assert/strict";
import { test } from "node:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = join(process.cwd());
const SITE = join(ROOT, "site");
const DOCS = join(ROOT, "docs");

function read(rel) {
  return readFileSync(join(ROOT, rel), "utf8");
}

const EXPECTED_HTML = [
  "index.html",
  "welcome.html",
  "install-models.html",
  "pick-tools.html",
  "set-rules.html",
  "worksheet.html",
];

const EXPECTED_DOCS = [
  "00-welcome.md",
  "01-install-models.md",
  "02-pick-tools.md",
  "03-set-rules.md",
  "04-printable-worksheet.md",
];

const STUB = /TODO|FIXME|STUB|XXX|TBD|Lorem ipsum/gim;

test("site HTML files exist", () => {
  for (const file of EXPECTED_HTML) {
    assert.ok(readFileSync(join(SITE, file), "utf8").length > 0, file);
  }
});

test("site CSS exists", () => {
  const css = readFileSync(join(SITE, "style.css"), "utf8");
  assert.ok(css.includes("@media print"), "print stylesheet present");
});

test("docs markdown files exist", () => {
  for (const file of EXPECTED_DOCS) {
    assert.ok(readFileSync(join(DOCS, file), "utf8").length > 0, file);
  }
});

test("each HTML page parses and has a title", () => {
  for (const file of EXPECTED_HTML) {
    const html = readFileSync(join(SITE, file), "utf8");
    assert.ok(/<title[\s\S]*?>[\s\S]*?<\/title>/.test(html), `${file} has <title>`);
    assert.ok(/<main[\s\S]*?>/.test(html), `${file} has <main>`);
    assert.ok(/<h1[\s\S]*?>/.test(html), `${file} has <h1>`);
  }
});

test("all internal links resolve to existing files", () => {
  const linkRe = /<a\s+[^>]*href=["']([^"']+)["']/gi;
  for (const file of EXPECTED_HTML) {
    const html = readFileSync(join(SITE, file), "utf8");
    let match;
    while ((match = linkRe.exec(html)) !== null) {
      const href = match[1];
      if (href.startsWith("http") || href.startsWith("#") || href.startsWith("mailto:")) continue;
      const target = join(join(SITE, file), "..", href);
      assert.ok(readFileSync(target, "utf8").length >= 0, `${file}: broken link ${href}`);
    }
  }
});

test("site pages link to the shared stylesheet", () => {
  for (const file of EXPECTED_HTML) {
    const html = readFileSync(join(SITE, file), "utf8");
    assert.ok(html.includes('href="style.css"'), `${file} links style.css`);
  }
});

test("no stubs, TODOs, or placeholder content in docs", () => {
  for (const file of EXPECTED_DOCS) {
    const content = readFileSync(join(DOCS, file), "utf8");
    assert.ok(!STUB.test(content), `${file} contains placeholder content`);
  }
});

test("no stubs, TODOs, or placeholder content in site", () => {
  for (const file of EXPECTED_HTML.concat(["style.css"])) {
    const content = readFileSync(join(SITE, file), "utf8");
    assert.ok(!STUB.test(content), `${file} contains placeholder content`);
  }
});

test("README has a Usage section with copy-paste commands", () => {
  const readme = read("README.md");
  assert.ok(/^## Usage/m.test(readme), "README has ## Usage section");
  assert.ok(readme.includes("```"), "README contains code blocks");
  assert.ok(readme.includes("ollama run llama3.2"), "README includes copy-paste command");
});

test("README credits Asdale Dynamics, LLC", () => {
  const readme = read("README.md");
  assert.ok(readme.includes("Asdale Dynamics, LLC"), "README credits Asdale Dynamics, LLC");
});

test("all docs credit Asdale Dynamics, LLC", () => {
  for (const file of EXPECTED_DOCS) {
    const content = readFileSync(join(DOCS, file), "utf8");
    assert.ok(content.includes("Asdale Dynamics, LLC"), `${file} credits Asdale Dynamics, LLC`);
    assert.ok(content.includes("Copyright (c) 2026 Asdale Dynamics, LLC"), `${file} has copyright line`);
  }
});

test("no secrets or API keys in any project file", () => {
  const secret = /sk-|api[_-]?key|password|token/gim;
  const siteFiles = EXPECTED_HTML.concat(["style.css"]).map((f) => join(SITE, f));
  const otherFiles = EXPECTED_DOCS.map((f) => join(DOCS, f)).concat([
    join(ROOT, "LICENSE"),
    join(ROOT, "idea.md"),
    join(ROOT, "STATUS.md"),
  ]);
  const files = siteFiles.concat(otherFiles);
  for (const file of files) {
    const content = readFileSync(file, "utf8");
    assert.ok(!secret.test(content), `${file} contains a possible secret`);
  }
});

test("LICENSE has the exact copyright line exactly once", () => {
  const license = read("LICENSE");
  const line = "Copyright (c) 2026 Asdale Dynamics, LLC";
  let count = 0;
  let idx = license.indexOf(line);
  while (idx !== -1) {
    count += 1;
    idx = license.indexOf(line, idx + 1);
  }
  assert.equal(count, 1, `LICENSE should contain the exact copyright line once, found ${count}`);
});

test("printable worksheet has fill-in blanks and checkboxes", () => {
  const ws = readFileSync(join(DOCS, "04-printable-worksheet.md"), "utf8");
  assert.ok(ws.includes("[ ] Agreed"), "worksheet has checkboxes");
  assert.ok(ws.includes("__________"), "worksheet has fill-in blanks");
});
