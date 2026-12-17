import type { ExternalSkill } from "@/data/community-skills";

export type CommandOptions = {
  runner: "npx" | "global";
  scope: "project" | "global";
  force: boolean;
};

export function buildInstallCommand(
  selectedInternalSlugs: string[],
  totalInternalCount: number,
  options: CommandOptions,
  selectedExternal: ExternalSkill[] = [],
): string {
  const parts: string[] = [];

  if (selectedInternalSlugs.length > 0) {
    const base = options.runner === "npx" ? "npx @avinashh/skills" : "skills";
    const forceFlag = options.force ? " --force" : "";

    let core: string;
    if (
      totalInternalCount > 0 &&
      selectedInternalSlugs.length === totalInternalCount
    ) {
      core = `${base} init --all${forceFlag}`;
    } else {
      core = `${base} add ${selectedInternalSlugs.join(" ")}${forceFlag}`;
    }

    parts.push(options.scope === "global" ? `cd ~ && ${core}` : core);
  }

  if (selectedExternal.length > 0) {
    // Group external skills by repo so multiple skills from one repo combine into --skill a --skill b
    const byRepo = new Map<string, string[]>();
    for (const ext of selectedExternal) {
      const existing = byRepo.get(ext.repo) ?? [];
      if (ext.skillFlag) {
        existing.push(ext.skillFlag);
      }
      byRepo.set(ext.repo, existing);
    }

    const globalFlag = options.scope === "global" ? " -g" : "";
    for (const [repo, flags] of byRepo.entries()) {
      const skillFlags = flags.map((f) => ` --skill ${f}`).join("");
      parts.push(`npx skills add ${repo}${skillFlags}${globalFlag}`);
    }
  }

  if (parts.length === 0) {
    const base = options.runner === "npx" ? "npx @avinashh/skills" : "skills";
    const forceFlag = options.force ? " --force" : "";
    const core = `${base} init${forceFlag}`;
    return options.scope === "global" ? `cd ~ && ${core}` : core;
  }

  return parts.join(" && ");
}
