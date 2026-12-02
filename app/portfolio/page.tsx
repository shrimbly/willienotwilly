import type { Metadata } from "next";

import { PortfolioGrid } from "@/components/portfolio-grid";
import { SiteFooter } from "@/components/ui/site-footer";
import { SiteHeader } from "@/components/ui/site-header";
import { projects } from "@/lib/portfolio";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Portfolio",
  description: siteConfig.portfolio.metadataDescription,
};

export default function PortfolioPage() {
  return (
    <>
      <SiteHeader />

      <section className="mx-auto max-w-6xl px-5 pt-14 pb-8 sm:px-8 sm:pt-20 lg:px-12 lg:pt-24">
        <div className="flex flex-col gap-12 sm:gap-16">
          <header className="flex flex-col gap-5">
            <h1 className="text-4xl font-semibold leading-[1.05] tracking-[-0.03em] text-foreground sm:text-5xl lg:text-[56px]">
              Selected work
            </h1>
            <p className="max-w-2xl text-base leading-[1.68] text-muted-foreground sm:text-[18px]">
              {siteConfig.portfolio.description}
            </p>
          </header>

          <PortfolioGrid projects={projects} />
        </div>
      </section>

      <SiteFooter variant="static" />
    </>
  );
}
