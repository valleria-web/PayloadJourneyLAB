import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageContinuation } from "@/components/pages/PageContinuation";
import { routeContinuations } from "@/content/site";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/seo/JsonLd";
import { papers } from "@/content/papers";
import { thematicRoutes } from "@/content/routes";
import { createPageMetadata } from "@/lib/metadata";
import { getThematicPageStructuredData } from "@/lib/structured-data";

const route = thematicRoutes.papers;
export const metadata = createPageMetadata(route);

export default function PapersPage() {
  return <>
    <JsonLd data={getThematicPageStructuredData(route.path, route.title, route.description)} />
    <SiteHeader currentPath={route.path} />
    <main id="papers">
      <Section aria-labelledby="papers-title">
        <p className="text-sm font-semibold text-accent">{route.eyebrow}</p>
        <h1 id="papers-title" className="mt-4 text-4xl font-bold text-ink sm:text-5xl">{route.title}</h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-graphite">{route.description}</p>
        <div className="mt-10 grid gap-6">
          {papers.map(paper => <article key={paper.id} lang="en" className="rounded-foundation-card border border-line bg-white p-6 sm:p-10">
            <p className="text-sm font-semibold text-accent">{paper.id} · {paper.type}</p>
            <h2 className="mt-4 max-w-3xl text-3xl font-semibold tracking-tight text-ink sm:text-4xl">{paper.title}</h2>
            <p className="mt-4 text-lg text-graphite">{paper.subtitle}</p>
            <p className="mt-6 inline-block rounded-full bg-blush px-4 py-2 text-sm font-medium text-ink">{paper.status} · {paper.releaseStage}</p>
            <dl className="mt-6 grid gap-5 text-sm sm:grid-cols-2 lg:grid-cols-4">
              <div><dt className="text-graphite">Initiative</dt><dd className="mt-1 font-medium">{paper.initiative}</dd></div>
              <div><dt className="text-graphite">Foundation date</dt><dd className="mt-1 font-medium"><time dateTime={paper.foundationDate}>December 2, 2026</time></dd></div>
              <div><dt className="text-graphite">Version</dt><dd className="mt-1 font-medium">{paper.version}</dd></div>
              <div><dt className="text-graphite">Language</dt><dd className="mt-1 font-medium">{paper.language}</dd></div>
            </dl>
            <p className="mt-6 max-w-2xl text-sm text-graphite">This foundational essay proposes questions for investigation; it does not report validated experimental results or imply peer review.</p>
            <div className="mt-6"><Button href={`/papers/${paper.slug}`} variant="secondary">Read Paper<span className="sr-only">: {paper.title}</span></Button></div>
          </article>)}
        </div>
      </Section>
      <PageContinuation title="Continue explorando o LAB" items={[...routeContinuations["/papers"]]} />
    </main>
    <SiteFooter />
  </>;
}
