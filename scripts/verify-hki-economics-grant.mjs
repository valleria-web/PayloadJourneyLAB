import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createHash } from "node:crypto";

const origin = process.env.PAPERS_VERIFY_URL ?? "http://127.0.0.1:3217";
const canonical = "https://www.payloadjourneylab.com";
const records = JSON.parse(await readFile("docs/dev/evidence/hki-economics-grant/source-integrity.json", "utf8"));
const paths = ["the-human-knowledge-incorporation-society", "the-human-knowledge-incorporation-society-in-practice", "building-the-human-knowledge-incorporation-society", "the-economics-of-human-knowledge-incorporation", "hki/research-grant-proposal", "hki/research-references"].map(s => "/papers/" + s);
const landing = (await (await fetch(origin + "/papers")).text()).replace(/<!--[\s\S]*?-->/g, "");
let previous = -1;
for (const label of ["HKI-001 — The Philosophy", "HKI-002 — The Society", "HKI-003 — The Transition", "HKI-004 — The Economics", "HKI-GRANT-001 — The Experiment", "HKI — Research References &amp; Contemporary Evidence"]) {
  const at = landing.indexOf(label); assert(at > previous, `Collection order: ${label}`); previous = at;
}
assert(landing.includes("Read Research Proposal"));
for (const [i, record] of records.entries()) {
  const source = await readFile(record.file, "utf8");
  // Compare content to the approved snapshot, allowing the requested external-link behavior.
  const approvedContent = source.replaceAll(' target="_blank" rel="noopener noreferrer"', '');
  assert.equal(createHash("sha256").update(approvedContent).digest("hex"), record.after);
  for (const section of approvedContent.matchAll(/<section\b[^>]*id="([^"]+)"[^>]*>[\s\S]*?<\/section>/g)) {
    if (record.sectionHashes[section[1]]) assert.equal(createHash("sha256").update(section[0]).digest("hex"), record.sectionHashes[section[1]], `Approved section: ${section[1]}`);
  }
  const response = await fetch(origin + paths[i]); assert.equal(response.status, 200);
  const html = await response.text();
  const nav = html.match(/<aside[^>]*aria-labelledby="hki-collection-title"[\s\S]*?<\/aside>/)?.[0];
  assert(nav, paths[i]);
  assert(nav.includes('aria-current="page"'));
  for (const target of paths.filter(target => target !== paths[i])) assert(nav.includes(`href="${target}"`), `${paths[i]} -> ${target}`);
  if (i !== 3 && i !== 4) continue;
  assert.equal(record.suppliedFingerprintMatched, true);
  assert.equal(response.headers.get("x-robots-tag"), "noindex, nofollow");
  for (const tag of ['name="version" content="0.1"', 'name="dc.date" content="2026-12-06"', 'name="author-approval-date" content="2026-12-07"', 'name="editorial-status" content="Author Approved"', `rel="canonical" href="${canonical + paths[i]}"`, `property="og:url" content="${canonical + paths[i]}"`]) assert(html.includes(tag), tag);
  assert(!html.includes("Author Review Pending"));
  assert(!html.includes("HKI-005"));
  if (i === 4) {
    for (const value of ["Not Submitted", "€8,250", "10 adults", "12 weeks", "Knowledge Incorporation Mission", "Independent assessment"]) assert(html.includes(value), value);
    assert(!html.includes("Internal research proposal only"));
  }
}
console.log("Economics/grant: six-item order, reciprocal navigation, fingerprints, metadata, source integrity and Not Submitted status passed.");
