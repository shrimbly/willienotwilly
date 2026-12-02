import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { siteConfig } from "@/lib/site";

interface SiteFooterProps {
  variant?: "fixed" | "static";
}

export function SiteFooter({ variant = "static" }: SiteFooterProps) {
  const isFixed = variant === "fixed";

  return (
    <footer
      className={
        isFixed
          ? "fixed bottom-0 left-0 right-0 z-40 border-t border-border/60 bg-background/92 backdrop-blur-md"
          : "mt-24 border-t border-border/70 bg-background"
      }
    >
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-12 lg:px-12">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex flex-col gap-1.5">
            <p className="text-sm font-medium tracking-[-0.01em] text-foreground">
              {siteConfig.name}
            </p>
            <p className="font-mono text-xs tabular-nums text-muted-foreground">
              {siteConfig.location}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 text-sm text-muted-foreground">
            <Link
              href="/"
              className="transition-colors duration-150 hover:text-foreground"
            >
              Writing
            </Link>
            <Link
              href="/portfolio"
              className="transition-colors duration-150 hover:text-foreground"
            >
              Portfolio
            </Link>
            <a
              href={siteConfig.links.x}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition-colors duration-150 hover:text-foreground"
            >
              X
              <ArrowUpRight className="size-3 opacity-60" strokeWidth={1.75} />
            </a>
            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition-colors duration-150 hover:text-foreground"
            >
              GitHub
              <ArrowUpRight className="size-3 opacity-60" strokeWidth={1.75} />
            </a>
            <a
              href={siteConfig.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition-colors duration-150 hover:text-foreground"
            >
              LinkedIn
              <ArrowUpRight className="size-3 opacity-60" strokeWidth={1.75} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
