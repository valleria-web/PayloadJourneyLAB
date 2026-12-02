import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import vm from "node:vm";
import ts from "typescript";

// Test the actual policy and catalog without adding a TS runtime dependency.
async function loadModule(relativePath) {
  const source = await readFile(new URL(relativePath, import.meta.url), "utf8");
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  });
  const exports = {};
  vm.runInNewContext(outputText, { exports, URL });
  return exports;
}
const { papers } = await loadModule("../content/papers.ts");
const { renderPaper, isIndexablePaper, paperPath } = await loadModule("../lib/paper-publication.ts");

const origin = process.env.PAPERS_VERIFY_URL ?? "http://127.0.0.1:3217";
const canonicalOrigin = "https://www.payloadjourneylab.com";
const sitemap = await (await fetch(`${origin}/sitemap.xml`)).text();
const actualPaperUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)]
  .map(match => match[1]).filter(url => url.startsWith(canonicalOrigin + "/papers/"));
assert.deepEqual(actualPaperUrls.sort(), Array.from(papers.filter(isIndexablePaper), p => canonicalOrigin + paperPath(p)).sort());
const landing = await (await fetch(`${origin}/papers`)).text();
assert.match(landing, /aria-current="page"[^>]*>Papers/);
assert.equal((landing.match(/<h1\b/g) ?? []).length, 1);
const schemaPattern = /<script type="application\/ld\+json">(.*?)<\/script>\n/;
for (const paper of papers) {
  const source = await readFile(new URL(`../${paper.source}`, import.meta.url), "utf8");
  const response = await fetch(origin + paperPath(paper));
  assert.equal(response.status, 200);
  const expected = renderPaper(source, paper, canonicalOrigin);
  assert.equal(response.headers.get("content-type"), expected.headers["Content-Type"]);
  assert.equal(response.headers.get("x-robots-tag"), expected.headers["X-Robots-Tag"]);
  const html = await response.text();
  assert.equal(html, expected.html);
  assert.equal(html.replace(schemaPattern, ""), source, "Complete canonical HTML preserved");
  const schema = JSON.parse(html.match(schemaPattern)[1]);
  assert.equal(schema["@type"], "Article");
  assert.equal(schema.author.name, paper.author.name);
  assert.equal(schema.version, paper.version);
  assert.equal(schema.creativeWorkStatus, `${paper.status} · ${paper.releaseStage}`);
  assert.equal(schema.datePublished, paper.publicationDate);
  assert(landing.includes(`href="${paperPath(paper)}"`));
  if (isIndexablePaper(paper)) {
    assert.equal(schema.url, canonicalOrigin + paperPath(paper));
    assert(!/noindex|nofollow/.test(html));
    assert(html.includes(`property="og:url" content="${schema.url}"`));
    assert(html.includes('name="twitter:card"'));
    assert(html.includes('name="editorial-status" content="Author Approved"'));
  }
}
// Synthetic state fixtures never create public draft routes or document copies.
const paper = papers[0];
const approved = { ...paper, status: "Author Approved", releaseStage: "Release Candidate", bibliographyVerified: true };
const draft = { ...paper, slug: "unapproved-test", status: "Author Review Pending", releaseStage: "Draft", bibliographyVerified: false };
const draftSource = '<!doctype html><html><head><meta name="robots" content="noindex, nofollow"></head><body>Draft</body></html>';
const approvedSource = draftSource.replace('noindex, nofollow', 'index, follow').replace('</head>', `<link rel="canonical" href="${canonicalOrigin + paperPath(approved)}"></head>`);
assert.equal(isIndexablePaper(draft), false);
assert.equal(renderPaper(draftSource, draft, canonicalOrigin).headers["X-Robots-Tag"], "noindex, nofollow");
assert.throws(() => renderPaper(draftSource.replace("noindex, nofollow", "index, follow"), draft, canonicalOrigin), /indexing mismatch/);
for (const blocked of [
  { ...approved, bibliographyVerified: false },
  { ...approved, status: "Author Review Pending" },
  { ...approved, releaseStage: "Draft" },
]) {
  assert.equal(isIndexablePaper(blocked), false);
  assert.equal(renderPaper(draftSource, blocked, canonicalOrigin).headers["X-Robots-Tag"], "noindex, nofollow");
  assert.throws(() => renderPaper(approvedSource, blocked, canonicalOrigin), /indexing mismatch/);
}
assert.equal([approved, draft].filter(isIndexablePaper).length, 1);
assert.throws(() => renderPaper(approvedSource, { ...approved, publicationDate: "2026-12-02" }, canonicalOrigin), /actual publication/);
assert.throws(() => renderPaper(approvedSource, { ...approved, releaseStage: "Published" }, canonicalOrigin), /actual publication date/);
const published = renderPaper(approvedSource, { ...approved, releaseStage: "Published", publicationDate: "2026-12-02" }, canonicalOrigin);
assert.equal(JSON.parse(published.html.match(schemaPattern)[1]).datePublished, "2026-12-02");
assert.equal((await fetch(`${origin}/papers/unknown-paper`)).status, 404);
console.log('Papers: source integrity, approved metadata, sitemap, draft isolation, fail-closed gates, publication dates and 404 checks passed.');
