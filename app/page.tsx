import { getBlogPosts } from "app/blog/utils";
import { articles } from "./articles/articles";
import { projects } from "./projects/projects";
import { caseStudyHrefs } from "./projects/case-studies";
import { getSiteCounts } from "./lib/counts";
import { profile } from "./lib/profile";
import { toStroke } from "./lib/status";
import { ContactCommand } from "./components/ContactCommand";
import { GlyphTwin, type Track } from "./components/GlyphTwin";
import { Ventures } from "./components/Ventures";
import { renderScene, TWIN, TWIN_SMALL } from "./lib/glyph";
import { StatusTable, type StatusRow } from "./components/StatusTable";
import { GitHubFeed } from "./components/GitHubFeed";
import { getGitHubSnapshot } from "./lib/github";

const newestFirst = (a: string, b: string) => b.localeCompare(a);

export default async function Page() {
  const github = await getGitHubSnapshot();
  const counts = getSiteCounts();
  const studies = caseStudyHrefs();
  const systemHref = (name: string) => studies.get(name) ?? "/projects";
  const posts = [...getBlogPosts()].sort((a, b) => newestFirst(a.metadata.publishedAt, b.metadata.publishedAt));
  const papers = [...articles].sort((a, b) => newestFirst(a.publishedAt, b.publishedAt));

  const tracks: Track[] = [
    { id: "systems", label: "systems", href: "/projects", count: counts.systems },
    { id: "papers", label: "papers", href: "/articles", count: counts.papers },
    { id: "writing", label: "writing", href: "/blog", count: counts.writing },
    { id: "compendium", label: "compendium", href: "/compendium", count: counts.compendium },
  ];

  // Undated systems cannot be placed in time, so only dated ones compete for the table.
  const recent: StatusRow[] = [
    ...posts.map((p): StatusRow => ({ name: p.metadata.title, href: `/blog/${p.slug}`, kind: "post", status: "live", updated: p.metadata.publishedAt })),
    ...papers.map((a): StatusRow => ({ name: a.title, href: `/articles/${a.slug}`, kind: "paper", status: toStroke(a.status), updated: a.publishedAt })),
    ...projects
      .filter((p) => p.startDate)
      .map((p): StatusRow => ({ name: p.name, href: systemHref(p.name), kind: "system", status: toStroke(p.status), updated: p.startDate! })),
  ]
    .map((row) => ({ ...row, updated: row.updated.slice(0, 10) }))
    .sort((a, b) => newestFirst(a.updated, b.updated))
    .slice(0, 8);

  const featured = papers.find((a) => a.doi && a.status === "preprint");

  return (
    <div className="space-y-24">
      <section className="grid items-center gap-12 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:gap-10">
        <div>
          <h1 className="text-[clamp(1.9rem,3.5vw,3rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-[var(--text)]">
            {profile.headline.split(/(?<=\.) /).map((line) => (
              <span key={line} className="block whitespace-nowrap">{line}</span>
            ))}
          </h1>
          <p className="mt-6 max-w-[40ch] text-lg leading-snug text-[var(--dim)]">{profile.intro}</p>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
            <ContactCommand variant="hero" />
            <a
              href="/about"
              className="-my-2 inline-block py-2 font-mono text-sm text-[var(--dim)] transition-colors duration-150 hover:text-[var(--text)]"
            >
              <span aria-hidden="true">$ </span>cd /about
            </a>
            <a
              href="/now"
              className="-my-2 inline-block py-2 font-mono text-sm text-[var(--dim)] transition-colors duration-150 hover:text-[var(--text)]"
            >
              <span aria-hidden="true">$ </span>cd /now
            </a>
          </div>
        </div>
        <div className="min-w-0">
          <GlyphTwin
            tracks={tracks}
            posts={posts.map((p) => ({ title: p.metadata.title, href: `/blog/${p.slug}` }))}
            initial={{ wide: renderScene({ ...TWIN, marks: posts.length }), small: renderScene({ ...TWIN, ...TWIN_SMALL, marks: posts.length }) }}
          />
        </div>
      </section>

      <section aria-labelledby="ventures">
        <h2 id="ventures" className="mb-4 cmd">
          <span aria-hidden="true">$ </span>get ventures
        </h2>
        <Ventures />
      </section>

      <section aria-labelledby="recent-work">
        <h2 id="recent-work" className="mb-4 cmd">
          <span aria-hidden="true">$ </span>get work --sort-by=updated
        </h2>
        <StatusTable rows={recent} />
      </section>

      {github && github.activity.length > 0 && (
        <section aria-labelledby="live-activity">
          <h2 id="live-activity" className="mb-4 cmd">
            <span aria-hidden="true">$ </span>watch github --live
          </h2>
          <GitHubFeed snapshot={github} limit={6} />
        </section>
      )}

      {featured && (
        <section aria-labelledby="featured-paper" className="grid gap-4 border-y border-[var(--line)] py-8 md:grid-cols-12 md:gap-8">
          <h2 id="featured-paper" className="cmd md:col-span-4">
            <span aria-hidden="true">$ </span>describe paper/latest
          </h2>
          <div className="md:col-span-8">
            <a
              href={`/articles/${featured.slug}`}
              className="text-xl font-semibold leading-snug tracking-[-0.015em] text-balance text-[var(--text)] decoration-[var(--lit)] decoration-1 underline-offset-4 hover:underline sm:text-2xl"
            >
              {featured.title}
            </a>
            <p className="mt-3 line-clamp-3 max-w-[68ch] text-[var(--dim)]">{featured.abstract}</p>
            <p className="mt-4 flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-[var(--dim)]">
              <span>{featured.status}</span>
              <span className="tabular-nums">{featured.publishedAt}</span>
              <a
                href={`https://doi.org/${featured.doi}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--text)] decoration-1 underline-offset-4 hover:underline"
              >
                doi:{featured.doi}
              </a>
            </p>
          </div>
        </section>
      )}
    </div>
  );
}
