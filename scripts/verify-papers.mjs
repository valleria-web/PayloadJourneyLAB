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
const { renderPaper, isIndexablePaper, paperPath, groupPapers } = await loadModule("../lib/paper-publication.ts");
assert(papers.some(paper => paper.id === "HKI-003" && paper.version === "0.2" && paper.authorApprovalDate === "2026-12-06"));
assert.equal(new Set(papers.map(paper => paper.id)).size, papers.length);
assert.equal(new Set(papers.map(paper => paper.slug)).size, papers.length);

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
  const expected = renderPaper(source, paper, canonicalOrigin, papers);
  assert.equal(response.headers.get("content-type"), expected.headers["Content-Type"]);
  assert.equal(response.headers.get("x-robots-tag"), expected.headers["X-Robots-Tag"]);
  const html = await response.text();
  assert.equal(html, expected.html);
  assert.equal(html.replace(schemaPattern, ""), source, "Complete canonical HTML preserved");
  const schema = JSON.parse(html.match(schemaPattern)[1]);
  assert.equal(schema["@type"], "Article");
  assert.equal(schema.author.name, paper.author.name);
  assert.equal(schema.version, paper.version);
  assert.equal(schema.creativeWorkStatus, `${paper.status} · ${paper.releaseStage}${paper.submissionStatus ? ` · ${paper.submissionStatus}` : ""}`);
  assert.equal(schema.datePublished, paper.publicationDate);
  assert(source.includes(`name="dc.identifier" content="${paper.id}"`));
  assert(source.includes(`name="dc.date" content="${paper.foundationDate}"`));
  assert(source.includes(`name="author" content="${paper.author.name}"`));
  assert(source.includes(`name="version" content="${paper.version}"`));
  assert(source.includes(`>${paper.title}</h1>`));
  assert(source.includes(`<html lang="${paper.languageCode}"`));
  if (paper.conceptualRole) assert(source.includes(`name="conceptual-role" content="${paper.conceptualRole}"`));
  assert(landing.includes(`href="${paperPath(paper)}"`));
  if (paper.series) {
    assert.equal(schema.isPartOf["@type"], "CreativeWorkSeries");
    assert.equal(schema.isPartOf["@id"], `${canonicalOrigin}/papers#${paper.series.id}`);
    assert.equal(schema.position, paper.series.position);
    assert(source.includes(`name="series-position" content="${String(paper.series.position).padStart(2, "0")}"`));
    assert(landing.includes(`id="${paper.series.id}"`));
  }
  for (const relation of paper.relatedDocuments ?? []) {
    const target = papers.find(entry => entry.id === relation.id);
    assert(target, `Missing related document: ${relation.id}`);
    assert(source.includes(`href="${paperPath(target)}"`), "Canonical source must contain direct navigation");
    assert(target.relatedDocuments.some(entry => entry.id === paper.id), "Relationship must be bidirectional");
    const property = relation.relationship === "foundation" ? "citation" : "mentions";
    assert.equal((schema[property] ?? []).some(entry => entry["@id"] === canonicalOrigin + paperPath(target) + "#article"), isIndexablePaper(target));
    assert.equal((await fetch(origin + paperPath(target))).status, 200);
  }
  if (paper.id === "HKI-002") {
    assert(source.includes('name="author-approval-date" content="2026-12-03"'));
    assert(source.includes('name="parent-document" content="HKI-001"'));
    assert(!source.includes('Revisão autoral pendente'));
  }
  if (paper.id === "HKI-003") {
    assert(source.includes('Knowledge Incorporation Semester — KIS'));
    assert(source.includes('name="dcterms.modified" content="2026-12-03"'));
    assert(source.includes('0.2 · 03.12.2026'));
    assert(source.includes('name="author-approval-date" content="2026-12-06"'));
    assert(!source.includes('Human Knowledge Integration'));
    assert(!source.includes('Revised Conceptual Draft / Author Review Pending'));
  }
  if (isIndexablePaper(paper)) {
    assert.equal(schema.url, canonicalOrigin + paperPath(paper));
    assert(!/noindex|nofollow/.test(html));
    assert(html.includes(`property="og:url" content="${schema.url}"`));
    assert(html.includes('name="twitter:card"'));
    assert(html.includes('name="editorial-status" content="Author Approved"'));
  }
}
// Synthetic state fixtures never create public draft routes or document copies.
const paper = { ...papers[0], relatedDocuments: [] };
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
// Approval is per document, never inherited from the series or parent.
for (const held of papers) {
  const mixed = papers.map(entry => entry.id === held.id ? { ...entry, bibliographyVerified: false } : entry);
  assert.equal(mixed.filter(isIndexablePaper).length, papers.filter(isIndexablePaper).length - Number(isIndexablePaper(held)));
  assert(!mixed.filter(isIndexablePaper).some(entry => entry.id === held.id));
}
const unrelated = { ...paper, id: "independent-test", series: undefined };
const groups = groupPapers([...papers].reverse().concat(unrelated));
assert.equal(groups.length, 2);
assert.equal(groups[0].papers[0].id, "HKI-001");
assert.equal(groups[0].papers[1].id, "HKI-002");
assert.equal(groups[0].papers[2].id, "HKI-003");
assert.equal(groups[1].papers[0].id, unrelated.id);
const landingText = landing.replace(/<!--[\s\S]*?-->/g, "");
const philosophyPosition = landingText.indexOf('HKI-001 — The Philosophy');
const societyPosition = landingText.indexOf('HKI-002 — The Society');
assert(philosophyPosition >= 0 && societyPosition > philosophyPosition, "Conceptual sequence must be visible in order");
assert(landingText.indexOf('HKI-003 — The Transition') > societyPosition);
const hiddenTargetCatalog = papers.map(entry => entry.id === "HKI-002" ? { ...entry, bibliographyVerified: false } : entry);
const hkiOneSource = await readFile(new URL(`../${papers[0].source}`, import.meta.url), "utf8");
const hiddenRelation = renderPaper(hkiOneSource, papers[0], canonicalOrigin, hiddenTargetCatalog);
assert.deepEqual(JSON.parse(hiddenRelation.html.match(schemaPattern)[1]).mentions.map(entry => entry.identifier), ['HKI-003']);
assert.throws(() => renderPaper(hkiOneSource, { ...papers[0], relatedDocuments: [{ id: "missing-document", relationship: "continuation" }] }, canonicalOrigin, papers), /Unknown related document/);
assert.throws(() => renderPaper(approvedSource, { ...approved, publicationDate: "2026-12-02" }, canonicalOrigin), /actual publication/);
assert.throws(() => renderPaper(approvedSource, { ...approved, releaseStage: "Published" }, canonicalOrigin), /actual publication date/);
const published = renderPaper(approvedSource, { ...approved, releaseStage: "Published", publicationDate: "2026-12-02" }, canonicalOrigin);
assert.equal(JSON.parse(published.html.match(schemaPattern)[1]).datePublished, "2026-12-02");
assert.equal((await fetch(`${origin}/papers/unknown-paper`)).status, 404);
console.log('Papers: source integrity, approved metadata, sitemap, draft isolation, fail-closed gates, publication dates and 404 checks passed.');
