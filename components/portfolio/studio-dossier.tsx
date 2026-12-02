"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { ProjectMedia } from "@/components/portfolio/project-media";
import type { Project, ProjectCategory } from "@/lib/portfolio";
import { cn } from "@/lib/utils";

export interface PortfolioSection {
  category: ProjectCategory;
  label: string;
  projects: Project[];
}

export function StudioDossier({
  sections,
}: {
  sections: PortfolioSection[];
}) {
  const allVisible = sections.flatMap((s) => s.projects);
  const [selectedSlug, setSelectedSlug] = useState<string>(
    allVisible[0]?.slug ?? "",
  );

  const activeProject: Project | undefined =
    allVisible.find((p) => p.slug === selectedSlug) ?? allVisible[0];

  return (
    <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.28fr)] lg:items-start lg:gap-14">
      {/* Left: Typographic Index */}
      <div className="flex flex-col gap-12">
        {sections.map((section) => (
          <section key={section.category} className="flex flex-col">
            <div className="flex items-baseline justify-between border-b border-border/80 pb-3">
              <h2 className="text-sm font-medium tracking-[-0.01em] text-foreground">
                {section.label}
              </h2>
              <span className="font-mono text-xs tabular-nums text-muted-foreground">
                {String(section.projects.length).padStart(2, "0")}
              </span>
            </div>

            <ul className="divide-y divide-border/55">
              {section.projects.map((project) => {
                const isActive = activeProject?.slug === project.slug;
                return (
                  <li key={project.slug}>
                    <Link
                      href={`/portfolio/${project.slug}`}
                      onMouseEnter={() => setSelectedSlug(project.slug)}
                      onFocus={() => setSelectedSlug(project.slug)}
                      className={cn(
                        "group -mx-2.5 flex flex-col gap-3 rounded-[14px] px-2.5 py-4 transition-[background-color,color] duration-150 lg:py-4",
                        isActive
                          ? "text-foreground lg:bg-foreground/[0.035]"
                          : "text-muted-foreground lg:hover:bg-foreground/[0.02]",
                      )}
                    >
                      <div className="flex items-baseline justify-between gap-4">
                        <div className="flex min-w-0 items-baseline gap-2.5">
                          <span
                            aria-hidden="true"
                            className={cn(
                              "hidden size-1.5 shrink-0 -translate-y-[2px] rounded-full transition-[opacity,transform] duration-200 ease-out lg:inline-block",
                              isActive
                                ? "scale-100 bg-primary opacity-100"
                                : "scale-75 bg-border opacity-0",
                            )}
                          />
                          <div className="min-w-0">
                            <h3
                              className={cn(
                                "text-[17px] font-medium tracking-[-0.015em] transition-colors duration-150 sm:text-lg",
                                isActive
                                  ? "text-foreground"
                                  : "text-foreground/78 group-hover:text-foreground",
                              )}
                            >
                              {project.title}
                            </h3>
                            <p className="mt-0.5 text-xs text-muted-foreground">
                              {project.meta}
                            </p>
                          </div>
                        </div>

                        <div className="flex shrink-0 items-center gap-2">
                          <span className="font-mono text-xs tabular-nums text-muted-foreground">
                            {project.year}
                          </span>
                          <ArrowUpRight
                            className={cn(
                              "size-3.5 transition-[color,transform,opacity] duration-200 ease-out",
                              isActive
                                ? "translate-x-0.5 -translate-y-0.5 text-primary opacity-100"
                                : "text-muted-foreground/50 opacity-60 group-hover:opacity-100",
                            )}
                            strokeWidth={1.75}
                          />
                        </div>
                      </div>

                      {/* Mobile / tablet inline preview so touch devices see full visual work */}
                      <div className="flex flex-col gap-2.5 lg:hidden">
                        <ProjectMedia
                          project={project}
                          autoInteract
                          radiusClass="rounded-[18px]"
                          innerRadiusClass="rounded-[10px]"
                          insetPaddingClass="p-3"
                          sizes="100vw"
                          className="aspect-[16/10]"
                        />
                        <p className="text-sm leading-relaxed text-muted-foreground">
                          {project.blurb}
                        </p>
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>

      {/* Right: Sticky Live Preview Stage (Desktop) */}
      {activeProject && (
        <aside
          aria-label="Project preview"
          className="hidden lg:sticky lg:top-24 lg:block"
        >
          <Link
            href={`/portfolio/${activeProject.slug}`}
            className="squircle group flex flex-col gap-5 rounded-[28px] border border-border/80 bg-card p-3.5 shadow-xs transition-[border-color,box-shadow] duration-200 hover:border-foreground/25 hover:shadow-sm"
          >
            <ProjectMedia
              key={activeProject.slug}
              project={activeProject}
              playing
              radiusClass="rounded-[14px]"
              innerRadiusClass="rounded-[8px]"
              insetPaddingClass="p-4"
              sizes="660px"
              className="aspect-[16/10]"
            />

            <div className="flex flex-col gap-3 px-2.5 pb-2">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-xl font-semibold tracking-[-0.02em] text-foreground transition-colors duration-150 group-hover:text-primary">
                  {activeProject.title}
                </h3>
                <span className="font-mono text-xs tabular-nums text-muted-foreground">
                  {activeProject.year}
                </span>
              </div>

              <p className="text-sm leading-[1.68] text-muted-foreground">
                {activeProject.blurb}
              </p>

              <div className="mt-1 flex items-center justify-between gap-4 border-t border-border/65 pt-4">
                <dl className="flex flex-wrap gap-x-6 gap-y-1.5">
                  {activeProject.stats.slice(0, 3).map((stat) => (
                    <div key={stat.label} className="flex items-baseline gap-1.5">
                      <dt className="text-[11px] text-muted-foreground">
                        {stat.label}
                      </dt>
                      <dd className="text-xs font-medium text-foreground">
                        {stat.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <span className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-foreground transition-colors duration-150 group-hover:text-primary">
                  Case study
                  <ArrowUpRight
                    className="size-3.5 transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    strokeWidth={1.75}
                  />
                </span>
              </div>
            </div>
          </Link>
        </aside>
      )}
    </div>
  );
}
