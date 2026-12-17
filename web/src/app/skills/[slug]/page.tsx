import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, FileText, Folder } from "lucide-react";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { SingleInstallBar } from "@/components/SingleInstallBar";
import { SkillMarkdownViewer } from "@/components/SkillMarkdownViewer";
import { getAllSkills, getSkillBySlug } from "@/lib/skills";

type SkillPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllSkills().map((skill) => ({ slug: skill.slug }));
}

export async function generateMetadata({
  params,
}: SkillPageProps): Promise<Metadata> {
  const { slug } = await params;
  const skill = getSkillBySlug(slug);
  if (!skill) {
    return {
      title: "Skill not found — @avinashh/skills",
    };
  }
  return {
    title: `${skill.name} — @avinashh/skills`,
    description: skill.tagline,
    openGraph: {
      title: `${skill.name} — @avinashh/skills`,
      description: skill.tagline,
      type: "article",
    },
  };
}

export default async function SkillDetailPage({ params }: SkillPageProps) {
  const { slug } = await params;
  const allSkills = getAllSkills();
  const skill = allSkills.find((item) => item.slug === slug);

  if (!skill) {
    notFound();
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="mx-auto w-full max-w-3xl flex-1 px-5 py-10 md:py-14">
        {/* Back link */}
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/#catalog"
            className="inline-flex items-center gap-1.5 font-mono text-[12px] text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span>All skills</span>
          </Link>

          <Link
            href={`/?skills=${skill.slug}#catalog`}
            className="font-mono text-[12px] text-[var(--ink-muted)] underline underline-offset-4 decoration-[var(--border-strong)] hover:text-[var(--ink)]"
          >
            Pre-select in builder
          </Link>
        </div>

        {/* Header */}
        <div className="mt-8 border-b border-[var(--border)] pb-8">
          <h1 className="font-serif text-5xl tracking-[-0.025em] text-[var(--ink)] md:text-6xl">
            {skill.name}
          </h1>

          <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-[var(--ink-muted)]">
            {skill.tagline}
          </p>
        </div>

        {/* Single-skill install command */}
        <div className="mt-8">
          <SingleInstallBar
            slug={skill.slug}
            totalSkillCount={allSkills.length}
          />
        </div>

        {/* Usage Showcase */}
        {skill.showcase && (
          <section className="mt-8">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
              Example Usage
            </h2>
            <div className="mt-3 border border-[var(--border)] bg-[var(--surface)] rounded-lg">
              <div className="grid grid-cols-1 divide-y divide-[var(--border)] md:grid-cols-12 md:divide-x md:divide-y-0">
                <div className="p-5 md:col-span-5">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                    Prompt
                  </span>
                  <pre className="mt-2.5 whitespace-pre-wrap font-mono text-[12.5px] leading-relaxed text-[var(--ink)]">
                    {skill.showcase.prompt}
                  </pre>
                  {skill.showcase.caption && (
                    <p className="mt-3 text-[12.5px] leading-relaxed text-[var(--ink-muted)]">
                      {skill.showcase.caption}
                    </p>
                  )}
                </div>

                <div className="p-5 md:col-span-7">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                    Output
                  </span>
                  <pre className="mt-2.5 whitespace-pre-wrap font-mono text-[12.5px] leading-relaxed text-[var(--ink)]">
                    {skill.showcase.output}
                  </pre>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Bundled Files */}
        <section className="mt-8">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
            Bundled Files ({skill.bundledFiles.length + 1})
          </h2>
          <div className="mt-3 border border-[var(--border)] bg-[var(--surface)] p-4 rounded-lg">
            <div className="flex items-center gap-2 font-mono text-[12px] text-[var(--ink)]">
              <Folder className="h-3.5 w-3.5 text-[var(--ink-muted)]" strokeWidth={1.75} />
              <span>.agents/skills/{skill.slug}/</span>
            </div>
            <ul className="mt-2.5 grid grid-cols-1 gap-1.5 pl-5 sm:grid-cols-2">
              <li className="flex items-center gap-2 font-mono text-[12px] text-[var(--ink)]">
                <FileText className="h-3 w-3 text-[var(--ink-muted)]" strokeWidth={1.75} />
                <span>SKILL.md</span>
              </li>
              {skill.bundledFiles.map((file) => (
                <li
                  key={file}
                  className="flex items-center gap-2 font-mono text-[12px] text-[var(--ink-muted)]"
                >
                  <FileText className="h-3 w-3 shrink-0" strokeWidth={1.75} />
                  <span className="truncate">{file}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Agent Description + SKILL.md Viewer */}
        <section className="mt-8">
          <div className="mb-3 flex items-baseline justify-between gap-4">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
              Skill Prompt (SKILL.md)
            </h2>
            <a
              href={`https://github.com/avinashankur/skills/blob/main/skills/${skill.slug}/SKILL.md`}
              target="_blank"
              rel="noreferrer"
              className="font-mono text-[11px] text-[var(--ink-muted)] hover:text-[var(--ink)] underline underline-offset-4"
            >
              View on GitHub
            </a>
          </div>

          {skill.description && (
            <div className="mb-4 border border-[var(--border)] bg-[var(--surface-subtle)]/60 p-4 rounded-lg">
              <span className="font-mono text-[10.5px] uppercase tracking-wider text-[var(--ink-muted)]">
                Agent Trigger Description
              </span>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-[var(--ink)]">
                {skill.description}
              </p>
            </div>
          )}

          <SkillMarkdownViewer
            markdownBody={skill.markdownBody}
            rawContent={skill.rawContent}
          />
        </section>
      </main>

      <Footer />
    </div>
  );
}
