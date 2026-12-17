import { ArrowUpRight } from "lucide-react";
import AnimatedContent from "./AnimatedContent";
import { CopyButton } from "./CopyButton";

const COMMANDS = [
  {
    cmd: "npx @avinashh/skills init",
    alias: "i",
    flags: "--all · --force · --skip-existing",
    desc: "Interactive skill picker into .agents/skills.",
  },
  {
    cmd: "npx @avinashh/skills add <skills...>",
    flags: "--force",
    desc: "Install one or more specific skills by name.",
  },
  {
    cmd: "npx @avinashh/skills list",
    alias: "ls",
    desc: "List available skills and their installed status.",
  },
  {
    cmd: "npx @avinashh/skills update",
    desc: "Update CLI-managed skills; custom skills stay untouched.",
  },
];

export function CliGuide() {
  return (
    <section
      id="cli"
      className="flex min-h-screen items-center"
    >
      <AnimatedContent
        distance={28}
        duration={0.6}
        ease="power3.out"
        stagger={0.08}
        threshold={0.12}
        className="mx-auto w-full max-w-3xl px-5 py-16"
      >
        <div className="flex items-baseline justify-between pb-2">
          <h2 className="font-serif text-4xl tracking-[-0.02em] text-[var(--ink)]">
            CLI &amp; Guide
          </h2>
          <a
            href="https://github.com/avinashankur/skills/blob/main/docs/product/usage.md"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 font-mono text-[11.5px] text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors"
          >
            <span>Full guide</span>
            <ArrowUpRight className="h-3 w-3" strokeWidth={1.75} />
          </a>
        </div>

        {/* Commands list */}
        <div className="mt-5 space-y-2">
          {COMMANDS.map((item) => (
            <div
              key={item.cmd}
              className="flex flex-col gap-2 bg-[var(--surface-subtle)]/75 px-4 py-3 rounded-lg sm:flex-row sm:items-center sm:justify-between sm:gap-4"
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <code className="font-mono text-[12.5px] font-medium text-[var(--ink)]">
                    {item.cmd}
                  </code>
                  {item.alias && (
                    <span className="font-mono text-[11px] text-[var(--ink-muted)]">
                      alias: {item.alias}
                    </span>
                  )}
                </div>
                <p className="mt-1 text-[13px] text-[var(--ink-muted)]">
                  {item.desc}
                  {item.flags && (
                    <span className="ml-2 font-mono text-[11px]">
                      ({item.flags})
                    </span>
                  )}
                </p>
              </div>

              <CopyButton
                text={item.cmd}
                label="Copy"
                copiedLabel="Copied"
                variant="outline"
                className="self-start sm:self-center"
              />
            </div>
          ))}
        </div>

        {/* Concise usage notes */}
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="bg-[var(--surface-subtle)]/75 p-4 rounded-lg">
            <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
              Drop the npx prefix
            </p>
            <code className="mt-2 block font-mono text-[12px] text-[var(--ink)]">
              npm i -g @avinashh/skills
            </code>
            <p className="mt-1.5 text-[12.5px] text-[var(--ink-muted)]">
              Then run <code className="font-mono text-[11.5px]">skills init</code>{" "}
              from any repo.
            </p>
          </div>

          <div className="bg-[var(--surface-subtle)]/75 p-4 rounded-lg">
            <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
              Global skills (~/.agents)
            </p>
            <code className="mt-2 block font-mono text-[12px] text-[var(--ink)]">
              cd ~ &amp;&amp; npx @avinashh/skills init
            </code>
            <p className="mt-1.5 text-[12.5px] text-[var(--ink-muted)]">
              Makes installed skills available across every project.
            </p>
          </div>
        </div>
      </AnimatedContent>
    </section>
  );
}
