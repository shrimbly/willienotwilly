"use client";

import { useMemo, useState } from "react";

import { AwardsView } from "@/components/awards-view";
import {
  StudioDossier,
  type PortfolioSection,
} from "@/components/portfolio/studio-dossier";
import { awardGroups } from "@/lib/awards";
import {
  categoryFilters,
  type PortfolioFilter,
  type Project,
  type ProjectCategory,
} from "@/lib/portfolio";
import { cn } from "@/lib/utils";

const SECTION_ORDER: { category: ProjectCategory; label: string }[] = [
  { category: "personal", label: "Personal" },
  { category: "professional", label: "Professional" },
];

export function PortfolioGrid({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<PortfolioFilter>("all");

  const sections: PortfolioSection[] = useMemo(
    () =>
      SECTION_ORDER.map((s) => ({
        ...s,
        projects: projects.filter((p) => p.category === s.category),
      })).filter(
        (s) =>
          s.projects.length > 0 &&
          (filter === "all" || filter === s.category),
      ),
    [filter, projects],
  );

  const filterCounts = useMemo(() => {
    const personal = projects.filter((p) => p.category === "personal").length;
    const professional = projects.filter(
      (p) => p.category === "professional",
    ).length;
    const awards = awardGroups.reduce((sum, g) => sum + g.awards.length, 0);
    return {
      all: projects.length,
      personal,
      professional,
      awards,
    } satisfies Record<PortfolioFilter, number>;
  }, [projects]);

  return (
    <div className="flex flex-col gap-10 sm:gap-12">
      {/* Category Filter Bar */}
      <div
        role="tablist"
        aria-label="Filter portfolio"
        className="inline-flex w-fit flex-wrap items-center gap-1 rounded-full border border-border/80 bg-card p-1"
      >
        {categoryFilters.map((f) => {
          const active = filter === f.value;
          return (
            <button
              key={f.value}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(f.value)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm transition-[color,background-color,transform] duration-150 ease-out active:scale-[0.96] sm:px-4",
                active
                  ? "bg-foreground font-medium text-background"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              <span>{f.label}</span>
              <span
                className={cn(
                  "font-mono text-[11px] tabular-nums",
                  active ? "text-background/70" : "text-muted-foreground/70",
                )}
              >
                {filterCounts[f.value]}
              </span>
            </button>
          );
        })}
      </div>

      {/* Main Content */}
      <div key={filter}>
        {filter === "awards" ? (
          <AwardsView />
        ) : (
          <StudioDossier sections={sections} />
        )}
      </div>
    </div>
  );
}
