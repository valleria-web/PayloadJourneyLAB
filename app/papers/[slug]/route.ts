import { readFile } from "node:fs/promises";
import path from "node:path";
import { papers } from "@/content/papers";
import { siteConfig } from "@/config/site";
import { renderPaper } from "@/lib/paper-publication";

// Render the trusted repository document at build time, preserving its full HTML.
// No public copy or client-side fetch can drift from the canonical source.
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  // Nested documentary routes use the same renderer through their explicit route.
  return papers.filter(({ slug }) => !slug.includes("/")).map(({ slug }) => ({ slug }));
}

export async function GET(_request: Request, { params }: { params: { slug: string } }) {
  const paper = papers.find(entry => entry.slug === params.slug);
  if (!paper) return new Response("Not found", { status: 404 });
  const source = await readFile(path.join(process.cwd(), paper.source), "utf8");
  const { html, headers } = renderPaper(source, paper, siteConfig.origin, papers);
  return new Response(html, { headers });
}
