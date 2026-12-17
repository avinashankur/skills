export type ExternalSkill = {
  slug: string;
  name: string;
  author: string;
  tagline: string;
  repo: string;
  skillFlag?: string;
  repoUrl: string;
};

export const COMMUNITY_SKILLS: ExternalSkill[] = [
  {
    slug: "mattpocock/tdd",
    name: "tdd",
    author: "mattpocock",
    tagline: "Red-green-refactor test-driven development loop.",
    repo: "mattpocock/skills",
    skillFlag: "tdd",
    repoUrl: "https://github.com/mattpocock/skills",
  },
  {
    slug: "mattpocock/code-review",
    name: "code-review",
    author: "mattpocock",
    tagline: "Review diffs along Standards and Spec axes.",
    repo: "mattpocock/skills",
    skillFlag: "code-review",
    repoUrl: "https://github.com/mattpocock/skills",
  },
  {
    slug: "mattpocock/diagnosing-bugs",
    name: "diagnosing-bugs",
    author: "mattpocock",
    tagline: "Structured diagnosis loop for hard bugs.",
    repo: "mattpocock/skills",
    skillFlag: "diagnosing-bugs",
    repoUrl: "https://github.com/mattpocock/skills",
  },
  {
    slug: "mattpocock/grilling",
    name: "grilling",
    author: "mattpocock",
    tagline: "Stress-test plans and designs with questions.",
    repo: "mattpocock/skills",
    skillFlag: "grilling",
    repoUrl: "https://github.com/mattpocock/skills",
  },
  {
    slug: "shadcn-ui/shadcn",
    name: "shadcn",
    author: "shadcn-ui",
    tagline: "Add, search, debug, and style shadcn components.",
    repo: "https://github.com/shadcn-ui/ui",
    skillFlag: "shadcn",
    repoUrl: "https://github.com/shadcn-ui/ui",
  },
  {
    slug: "blader/humanizer",
    name: "humanizer",
    author: "blader",
    tagline: "Strip AI writing patterns from prose and docs.",
    repo: "blader/humanizer",
    repoUrl: "https://github.com/blader/humanizer",
  },
];
