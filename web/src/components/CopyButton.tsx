"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

type CopyButtonProps = {
  text: string;
  label?: string;
  copiedLabel?: string;
  variant?: "solid" | "outline";
  className?: string;
};

export function CopyButton({
  text,
  label = "Copy",
  copiedLabel = "Copied",
  variant = "solid",
  className = "",
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback for restricted clipboard contexts
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  }

  const baseStyles =
    "inline-flex items-center justify-center gap-1.5 px-3 py-1.5 text-[12px] font-medium rounded-md transition-all cursor-pointer shrink-0";

  const variantStyles =
    variant === "solid"
      ? "bg-[var(--accent)] text-[var(--accent-ink)] hover:opacity-85"
      : "bg-[var(--surface-subtle)] text-[var(--ink)] hover:bg-[var(--border)]/70";

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? copiedLabel : `${label}: ${text}`}
      className={`${baseStyles} ${variantStyles} ${className}`}
    >
      {copied ? (
        <Check className="h-3.5 w-3.5" strokeWidth={2} />
      ) : (
        <Copy className="h-3.5 w-3.5" strokeWidth={1.75} />
      )}
      <span>{copied ? copiedLabel : label}</span>
    </button>
  );
}
