import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import {
  SKILL_META,
  type SkillCategory,
  type SkillShowcase,
} from "@/data/skill-meta";

export type PackageMeta = {
  name: string;
  version: string;
  description: string;
};

export type SkillSummary = {
  slug: string;
  name: string;
  description: string;
  tagline: string;
  category: SkillCategory;
  commands: string[];
  license: string | null;
  bundledFiles: string[];
  showcase: SkillShowcase | null;
};

export type SkillRecord = SkillSummary & {
  markdownBody: string;
  rawContent: string;
};

const REPO_ROOT = path.resolve(process.cwd(), "..");
const SKILLS_DIR = path.join(REPO_ROOT, "skills");

const IGNORED_DIRS = new Set(["__pycache__", "node_modules", ".git"]);
const IGNORED_FILE_NAMES = new Set([".DS_Store", "Thumbs.db", "SKILL.md"]);
const IGNORED_EXTENSIONS = new Set([".pyc", ".pyo"]);

export function getPackageMeta(): PackageMeta {
  const pkgPath = path.join(REPO_ROOT, "package.json");
  try {
    const raw = fs.readFileSync(pkgPath, "utf8");
    const parsed = JSON.parse(raw) as Partial<PackageMeta>;
    return {
      name: parsed.name ?? "@avinashh/skills",
      version: parsed.version ?? "2.6.0",
      description:
        parsed.description ??
        "Maintain one canonical collection of agent skills and install them into any project with a single command.",
    };
  } catch {
    return {
      name: "@avinashh/skills",
      version: "2.6.0",
      description:
        "Maintain one canonical collection of agent skills and install them into any project with a single command.",
    };
  }
}

type ParsedSkillFile = {
  name: string;
  description: string;
  license: string | null;
  body: string;
};

function parseSkillMarkdown(raw: string, fallbackName: string): ParsedSkillFile {
  try {
    const parsed = matter(raw);
    const data = parsed.data as Record<string, unknown>;
    return {
      name:
        typeof data.name === "string" && data.name.trim().length > 0
          ? data.name.trim()
          : fallbackName,
      description:
        typeof data.description === "string" ? data.description.trim() : "",
      license:
        typeof data.license === "string" && data.license.trim().length > 0
          ? data.license.trim()
          : null,
      body: parsed.content.trim(),
    };
  } catch {
    // Fallback regex frontmatter parser for unquoted colons or unusual YAML scalars
    const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
    if (!match) {
      return {
        name: fallbackName,
        description: "",
        license: null,
        body: raw.trim(),
      };
    }

    const frontmatter = match[1] ?? "";
    const body = (match[2] ?? "").trim();

    const nameMatch = frontmatter.match(/^name:\s*(.+)$/m);
    const licenseMatch = frontmatter.match(/^license:\s*(.+)$/m);
    const descMatch = frontmatter.match(
      /^description:\s*(?:>\s*\r?\n([\s\S]*?)(?=^\w+:|\s*$)|(.+))$/m,
    );

    const cleanQuote = (val: string | undefined) =>
      val ? val.trim().replace(/^["']|["']$/g, "") : "";

    const rawDesc = descMatch ? descMatch[1] ?? descMatch[2] : "";
    const description = rawDesc
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean)
      .join(" ");

    return {
      name: cleanQuote(nameMatch?.[1]) || fallbackName,
      description: cleanQuote(description),
      license: cleanQuote(licenseMatch?.[1]) || null,
      body,
    };
  }
}

function collectBundledFiles(skillDir: string, currentDir = skillDir): string[] {
  const entries = fs.readdirSync(currentDir, { withFileTypes: true });
  const results: string[] = [];

  for (const entry of entries) {
    if (entry.isDirectory()) {
      if (IGNORED_DIRS.has(entry.name)) continue;
      results.push(...collectBundledFiles(skillDir, path.join(currentDir, entry.name)));
      continue;
    }

    if (!entry.isFile()) continue;
    const ext = path.extname(entry.name).toLowerCase();
    if (IGNORED_EXTENSIONS.has(ext)) continue;

    const relative = path
      .relative(skillDir, path.join(currentDir, entry.name))
      .replace(/\\/g, "/");

    if (relative === "SKILL.md" || IGNORED_FILE_NAMES.has(entry.name)) continue;
    results.push(relative);
  }

  return results.sort((a, b) => a.localeCompare(b));
}

function firstSentence(text: string): string {
  if (!text) return "Agent skill ready for installation.";
  const match = text.match(/^(.+?[.!?])(?:\s|$)/);
  if (match && match[1] && match[1].length <= 140) {
    return match[1];
  }
  return text.length > 130 ? `${text.slice(0, 127).trim()}...` : text;
}

export function getAllSkills(): SkillRecord[] {
  if (!fs.existsSync(SKILLS_DIR)) {
    return [];
  }

  const dirs = fs
    .readdirSync(SKILLS_DIR, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort((a, b) => a.localeCompare(b));

  const skills: SkillRecord[] = [];

  for (const dirName of dirs) {
    const skillDir = path.join(SKILLS_DIR, dirName);
    const skillFile = path.join(skillDir, "SKILL.md");
    if (!fs.existsSync(skillFile)) continue;

    const rawContent = fs.readFileSync(skillFile, "utf8");
    const parsed = parseSkillMarkdown(rawContent, dirName);
    const overlay = SKILL_META[dirName];
    const bundledFiles = collectBundledFiles(skillDir);

    skills.push({
      slug: dirName,
      name: parsed.name,
      description: parsed.description,
      tagline: overlay?.tagline ?? firstSentence(parsed.description),
      category: overlay?.category ?? "General",
      commands: overlay?.commands ?? [],
      license: parsed.license,
      bundledFiles,
      showcase: overlay?.showcase ?? null,
      markdownBody: parsed.body,
      rawContent,
    });
  }

  return skills;
}

export function getSkillSummaries(): SkillSummary[] {
  return getAllSkills().map(
    ({ markdownBody: _body, rawContent: _raw, ...summary }) => summary,
  );
}

export function getSkillBySlug(slug: string): SkillRecord | null {
  const skills = getAllSkills();
  return skills.find((skill) => skill.slug === slug) ?? null;
}
