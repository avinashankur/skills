import AnimatedContent from "@/components/AnimatedContent";
import { CliGuide } from "@/components/CliGuide";
import { CopyButton } from "@/components/CopyButton";
import { DitherBackground } from "@/components/DitherBackground";
import { Footer } from "@/components/Footer";
import GradualBlur from "@/components/GradualBlur";
import { Navbar } from "@/components/Navbar";
import { SkillCatalog } from "@/components/SkillCatalog";
import { getPackageMeta, getSkillSummaries } from "@/lib/skills";

export default function HomePage() {
  const pkg = getPackageMeta();
  const skills = getSkillSummaries();
  const defaultCommand = `npx ${pkg.name} init`;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Editorial Hero */}
        <section className="relative flex min-h-[calc(100svh-57px)] items-center justify-center overflow-hidden">
          <DitherBackground />
          <AnimatedContent
            trigger="mount"
            distance={24}
            duration={0.65}
            ease="power3.out"
            stagger={0.07}
            className="relative z-10 mx-auto w-full max-w-3xl px-5 py-16 text-center"
          >
            <div className="inline-flex items-center gap-2 bg-[color-mix(in_srgb,var(--surface-subtle)_80%,transparent)] px-3 py-1 font-mono text-[11px] text-[var(--ink-muted)] rounded-full">
              <span>{pkg.name}</span>
              <span>·</span>
              <span>v{pkg.version}</span>
            </div>

            <h1 className="mt-6 font-serif text-[3.1rem] leading-[1.03] tracking-[-0.025em] text-[var(--ink)] sm:text-[4.25rem] md:text-[5rem] text-balance">
              One library for your{" "}
              <span className="italic">agent skills</span>
            </h1>

            <p className="mx-auto mt-5 max-w-lg text-[15px] leading-relaxed text-[var(--ink-muted)] md:text-[16px]">
              Pick skills below and paste one command into your terminal.
            </p>

            {/* Primary quick-start bar */}
            <div className="mx-auto mt-8 flex max-w-md items-center justify-between gap-3 bg-[color-mix(in_srgb,var(--surface)_72%,transparent)] backdrop-blur-md px-3.5 py-2 rounded-lg shadow-[0_2px_12px_rgba(0,0,0,0.04)]">
              <code className="overflow-x-auto whitespace-nowrap font-mono text-[13px] text-[var(--ink)]">
                <span className="select-none text-[var(--ink-muted)]">$ </span>
                {defaultCommand}
              </code>
              <CopyButton
                text={defaultCommand}
                label="Copy"
                copiedLabel="Copied"
                variant="solid"
              />
            </div>
          </AnimatedContent>
        </section>

        {/* Interactive Catalog + Command Builder */}
        <SkillCatalog skills={skills} />

        {/* CLI Commands & User Guide */}
        <CliGuide />
      </main>

      <Footer />

      <GradualBlur
        position="bottom"
        target="page"
        height="2.25rem"
        strength={1.5}
        layers={8}
        curve="bezier"
        exponential
        autoHide
        zIndex={30}
      />
    </div>
  );
}
