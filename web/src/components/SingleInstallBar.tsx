"use client";

import { useMemo, useState } from "react";
import { buildInstallCommand, type CommandOptions } from "@/lib/command";
import { CopyButton } from "./CopyButton";

type SingleInstallBarProps = {
  slug: string;
  totalSkillCount: number;
};

export function SingleInstallBar({
  slug,
  totalSkillCount,
}: SingleInstallBarProps) {
  const [options, setOptions] = useState<CommandOptions>({
    runner: "npx",
    scope: "project",
    force: false,
  });

  const command = useMemo(
    () => buildInstallCommand([slug], totalSkillCount, options),
    [slug, totalSkillCount, options],
  );

  return (
    <div className="border border-[var(--border)] bg-[var(--surface)] p-4 rounded-lg">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--border)]">
        <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
          Install this skill
        </span>

        <div className="flex flex-wrap items-center gap-1.5 font-mono text-[11px]">
          <div className="inline-flex border border-[var(--border)] rounded-md overflow-hidden">
            <button
              type="button"
              onClick={() => setOptions((prev) => ({ ...prev, runner: "npx" }))}
              className={`px-2 py-0.5 cursor-pointer ${
                options.runner === "npx"
                  ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                  : "bg-[var(--bg)] text-[var(--ink-muted)] hover:text-[var(--ink)]"
              }`}
            >
              npx
            </button>
            <button
              type="button"
              onClick={() =>
                setOptions((prev) => ({ ...prev, runner: "global" }))
              }
              className={`px-2 py-0.5 cursor-pointer ${
                options.runner === "global"
                  ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                  : "bg-[var(--bg)] text-[var(--ink-muted)] hover:text-[var(--ink)]"
              }`}
            >
              skills
            </button>
          </div>

          <div className="inline-flex border border-[var(--border)] rounded-md overflow-hidden">
            <button
              type="button"
              onClick={() =>
                setOptions((prev) => ({ ...prev, scope: "project" }))
              }
              className={`px-2 py-0.5 cursor-pointer ${
                options.scope === "project"
                  ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                  : "bg-[var(--bg)] text-[var(--ink-muted)] hover:text-[var(--ink)]"
              }`}
            >
              Project
            </button>
            <button
              type="button"
              onClick={() =>
                setOptions((prev) => ({ ...prev, scope: "global" }))
              }
              className={`px-2 py-0.5 cursor-pointer ${
                options.scope === "global"
                  ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                  : "bg-[var(--bg)] text-[var(--ink-muted)] hover:text-[var(--ink)]"
              }`}
            >
              Global (~)
            </button>
          </div>

          <button
            type="button"
            onClick={() =>
              setOptions((prev) => ({ ...prev, force: !prev.force }))
            }
            className={`border px-2 py-0.5 rounded-md cursor-pointer ${
              options.force
                ? "border-[var(--ink)] bg-[var(--accent)] text-[var(--accent-ink)]"
                : "border-[var(--border)] bg-[var(--bg)] text-[var(--ink-muted)] hover:text-[var(--ink)]"
            }`}
          >
            --force
          </button>
        </div>
      </div>

      <div className="mt-3 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="overflow-x-auto bg-[var(--bg)] border border-[var(--border)] px-3 py-2 rounded-md flex-1">
          <code className="whitespace-nowrap font-mono text-[13px] text-[var(--ink)]">
            $ {command}
          </code>
        </div>
        <CopyButton
          text={command}
          label="Copy command"
          copiedLabel="Copied"
          variant="solid"
          className="h-[38px] px-4"
        />
      </div>
    </div>
  );
}
