"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Heart,
  LayoutGrid,
  LayoutList,
  Search,
  Share2,
  X,
} from "lucide-react";
import { COMMUNITY_SKILLS, type ExternalSkill } from "@/data/community-skills";
import { CATEGORY_ORDER, type SkillCategory } from "@/data/skill-meta";
import { buildInstallCommand, type CommandOptions } from "@/lib/command";
import type { SkillSummary } from "@/lib/skills";
import { CopyButton } from "./CopyButton";
import AnimatedList, { type AnimatedListItem } from "./AnimatedList";
import SpringCheck from "./SpringCheck";

type SkillCatalogProps = {
  skills: SkillSummary[];
};

type CatalogItem =
  | {
      kind: "internal";
      slug: string;
      name: string;
      tagline: string;
      category: SkillCategory;
      searchBlob: string;
    }
  | {
      kind: "external";
      slug: string;
      name: string;
      author: string;
      tagline: string;
      category: "Community";
      repoUrl: string;
      external: ExternalSkill;
      searchBlob: string;
    };

const FAVORITES_STORAGE_KEY = "skills:favorites";

export function SkillCatalog({ skills }: SkillCatalogProps) {
  const [selected, setSelected] = useState<string[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [hasHydratedUrl, setHasHydratedUrl] = useState(false);
  const [hasHydratedFavorites, setHasHydratedFavorites] = useState(false);
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<
    "All" | "Favourites" | SkillCategory | "Community"
  >("All");
  const [viewMode, setViewMode] = useState<"list" | "grid">("list");
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const sync = () =>
      setIsDark(document.documentElement.classList.contains("dark"));
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => observer.disconnect();
  }, []);
  const [options, setOptions] = useState<CommandOptions>({
    runner: "npx",
    scope: "project",
    force: false,
  });
  const [shareCopied, setShareCopied] = useState(false);

  const catalogItems: CatalogItem[] = useMemo(() => {
    const internal: CatalogItem[] = skills.map((skill) => ({
      kind: "internal",
      slug: skill.slug,
      name: skill.name,
      tagline: skill.tagline,
      category: skill.category,
      searchBlob: [
        skill.name,
        skill.slug,
        skill.tagline,
        skill.description,
        skill.category,
        ...skill.commands,
      ]
        .join(" ")
        .toLowerCase(),
    }));

    const external: CatalogItem[] = COMMUNITY_SKILLS.map((ext) => ({
      kind: "external",
      slug: ext.slug,
      name: ext.name,
      author: ext.author,
      tagline: ext.tagline,
      category: "Community",
      repoUrl: ext.repoUrl,
      external: ext,
      searchBlob: [ext.name, ext.author, ext.tagline, ext.repo, "community"]
        .join(" ")
        .toLowerCase(),
    }));

    return [...internal, ...external];
  }, [skills]);

  const validSlugSet = useMemo(
    () => new Set(catalogItems.map((item) => item.slug)),
    [catalogItems],
  );

  // Hydrate initial ?skills=a,b,c from URL after mount so "/" statically prerenders cleanly
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const rawSkills = params.get("skills");
    if (rawSkills) {
      const parsed = rawSkills
        .split(",")
        .map((item) => item.trim())
        .filter((slug, index, arr) => {
          return validSlugSet.has(slug) && arr.indexOf(slug) === index;
        });
      if (parsed.length > 0) {
        setSelected(parsed);
      }
    }
    setHasHydratedUrl(true);
  }, [validSlugSet]);

  // Keep ?skills=... synced in the address bar without full navigation
  useEffect(() => {
    if (!hasHydratedUrl) return;
    const url = new URL(window.location.href);
    if (selected.length > 0) {
      url.searchParams.set("skills", selected.join(","));
    } else {
      url.searchParams.delete("skills");
    }
    window.history.replaceState({}, "", `${url.pathname}${url.search}${url.hash}`);
  }, [selected, hasHydratedUrl]);

  // Hydrate favorites from localStorage after mount
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(FAVORITES_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          const valid = parsed.filter(
            (slug, index, arr): slug is string =>
              typeof slug === "string" &&
              validSlugSet.has(slug) &&
              arr.indexOf(slug) === index,
          );
          setFavorites(valid);
        }
      }
    } catch {
      // Ignore malformed or unavailable localStorage
    }
    setHasHydratedFavorites(true);
  }, [validSlugSet]);

  // Persist favorites to localStorage
  useEffect(() => {
    if (!hasHydratedFavorites) return;
    try {
      window.localStorage.setItem(
        FAVORITES_STORAGE_KEY,
        JSON.stringify(favorites),
      );
    } catch {
      // Ignore quota or privacy-mode storage errors
    }
  }, [favorites, hasHydratedFavorites]);

  const favoriteSet = useMemo(() => new Set(favorites), [favorites]);

  const categories = useMemo(() => {
    const present = new Set(skills.map((s) => s.category));
    const internalCats: Array<SkillCategory | "Community"> =
      CATEGORY_ORDER.filter((cat) => present.has(cat));
    if (COMMUNITY_SKILLS.length > 0) {
      internalCats.push("Community");
    }
    return internalCats;
  }, [skills]);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return catalogItems.filter((item) => {
      if (activeCategory === "Favourites") {
        if (!favoriteSet.has(item.slug)) return false;
      } else if (activeCategory !== "All" && item.category !== activeCategory) {
        return false;
      }
      if (!q) return true;
      return item.searchBlob.includes(q);
    });
  }, [catalogItems, query, activeCategory, favoriteSet]);

  function toggleSkill(slug: string) {
    setSelected((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug],
    );
  }

  function toggleFavorite(slug: string) {
    setFavorites((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug],
    );
  }

  const allFilteredSelected =
    filteredItems.length > 0 &&
    filteredItems.every((item) => selected.includes(item.slug));

  function toggleSelectAllFiltered() {
    const slugs = filteredItems.map((item) => item.slug);
    if (allFilteredSelected) {
      const slugSet = new Set(slugs);
      setSelected((prev) => prev.filter((slug) => !slugSet.has(slug)));
    } else {
      setSelected((prev) => {
        const next = new Set(prev);
        for (const slug of slugs) next.add(slug);
        return Array.from(next);
      });
    }
  }

  function toggleCategorySelection(
    category: "All" | "Favourites" | SkillCategory | "Community",
  ) {
    const slugs = catalogItems
      .filter((item) => {
        if (category === "All") return true;
        if (category === "Favourites") return favoriteSet.has(item.slug);
        return item.category === category;
      })
      .map((item) => item.slug);
    if (slugs.length === 0) return;

    setSelected((prev) => {
      const prevSet = new Set(prev);
      const allSelected = slugs.every((slug) => prevSet.has(slug));
      if (allSelected) {
        const slugSet = new Set(slugs);
        return prev.filter((slug) => !slugSet.has(slug));
      }
      const next = new Set(prev);
      for (const slug of slugs) next.add(slug);
      return Array.from(next);
    });
  }

  const externalMap = useMemo(
    () => new Map(COMMUNITY_SKILLS.map((ext) => [ext.slug, ext])),
    [],
  );

  const installCommand = useMemo(() => {
    const internalSlugs = selected.filter((slug) => !externalMap.has(slug));
    const externalItems = selected
      .map((slug) => externalMap.get(slug))
      .filter((ext): ext is ExternalSkill => Boolean(ext));
    return buildInstallCommand(
      internalSlugs,
      skills.length,
      options,
      externalItems,
    );
  }, [selected, skills.length, options, externalMap]);

  async function handleCopyShareLink() {
    const url = new URL(window.location.href);
    if (selected.length > 0) {
      url.searchParams.set("skills", selected.join(","));
    } else {
      url.searchParams.delete("skills");
    }
    const shareUrl = url.toString();
    try {
      await navigator.clipboard.writeText(shareUrl);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = shareUrl;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setShareCopied(true);
    window.setTimeout(() => setShareCopied(false), 1800);
  }

  const animatedListItems: AnimatedListItem[] = useMemo(
    () =>
      filteredItems.map((item) => ({
        id: item.slug,
        title: item.kind === "internal" ? item.slug : item.name,
      })),
    [filteredItems],
  );

  return (
    <section id="catalog" className="mx-auto max-w-3xl px-5 py-14 md:py-16">
      {/* Clean single-row header */}
      <div className="flex items-baseline gap-3 pb-2">
        <h2 className="font-serif text-4xl tracking-[-0.02em] text-[var(--ink)]">
          Skills
        </h2>
        <span className="font-mono text-[12px] text-[var(--ink-muted)]">
          {catalogItems.length}
        </span>
      </div>

      {/* Search + view toggle + horizontally scrollable category filters */}
      <div className="mt-4 flex flex-col gap-3">
        <div className="flex items-center gap-2">
          <div className="relative min-w-0 flex-1">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 z-10 h-3.5 w-3.5 -translate-y-1/2 text-[var(--ink-muted)]"
              strokeWidth={1.75}
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter skills"
              aria-label="Filter skills"
              className="h-9 w-full border-0 bg-[color-mix(in_srgb,var(--surface-subtle)_78%,transparent)] backdrop-blur-sm pl-9 pr-3 text-[13px] text-[var(--ink)] placeholder:text-[var(--ink-muted)] rounded-lg outline-none focus:outline-none focus:ring-0"
            />
          </div>

          <button
            type="button"
            onClick={toggleSelectAllFiltered}
            disabled={filteredItems.length === 0}
            className={`inline-flex h-9 w-[96px] shrink-0 items-center justify-center text-[12px] whitespace-nowrap rounded-lg bg-[color-mix(in_srgb,var(--surface-subtle)_78%,transparent)] backdrop-blur-sm transition-colors ${
              filteredItems.length === 0
                ? "text-[var(--ink-muted)]/50 cursor-not-allowed"
                : allFilteredSelected
                  ? "text-[var(--ink)] font-medium cursor-pointer"
                  : "text-[var(--ink-muted)] hover:text-[var(--ink)] cursor-pointer"
            }`}
          >
            {allFilteredSelected ? "Deselect all" : "Select all"}
          </button>

          <div
            role="group"
            aria-label="View mode"
            className="inline-flex h-9 shrink-0 items-center gap-0.5 bg-[color-mix(in_srgb,var(--surface-subtle)_78%,transparent)] backdrop-blur-sm p-1 rounded-lg"
          >
            <button
              type="button"
              onClick={() => setViewMode("list")}
              aria-label="Line view"
              aria-pressed={viewMode === "list"}
              title="Line view"
              className={`inline-flex h-7 w-7 items-center justify-center rounded-md transition-colors cursor-pointer ${
                viewMode === "list"
                  ? "bg-[var(--surface)] text-[var(--ink)]"
                  : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
              }`}
            >
              <LayoutList className="h-3.5 w-3.5" strokeWidth={1.75} />
            </button>
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              aria-label="Grid view"
              aria-pressed={viewMode === "grid"}
              title="Grid view"
              className={`inline-flex h-7 w-7 items-center justify-center rounded-md transition-colors cursor-pointer ${
                viewMode === "grid"
                  ? "bg-[var(--surface)] text-[var(--ink)]"
                  : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" strokeWidth={1.75} />
            </button>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="flex items-center gap-1.5 overflow-x-auto overscroll-x-contain pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {(["All", "Favourites", ...categories] as const).map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(category)}
                onDoubleClick={() => toggleCategorySelection(category)}
                title={`Double-click to select or deselect all in ${category}`}
                className={`shrink-0 whitespace-nowrap px-2.5 py-1 text-[12px] rounded-md transition-colors cursor-pointer ${
                  active
                    ? "bg-[var(--surface-subtle)] text-[var(--ink)] font-medium"
                    : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Minimal Skill List */}
      {filteredItems.length === 0 ? (
        <div className="mt-6 bg-[var(--surface-subtle)]/60 p-8 text-center rounded-lg">
          {activeCategory === "Favourites" && !query.trim() ? (
            <>
              <p className="text-[13.5px] text-[var(--ink-muted)]">
                No favourites yet &mdash; click the heart on any skill to save it.
              </p>
              <button
                type="button"
                onClick={() => setActiveCategory("All")}
                className="mt-3 inline-flex h-8 items-center bg-[var(--surface)] px-3 text-[12px] text-[var(--ink)] rounded-md cursor-pointer"
              >
                Browse all skills
              </button>
            </>
          ) : (
            <>
              <p className="text-[13.5px] text-[var(--ink-muted)]">
                No skills match &ldquo;{query}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setActiveCategory("All");
                }}
                className="mt-3 inline-flex h-8 items-center bg-[var(--surface)] px-3 text-[12px] text-[var(--ink)] rounded-md cursor-pointer"
              >
                Reset
              </button>
            </>
          )}
        </div>
      ) : viewMode === "grid" ? (
        <div
          key="grid"
          className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2"
        >
          {filteredItems.map((item) => {
            const isSelected = selected.includes(item.slug);
            const isFavorite = favoriteSet.has(item.slug);
            const itemLabel = item.kind === "internal" ? item.slug : item.name;
            const favoriteButton = (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  toggleFavorite(item.slug);
                }}
                aria-label={
                  isFavorite
                    ? `Remove ${itemLabel} from favourites`
                    : `Add ${itemLabel} to favourites`
                }
                aria-pressed={isFavorite}
                title={isFavorite ? "Remove from favourites" : "Add to favourites"}
                className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md transition-colors cursor-pointer ${
                  isFavorite
                    ? "text-[var(--ink)]"
                    : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                }`}
              >
                <Heart
                  className="h-3.5 w-3.5"
                  strokeWidth={1.75}
                  fill={isFavorite ? "currentColor" : "none"}
                />
              </button>
            );
            const actionLink =
              item.kind === "internal" ? (
                <Link
                  href={`/skills/${item.slug}`}
                  onClick={(e) => e.stopPropagation()}
                  aria-label={`Inspect ${item.slug}`}
                  title="Inspect SKILL.md"
                  className="inline-flex h-6 w-6 shrink-0 items-center justify-center text-[var(--ink-muted)] rounded-md transition-colors hover:text-[var(--ink)]"
                >
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                </Link>
              ) : (
                <a
                  href={item.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  aria-label={`${item.name} by ${item.author} on GitHub`}
                  title={`View ${item.author} repo`}
                  className="inline-flex h-6 w-6 shrink-0 items-center justify-center text-[var(--ink-muted)] rounded-md transition-colors hover:text-[var(--ink)]"
                >
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                </a>
              );

            const skillLabel = (
              <span className="flex min-w-0 items-center gap-2">
                <span className="truncate text-[13.5px] font-medium text-[var(--ink)]">
                  {item.kind === "internal" ? item.slug : item.name}
                </span>
                {item.kind === "external" && (
                  <span className="shrink-0 font-mono text-[11px] font-normal text-[var(--ink-muted)]">
                    @{item.author}
                  </span>
                )}
              </span>
            );

            return (
              <div
                key={item.slug}
                onClick={() => toggleSkill(item.slug)}
                className={`group flex flex-col justify-between border p-3 text-left rounded-lg cursor-pointer select-none ${
                  isSelected
                    ? "border-transparent bg-[var(--surface-subtle)]"
                    : "border-[color-mix(in_srgb,var(--border)_45%,transparent)] bg-[var(--surface)] shadow-[0_1px_2px_rgba(0,0,0,0.05),0_4px_10px_rgba(0,0,0,0.03),inset_0_1px_0_rgba(255,255,255,0.7)] dark:shadow-[0_2px_8px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.05)]"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div
                    className="min-w-0 flex-1"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <SpringCheck
                      checked={isSelected}
                      onChange={() => toggleSkill(item.slug)}
                      label={skillLabel}
                      color="var(--ink)"
                      fillColor="var(--accent)"
                      checkColor="var(--accent-ink)"
                      boxSize={18}
                      boxRadius={5}
                      fontSize={13.5}
                      bounce={0.2}
                      doneOpacity={1}
                      strike="none"
                      className="!min-h-0 max-w-full"
                    />
                  </div>

                  <div className="flex shrink-0 items-center gap-0.5">
                    {favoriteButton}
                    {actionLink}
                  </div>
                </div>

                <p className="mt-1.5 pl-6.5 text-[12.5px] leading-snug text-[var(--ink-muted)]">
                  {item.tagline}
                </p>
              </div>
            );
          })}
        </div>
      ) : (
        <AnimatedList
          key="list"
          items={animatedListItems}
          frame={false}
          theme={isDark ? "dark" : "light"}
          width="100%"
          maxHeight={480}
          radius={8}
          gap={4}
          animation="pop"
          stagger={0.03}
          fadeSize={32}
          displayScrollbar={false}
          className="mt-4"
          itemClassName="!bg-none !bg-transparent !shadow-none !px-3 !py-2 [&>span:last-child]:hidden"
          onItemSelect={(_, index) => {
            const target = filteredItems[index];
            if (target) toggleSkill(target.slug);
          }}
          renderItem={(_entry, index) => {
            const item = filteredItems[index];
            if (!item) return null;
            const isSelected = selected.includes(item.slug);
            const isFavorite = favoriteSet.has(item.slug);
            const itemLabel = item.kind === "internal" ? item.slug : item.name;
            const favoriteButton = (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  toggleFavorite(item.slug);
                }}
                aria-label={
                  isFavorite
                    ? `Remove ${itemLabel} from favourites`
                    : `Add ${itemLabel} to favourites`
                }
                aria-pressed={isFavorite}
                title={isFavorite ? "Remove from favourites" : "Add to favourites"}
                className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md transition-colors cursor-pointer ${
                  isFavorite
                    ? "text-[var(--ink)]"
                    : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                }`}
              >
                <Heart
                  className="h-3.5 w-3.5"
                  strokeWidth={1.75}
                  fill={isFavorite ? "currentColor" : "none"}
                />
              </button>
            );
            const actionLink =
              item.kind === "internal" ? (
                <Link
                  href={`/skills/${item.slug}`}
                  onClick={(e) => e.stopPropagation()}
                  aria-label={`Inspect ${item.slug}`}
                  title="Inspect SKILL.md"
                  className="inline-flex h-6 w-6 shrink-0 items-center justify-center text-[var(--ink-muted)] rounded-md transition-colors hover:text-[var(--ink)]"
                >
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                </Link>
              ) : (
                <a
                  href={item.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  aria-label={`${item.name} by ${item.author} on GitHub`}
                  title={`View ${item.author} repo`}
                  className="inline-flex h-6 w-6 shrink-0 items-center justify-center text-[var(--ink-muted)] rounded-md transition-colors hover:text-[var(--ink)]"
                >
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                </a>
              );

            const skillLabel = (
              <span className="flex min-w-0 items-center gap-2">
                <span className="truncate text-[13.5px] font-medium text-[var(--ink)]">
                  {item.kind === "internal" ? item.slug : item.name}
                </span>
                {item.kind === "external" && (
                  <span className="shrink-0 font-mono text-[11px] font-normal text-[var(--ink-muted)]">
                    @{item.author}
                  </span>
                )}
              </span>
            );

            return (
              <div className="flex w-full min-w-0 items-start justify-between gap-3 sm:items-center sm:gap-4">
                <div className="flex min-w-0 flex-1 flex-col gap-1 sm:flex-row sm:items-center sm:gap-4">
                  <div
                    className="sm:w-56 sm:shrink-0"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <SpringCheck
                      checked={isSelected}
                      onChange={() => toggleSkill(item.slug)}
                      label={skillLabel}
                      color="var(--ink)"
                      fillColor="var(--accent)"
                      checkColor="var(--accent-ink)"
                      boxSize={18}
                      boxRadius={5}
                      fontSize={13.5}
                      bounce={0.2}
                      doneOpacity={1}
                      strike="none"
                      className="!min-h-0 max-w-full"
                    />
                  </div>

                  <p className="min-w-0 flex-1 pl-6.5 text-[13px] leading-snug text-[var(--ink-muted)] sm:pl-0">
                    {item.tagline}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-0.5">
                  {favoriteButton}
                  {actionLink}
                </div>
              </div>
            );
          }}
        />
      )}

      {/* Floating Command Dock */}
      {selected.length > 0 && (
        <div className="pointer-events-none fixed inset-x-0 bottom-4 z-50 px-4">
          <div className="pointer-events-auto mx-auto max-w-3xl border border-[var(--border)] bg-[color-mix(in_srgb,var(--surface-subtle)_92%,transparent)] backdrop-blur-md px-4 py-3 rounded-xl shadow-[0_12px_36px_rgba(0,0,0,0.12)] dark:shadow-[0_12px_36px_rgba(0,0,0,0.65)]">
            {/* Top meta & option toggles */}
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11.5px]">
              <span className="text-[var(--ink-muted)]">
                <span className="font-medium text-[var(--ink)]">
                  {selected.length}
                </span>{" "}
                selected
              </span>

              <div className="flex items-center gap-2.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                <div className="flex shrink-0 items-center gap-1">
                  <button
                    type="button"
                    onClick={() =>
                      setOptions((prev) => ({ ...prev, runner: "npx" }))
                    }
                    className={`px-1.5 py-0.5 rounded cursor-pointer transition-colors ${
                      options.runner === "npx"
                        ? "bg-[var(--surface)] text-[var(--ink)] font-medium"
                        : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                    }`}
                  >
                    npx
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setOptions((prev) => ({ ...prev, runner: "global" }))
                    }
                    className={`px-1.5 py-0.5 rounded cursor-pointer transition-colors ${
                      options.runner === "global"
                        ? "bg-[var(--surface)] text-[var(--ink)] font-medium"
                        : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                    }`}
                  >
                    skills
                  </button>
                </div>

                <span className="text-[var(--ink-muted)]/40">·</span>

                <div className="flex shrink-0 items-center gap-1">
                  <button
                    type="button"
                    onClick={() =>
                      setOptions((prev) => ({ ...prev, scope: "project" }))
                    }
                    className={`px-1.5 py-0.5 rounded cursor-pointer transition-colors ${
                      options.scope === "project"
                        ? "bg-[var(--surface)] text-[var(--ink)] font-medium"
                        : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                    }`}
                  >
                    Project
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setOptions((prev) => ({ ...prev, scope: "global" }))
                    }
                    className={`px-1.5 py-0.5 rounded cursor-pointer transition-colors ${
                      options.scope === "global"
                        ? "bg-[var(--surface)] text-[var(--ink)] font-medium"
                        : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                    }`}
                  >
                    Global (~)
                  </button>
                </div>

                <span className="text-[var(--ink-muted)]/40">·</span>

                <button
                  type="button"
                  onClick={() =>
                    setOptions((prev) => ({ ...prev, force: !prev.force }))
                  }
                  className={`shrink-0 px-1.5 py-0.5 rounded cursor-pointer transition-colors ${
                    options.force
                      ? "bg-[var(--accent)] text-[var(--accent-ink)] font-medium"
                      : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                  }`}
                >
                  --force
                </button>
              </div>
            </div>

            {/* Bottom command well & actions row */}
            <div className="mt-2.5 flex items-center gap-2">
              <div className="min-w-0 flex-1 overflow-x-auto bg-[var(--bg)] px-3 py-2 rounded-md [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                <code className="whitespace-nowrap font-mono text-[13px] text-[var(--ink)]">
                  <span className="select-none text-[var(--ink-muted)]">$ </span>
                  {installCommand}
                </code>
              </div>

              <div className="flex shrink-0 items-center gap-1">
                <CopyButton
                  text={installCommand}
                  label="Copy"
                  copiedLabel="Copied"
                  variant="solid"
                  className="h-[36px] px-3.5"
                />
                <button
                  type="button"
                  onClick={handleCopyShareLink}
                  aria-label="Copy shareable link"
                  title={shareCopied ? "Link copied" : "Copy shareable link"}
                  className="inline-flex h-[36px] w-[36px] items-center justify-center text-[var(--ink-muted)] rounded-md hover:bg-[var(--surface)] hover:text-[var(--ink)] cursor-pointer transition-colors"
                >
                  {shareCopied ? (
                    <Check className="h-3.5 w-3.5 text-[var(--ink)]" strokeWidth={2} />
                  ) : (
                    <Share2 className="h-3.5 w-3.5" strokeWidth={1.75} />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setSelected([])}
                  aria-label="Clear selection"
                  title="Clear selection"
                  className="inline-flex h-[36px] w-[36px] items-center justify-center text-[var(--ink-muted)] rounded-md hover:bg-[var(--surface)] hover:text-[var(--ink)] cursor-pointer transition-colors"
                >
                  <X className="h-3.5 w-3.5" strokeWidth={1.75} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
