import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import vm from "node:vm";
import ts from "typescript";

async function loadModule(relativePath) {
  const source = await readFile(new URL(relativePath, import.meta.url), "utf8");
  const { outputText } = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } });
  const exports = {};
  vm.runInNewContext(outputText, { exports, URL });
  return exports;
}
const { hkiEvidence } = await loadModule("../content/hki-evidence.ts");
const { papers } = await loadModule("../content/papers.ts");
const { renderPaper, paperPath, isIndexablePaper } = await loadModule("../lib/paper-publication.ts");
const origin = process.env.PAPERS_VERIFY_URL ?? "http://127.0.0.1:3217";
const canonical = "https://www.payloadjourneylab.com";
assert(!papers.some(paper => paper.id === hkiEvidence.id), "Evidence remains separate from the authored papers and grant");
assert.equal(isIndexablePaper(hkiEvidence), false);
const source = await readFile(new URL(`../${hkiEvidence.source}`, import.meta.url), "utf8");
const response = await fetch(origin + paperPath(hkiEvidence));
assert.equal(response.status, 200);
assert.equal(response.headers.get("x-robots-tag"), "noindex, nofollow");
const html = await response.text();
assert.equal(html, renderPaper(source, hkiEvidence, canonical).html);
const schema = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1]);
assert.equal(schema.author["@type"], "Organization");
assert.equal(schema.datePublished, undefined);
assert.equal(schema.creativeWorkStatus, "Author Review Pending · Draft");
const sitemap = await (await fetch(origin + "/sitemap.xml")).text();
assert(!sitemap.includes(paperPath(hkiEvidence)), "Unapproved index must remain outside sitemap");
const access = JSON.parse(await readFile(new URL("../docs/dev/evidence/hki-research/source-access.json", import.meta.url), "utf8"));
assert.equal(access.length, 11);
for (const record of access) {
  assert(source.includes(`id="${record.id}"`), `Missing reference ${record.id}`);
  assert.equal(record.accessDate, "2026-12-06");
  assert.equal(new URL(record.url).protocol, "https:");
}
assert(source.includes("Original indisponível nesta consulta"));
assert(source.includes("846.840.960"));
assert(source.includes("Amazon Notes"));
assert(source.includes("discricionariamente"));
assert(source.includes("REF-CRIT-002"), "Do not omit the follow-up to the critical study");
const all = new Map([[paperPath(hkiEvidence), html]]);
for (const paper of papers) {
  const page = await (await fetch(origin + paperPath(paper))).text();
  all.set(paperPath(paper), page);
  if (["HKI-001", "HKI-002", "HKI-003"].includes(paper.id)) {
    assert(page.includes('id="contemporary-evidence"'));
    assert(page.includes("A aprovação anterior não se estende automaticamente a este complemento."));
  }
  assert(page.includes(`href="${paperPath(hkiEvidence)}"`));
}
// Every new contextual citation and reciprocal link resolves to a real local anchor.
for (const [pathname, page] of all) {
  const ids = [...page.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
  assert.equal(ids.length, new Set(ids).size, `Duplicate IDs on ${pathname}`);
  for (const match of page.matchAll(/href="([^"]+)"/g)) {
    const url = new URL(match[1].replaceAll("&amp;", "&"), canonical + pathname);
    if (url.origin !== canonical || !all.has(url.pathname)) continue;
    if (url.hash) assert(all.get(url.pathname).includes(`id="${decodeURIComponent(url.hash.slice(1))}"`), `Broken fragment ${url.href}`);
  }
}
// Current approved navigation integration supersedes the earlier snapshot, retained as history.
const evidence = JSON.parse(await readFile(new URL("../docs/dev/evidence/hki-economics-grant/source-integrity.json", import.meta.url), "utf8"));
for (const record of evidence) {
  const body = await readFile(new URL(`../${record.file}`, import.meta.url), "utf8");
  // Link-opening attributes do not alter the approved documentary content.
  const approvedContent = body.replaceAll(' target="_blank" rel="noopener noreferrer"', '');
  assert.equal(createHash("sha256").update(approvedContent).digest("hex"), record.after, "Source changed after integrity verification");
}
assert((await (await fetch(origin + "/papers")).text()).includes(paperPath(hkiEvidence)));
console.log("HKI evidence: source integrity, reference IDs, contextual fragments, review status, schema and indexing isolation passed.");
