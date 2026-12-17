"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { CopyButton } from "./CopyButton";

type SkillMarkdownViewerProps = {
  markdownBody: string;
  rawContent: string;
};

export function SkillMarkdownViewer({
  markdownBody,
  rawContent,
}: SkillMarkdownViewerProps) {
  const [mode, setMode] = useState<"rendered" | "raw">("rendered");

  return (
    <div className="border border-[var(--border)] bg-[var(--surface)] rounded-lg">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] px-5 py-3">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setMode("rendered")}
            className={`px-2.5 py-1 font-mono text-[12px] rounded-md cursor-pointer transition-colors ${
              mode === "rendered"
                ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
            }`}
          >
            Rendered
          </button>
          <button
            type="button"
            onClick={() => setMode("raw")}
            className={`px-2.5 py-1 font-mono text-[12px] rounded-md cursor-pointer transition-colors ${
              mode === "raw"
                ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
            }`}
          >
            Raw SKILL.md
          </button>
        </div>

        <CopyButton
          text={rawContent}
          label="Copy SKILL.md"
          copiedLabel="Copied"
          variant="outline"
        />
      </div>

      {mode === "rendered" ? (
        <div className="skill-prose p-6 md:p-8">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {markdownBody}
          </ReactMarkdown>
        </div>
      ) : (
        <pre className="overflow-x-auto p-6 font-mono text-[12.5px] leading-relaxed text-[var(--ink)] whitespace-pre-wrap">
          {rawContent}
        </pre>
      )}
    </div>
  );
}
