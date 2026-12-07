export type Paper = {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  type: string;
  initiative: string;
  foundationDate: string;
  version: string;
  language: string;
  languageCode: string;
  author: { name: string; idPath: string; type?: "Person" | "Organization" };
  status: "Author Review Pending" | "Author Approved";
  bibliographyVerified: boolean;
  releaseStage: "Draft" | "Release Candidate" | "Published";
  publicationDate?: string;
  source: string;
  authorApprovalDate?: string;
  submissionStatus?: "Not Submitted";
  ctaLabel?: string;
  catalogCategory?: string;
  series?: { id: string; name: string; position: number };
  conceptualRole?: string;
  guidingQuestion?: string;
  scopeNote?: string;
  relatedDocuments?: readonly { id: string; relationship: "foundation" | "continuation" }[];
};

export function groupPapers(catalog: readonly Paper[]) {
  const groups = new Map<string, { id: string; title: string; papers: Paper[] }>();
  for (const paper of catalog) {
    const id = paper.series?.id ?? "independent";
    const group = groups.get(id) ?? { id, title: paper.series?.name ?? "Independent research", papers: [] };
    group.papers.push(paper);
    groups.set(id, group);
  }
  for (const group of groups.values()) {
    group.papers.sort((a, b) => (a.series?.position ?? 0) - (b.series?.position ?? 0));
  }
  return [...groups.values()];
}

export function isIndexablePaper(paper: Paper) {
  return paper.status === "Author Approved" && paper.bibliographyVerified &&
    (paper.releaseStage === "Release Candidate" || paper.releaseStage === "Published");
}

export function paperPath(paper: Paper) {
  return `/papers/${paper.slug}`;
}

export function renderPaper(source: string, paper: Paper, origin: string, catalog: readonly Paper[] = []) {
  const indexable = isIndexablePaper(paper);
  const robots = indexable ? "index, follow" : "noindex, nofollow";
  const canonical = new URL(paperPath(paper), origin).href;
  // Fail closed on catalog/source disagreement instead of releasing an accidental draft.
  if (!source.includes(`<meta name="robots" content="${robots}">`)) {
    throw new Error(`Publication indexing mismatch: ${paper.id}`);
  }
  if (!source.includes("</head>")) throw new Error("Missing document head");
  if (indexable && !source.includes(`<link rel="canonical" href="${canonical}">`)) {
    throw new Error("Approved paper requires its canonical URL");
  }
  if (paper.publicationDate && paper.releaseStage !== "Published") {
    throw new Error("Publication date requires actual publication");
  }
  if (paper.releaseStage === "Published" && !paper.publicationDate) {
    throw new Error("Published paper requires its actual publication date");
  }
  const relations = (paper.relatedDocuments ?? []).flatMap(relation => {
    const target = catalog.find(entry => entry.id === relation.id);
    if (!target) throw new Error(`Unknown related document: ${relation.id}`);
    // Do not announce a future draft as an approved research continuation.
    return isIndexablePaper(target) ? [{ relation: relation.relationship, target: {
      "@type": "Article", "@id": `${new URL(paperPath(target), origin).href}#article`,
      url: new URL(paperPath(target), origin).href, identifier: target.id, headline: target.title,
    } }] : [];
  });
  const foundations = relations.filter(entry => entry.relation === "foundation").map(entry => entry.target);
  const continuations = relations.filter(entry => entry.relation === "continuation").map(entry => entry.target);
  const data = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: paper.title,
    identifier: paper.id,
    genre: paper.type,
    inLanguage: paper.languageCode,
    version: paper.version,
    creativeWorkStatus: `${paper.status} · ${paper.releaseStage}${paper.submissionStatus ? ` · ${paper.submissionStatus}` : ""}`,
    description: paper.subtitle,
    author: { "@type": paper.author.type ?? "Person", "@id": new URL(paper.author.idPath, origin).href, name: paper.author.name },
    ...(paper.series ? {
      isPartOf: { "@type": "CreativeWorkSeries", "@id": new URL(`/papers#${paper.series.id}`, origin).href, name: paper.series.name },
      position: paper.series.position,
    } : {}),
    ...(foundations.length ? { citation: foundations } : {}),
    ...(continuations.length ? { mentions: continuations } : {}),
    ...(indexable ? { url: canonical, "@id": `${canonical}#article` } : {}),
    ...(paper.releaseStage === "Published" ? { datePublished: paper.publicationDate } : {}),
  };
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return {
    html: source.replace("</head>", `<script type="application/ld+json">${json}</script>\n</head>`),
    headers: { "Content-Type": "text/html; charset=utf-8", "X-Robots-Tag": robots },
  };
}
