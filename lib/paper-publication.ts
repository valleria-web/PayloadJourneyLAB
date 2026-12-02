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
  author: { name: string; idPath: string };
  status: "Author Review Pending" | "Author Approved";
  bibliographyVerified: boolean;
  releaseStage: "Draft" | "Release Candidate" | "Published";
  publicationDate?: string;
  source: string;
};

export function isIndexablePaper(paper: Paper) {
  return paper.status === "Author Approved" && paper.bibliographyVerified &&
    (paper.releaseStage === "Release Candidate" || paper.releaseStage === "Published");
}

export function paperPath(paper: Paper) {
  return `/papers/${paper.slug}`;
}

export function renderPaper(source: string, paper: Paper, origin: string) {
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
  const data = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: paper.title,
    identifier: paper.id,
    genre: paper.type,
    inLanguage: paper.languageCode,
    version: paper.version,
    creativeWorkStatus: `${paper.status} · ${paper.releaseStage}`,
    description: paper.subtitle,
    author: { "@type": "Person", "@id": new URL(paper.author.idPath, origin).href, name: paper.author.name },
    ...(indexable ? { url: canonical, "@id": `${canonical}#article` } : {}),
    ...(paper.releaseStage === "Published" ? { datePublished: paper.publicationDate } : {}),
  };
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return {
    html: source.replace("</head>", `<script type="application/ld+json">${json}</script>\n</head>`),
    headers: { "Content-Type": "text/html; charset=utf-8", "X-Robots-Tag": robots },
  };
}
