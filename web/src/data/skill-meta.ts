export type SkillCategory =
  | "Git & Shipping"
  | "Specs & Docs"
  | "Design & UI"
  | "Communication"
  | "Meta & Prep"
  | "General";

export const CATEGORY_ORDER: SkillCategory[] = [
  "Git & Shipping",
  "Specs & Docs",
  "Design & UI",
  "Communication",
  "Meta & Prep",
  "General",
];

export type SkillShowcase = {
  prompt: string;
  output: string;
  caption?: string;
};

export type SkillMetaOverlay = {
  tagline: string;
  category: SkillCategory;
  commands?: string[];
  showcase: SkillShowcase;
};

export const SKILL_META: Record<string, SkillMetaOverlay> = {
  bro: {
    tagline: "Re-explain the last reply in plain language.",
    category: "Communication",
    commands: ["/bro"],
    showcase: {
      prompt: "/bro",
      output:
        "ok so basically: Next.js renders the skill pages when you build the site, not on every page load. It reads your local skills/ folder once, spits out static HTML, and Vercel serves those files fast.",
      caption: "Preserves every fact, command, and file path while stripping consultant jargon.",
    },
  },
  caveman: {
    tagline: "Cut output tokens ~65%, keep full accuracy.",
    category: "Communication",
    commands: ["/caveman", "/caveman lite|full|ultra"],
    showcase: {
      prompt: '"/caveman Why does this React component re-render on every parent update?"',
      output:
        "New object ref each render. Inline `{}` prop = new ref = child re-render.\nFix: wrap prop in `useMemo`, or move static object outside component.",
      caption: "Drops articles, filler, and pleasantries while keeping code and technical facts exact.",
    },
  },
  codeviva: {
    tagline: "Codebase mock interviews and HTML question bank.",
    category: "Meta & Prep",
    commands: ["/codeviva", "/codeviva html", "/codeviva html no answers"],
    showcase: {
      prompt: "/codeviva html",
      output:
        "Scanning repo via scripts/scan_repo.py...\nDetected: TypeScript CLI (src/cli.ts, src/core/installer.ts, vitest)\n\nQ1 (Architecture): Why does discoverAvailableSkills() read the filesystem instead of a registry JSON?\n-> Generated interactive question bank: codeviva-prep.html (18 questions, answers included).",
      caption: "Reads actual entry points and modules before asking a single question.",
    },
  },
  "create-pr": {
    tagline: "Stage, branch, commit, push, and open a PR.",
    category: "Git & Shipping",
    commands: ["raise a PR", "open a PR"],
    showcase: {
      prompt: "raise a PR for the lockfile fix",
      output:
        "1. Staged 2 related files (src/core/manifest.ts, tests/manifest.test.ts)\n2. Proposed branch: fix/preserve-custom-skills -> Confirmed\n3. Delegated commit message to git-commit\n4. Pushed fix/preserve-custom-skills & opened PR #48 -> Closes #42",
      caption: "Sequences staging, branch confirmation, commit, push, and gh PR creation.",
    },
  },
  "create-spec": {
    tagline: "Spec-driven planning, contracts, and task graphs.",
    category: "Specs & Docs",
    commands: ["/create-spec", "spec this feature"],
    showcase: {
      prompt: "/create-spec add --dry-run flag to skills update",
      output:
        "Created specs/004-update-dry-run/\n  - spec.md       (acceptance criteria & edge cases)\n  - plan.md       (installer diff contract, zero disk writes)\n  - tasks.md      (4 vertical-slice TDD tasks)",
      caption: "Locks down interface contracts and test gates before writing production code.",
    },
  },
  "extract-design-md": {
    tagline: "Extract a site's design tokens into DESIGN.md.",
    category: "Design & UI",
    commands: ["extract DESIGN.md", "make a DESIGN.md from <url>"],
    showcase: {
      prompt: "make a DESIGN.md from our current marketing site",
      output:
        "Generated DESIGN.md:\n  colors: { canvas: #F8F9F7, ink: #0D0E0D, hairline: #E3E5DF }\n  typography: { display: Instrument Serif, body: Inter, mono: JetBrains Mono }\n  components: sharp 2px buttons, 1px bordered command bar",
      caption: "Follows Google Labs' DESIGN.md spec so coding agents can match your visual system.",
    },
  },
  "find-skills": {
    tagline: "Discover installable skills for any workflow.",
    category: "Meta & Prep",
    commands: ["find a skill for ...", "is there a skill that ..."],
    showcase: {
      prompt: "is there a skill for turning a messy git working tree into clean commits?",
      output:
        "Match found: git-stage (clusters uncommitted changes into logical changesets) + git-commit.\nInstall: npx @avinashh/skills add git-stage git-commit",
      caption: "Routes natural capability questions straight to installable skills.",
    },
  },
  fumadocs: {
    tagline: "Author structured Fumadocs and Fumapress docs.",
    category: "Specs & Docs",
    commands: ["write docs with fumadocs", "set up fumadocs"],
    showcase: {
      prompt: "create a CLI quickstart page using Fumadocs components",
      output:
        "Generated content/docs/quickstart.mdx using <Steps>, <Tabs items={['npx', 'global']}>, and <Callout type='info'> with matching meta.json sidebar order.",
      caption: "Enforces clean MDX hierarchy, folder groups, and scannable page templates.",
    },
  },
  "git-commit": {
    tagline: "Terse Conventional Commits under 50 chars.",
    category: "Git & Shipping",
    commands: ["/git-commit", "/commit"],
    showcase: {
      prompt: "/commit (with staged manifest + test changes)",
      output:
        "fix(manifest): skip custom skill dirs during update\n\nOnly directories tracked in .agents/skills-lock.json are overwritten,\nleaving hand-written local skills untouched.",
      caption: "Subject stays under 50 chars; body is omitted unless non-obvious intent matters.",
    },
  },
  "git-stage": {
    tagline: "Split messy diffs into clean atomic commits.",
    category: "Git & Shipping",
    commands: ["/git-stage", "/git-stage branch push"],
    showcase: {
      prompt: "/git-stage",
      output:
        "Found 3 logical changesets:\n  [1] feat(cli): add --dry-run flag (src/commands/update.ts, tests/update.test.ts)\n  [2] docs: document global install (README.md)\n  [3] chore: ignore coverage output (.gitignore)\n\nStage and commit [1] first? (y/n)",
      caption: "Inspects actual diffs and paired tests instead of dumping everything into one commit.",
    },
  },
  "issue-tracker": {
    tagline: "Unified issues across GitHub, Linear, or local.",
    category: "Specs & Docs",
    commands: ["/issue create", "/issue tickets", "/issue list"],
    showcase: {
      prompt: "/issue tickets from specs/004-update-dry-run/plan.md",
      output:
        "Backend: GitHub Issues (gh CLI)\nDrafted 3 vertical-slice tickets (checking duplicates first):\n  - #51 Add dryRun option to installSkills()\n  - #52 Render diff summary in skills update --dry-run\n  - #53 Add integration test for non-destructive dry run",
      caption: "Detects your repo's tracker automatically and keeps ticket format consistent.",
    },
  },
  "npm-publish": {
    tagline: "Release npm packages and sync GitHub tags.",
    category: "Git & Shipping",
    commands: ["/npm-publish", "publish to npm"],
    showcase: {
      prompt: "/npm-publish patch",
      output:
        "Pre-flight: working tree clean, on main, tests passing.\nBumped 2.6.0 -> 2.6.1, ran prepublishOnly (build + vitest),\npublished @avinashh/skills@2.6.1, pushed commit + tag v2.6.1.",
      caption: "Pauses cleanly at auth/OTP gates and never skips build or test verification.",
    },
  },
  "project-docs": {
    tagline: "Generate READMEs, ADRs, architecture, and runbooks.",
    category: "Specs & Docs",
    commands: ["/project-docs", "sync docs", "write an ADR"],
    showcase: {
      prompt: "write an ADR for storing installed skills in .agents/skills-lock.json",
      output:
        "Created docs/adr/0003-skills-lock-manifest.md\n  Status: Accepted\n  Context: Need safe upgrades without clobbering user-authored skills\n  Decision: Track CLI-managed versions in .agents/skills-lock.json",
      caption: "Supports Scaffold, Sync, Verify, and Update modes for living documentation.",
    },
  },
  "redesign-existing-projects": {
    tagline: "Audit generic UI patterns and upgrade polish.",
    category: "Design & UI",
    commands: ["redesign this page", "audit UI design"],
    showcase: {
      prompt: "audit our landing page for generic AI patterns and tighten the typography",
      output:
        "Findings (4): Inter-only hierarchy, uniform card padding, glowing blur blobs, weak contrast.\nApplied: Instrument Serif display scale, 1px hairline borders, removed decorative blurs.",
      caption: "Upgrades what exists in your Tailwind/CSS stack without rewriting from scratch.",
    },
  },
  "ship-it": {
    tagline: "Full handoff: review, commit, PR, issue update.",
    category: "Git & Shipping",
    commands: ["ship this", "wrap this up"],
    showcase: {
      prompt: "ship this",
      output:
        "1. code-review: 0 blocking issues on Standards & Spec axes\n2. create-pr: staged 4 files -> branch feat/web-catalog -> committed -> PR #49 open\n3. issue-tracker: commented PR #49 on linked issue #41",
      caption: "Composes your review, git, PR, and issue skills with a single decision gate.",
    },
  },
  "skill-creator": {
    tagline: "Create, evaluate, and benchmark agent skills.",
    category: "Meta & Prep",
    commands: ["create a skill", "eval this skill"],
    showcase: {
      prompt: "optimize the trigger description for skills/codeviva/SKILL.md",
      output:
        "Ran trigger eval loop (20 queries: 12 positive, 8 near-miss negatives).\nPrecision 92% -> 100% | Recall 83% -> 100% after sharpening frontmatter triggers.",
      caption: "Includes grader, comparator, and eval viewer scripts out of the box.",
    },
  },
};
