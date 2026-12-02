import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { BlurFade } from "@/components/ui/blur-fade";
import {
  agencyRecognition,
  awardGroups,
  awardsFootnote,
} from "@/lib/awards";

const PINNACLE_RANKS = new Set([
  "Black Pencil",
  "Yellow Pencil",
  "Gold Lion",
  "Grand Prix",
  "Best in Show",
  "Gold Pencil",
]);

const RECOGNITION_HIGHLIGHTS = [
  { value: "7×", label: "Digital Agency of the Year" },
  { value: "D&AD", label: "Black & Yellow Pencil" },
  { value: "3×", label: "Grand Prix · Spikes & MAD STARS" },
];

export function AwardsView() {
  return (
    <div className="flex flex-col gap-16 sm:gap-20">
      <BlurFade delay={40} duration={550} yOffset={10}>
        <section className="squircle rounded-[24px] border border-border/75 bg-card p-7 sm:rounded-[28px] sm:p-10">
          <p className="text-xs font-medium text-primary">
            {agencyRecognition.title}
          </p>
          <p className="mt-3 max-w-3xl text-base leading-[1.68] text-foreground sm:text-lg">
            {agencyRecognition.description}
          </p>

          <dl className="mt-8 grid grid-cols-1 gap-6 border-t border-border/60 pt-6 sm:grid-cols-3">
            {RECOGNITION_HIGHLIGHTS.map((item) => (
              <div key={item.label} className="flex flex-col gap-1">
                <dt className="font-mono text-xl font-medium tabular-nums tracking-tight text-foreground sm:text-2xl">
                  {item.value}
                </dt>
                <dd className="text-xs text-muted-foreground sm:text-sm">
                  {item.label}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      </BlurFade>

      <div className="flex flex-col gap-20 sm:gap-24">
        {awardGroups.map((group, gidx) => (
          <BlurFade
            key={group.title}
            delay={80 + gidx * 50}
            duration={550}
            yOffset={10}
          >
            <section className="flex flex-col gap-6 sm:gap-8">
              <div className="flex items-baseline justify-between gap-6">
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-xs tabular-nums text-muted-foreground">
                    {String(gidx + 1).padStart(2, "0")}
                  </span>
                  <h2 className="text-xl font-medium tracking-[-0.02em] text-foreground sm:text-2xl">
                    {group.title}
                  </h2>
                </div>
                {group.projectSlug && (
                  <Link
                    href={`/portfolio/${group.projectSlug}`}
                    className="group inline-flex shrink-0 items-center gap-1 text-sm text-muted-foreground transition-colors duration-150 hover:text-foreground"
                  >
                    Case study
                    <ArrowUpRight
                      className="size-3.5 transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      strokeWidth={1.75}
                    />
                  </Link>
                )}
              </div>

              <div className="flex flex-col divide-y divide-border/55 border-y border-border/70">
                {group.awards.map((award, aidx) => {
                  const isPinnacle = PINNACLE_RANKS.has(award.rank);
                  return (
                    <div
                      key={`${group.title}-${aidx}`}
                      className="flex flex-col gap-1 px-2 py-3.5 transition-colors duration-150 hover:bg-foreground/[0.02] sm:grid sm:grid-cols-[3.5rem_minmax(9rem,12rem)_1fr_minmax(0,18rem)] sm:items-baseline sm:gap-6 sm:py-4"
                    >
                      <span className="font-mono text-xs tabular-nums text-muted-foreground">
                        {award.year}
                      </span>
                      <span className="text-sm font-medium text-foreground">
                        {award.show}
                      </span>
                      <span className="flex items-center gap-2 text-sm text-foreground">
                        {isPinnacle && (
                          <span
                            aria-hidden="true"
                            className="size-1.5 shrink-0 rounded-full bg-primary"
                          />
                        )}
                        <span className={isPinnacle ? "font-medium" : ""}>
                          {award.rank}
                        </span>
                        {award.count && award.count > 1 && (
                          <span className="font-mono text-xs tabular-nums text-muted-foreground">
                            ×{award.count}
                          </span>
                        )}
                      </span>
                      <span className="text-sm text-muted-foreground sm:text-right">
                        {award.category ?? ""}
                      </span>
                    </div>
                  );
                })}
              </div>
            </section>
          </BlurFade>
        ))}
      </div>

      <p className="max-w-2xl border-t border-border/60 pt-8 text-sm leading-relaxed text-muted-foreground">
        {awardsFootnote}
      </p>
    </div>
  );
}
