import Link from "next/link";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 bg-[color-mix(in_srgb,var(--bg)_72%,transparent)] backdrop-blur-md">
      <div className="mx-auto flex max-w-3xl items-center justify-between gap-4 px-5 py-3">
        <Link
          href="/"
          className="font-serif text-[1.65rem] leading-none tracking-[-0.02em] text-[var(--ink)]"
        >
          skills
        </Link>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a
            href="https://www.npmjs.com/package/@avinashh/skills"
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-8 items-center justify-center bg-[var(--accent)] px-3.5 text-[12px] font-medium tracking-tight text-[var(--accent-ink)] rounded-md transition-opacity hover:opacity-85"
          >
            npm
          </a>
        </div>
      </div>
    </header>
  );
}
