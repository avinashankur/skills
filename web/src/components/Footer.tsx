export function Footer() {
  return (
    <footer className="mt-auto bg-[var(--surface-subtle)]">
      <div className="mx-auto flex max-w-3xl flex-col gap-3 px-5 py-8 text-[12.5px] text-[var(--ink-muted)] sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <span className="font-serif text-[1.2rem] text-[var(--ink)]">
            skills
          </span>
          <span className="font-mono text-[11px]">
            MIT License
          </span>
        </div>

        <div className="flex items-center gap-5 font-mono text-[11.5px]">
          <a
            href="https://github.com/avinashankur/skills"
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-[var(--ink)]"
          >
            GitHub
          </a>
          <a
            href="https://www.npmjs.com/package/@avinashh/skills"
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-[var(--ink)]"
          >
            npm
          </a>
          <a
            href="https://github.com/avinashankur/skills/blob/main/docs/product/usage.md"
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-[var(--ink)]"
          >
            Usage Guide
          </a>
        </div>
      </div>
    </footer>
  );
}
