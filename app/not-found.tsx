import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { SiteHeader } from "@/components/ui/site-header";
import { SiteFooter } from "@/components/ui/site-footer";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <section className="mx-auto flex min-h-[68vh] max-w-6xl flex-col items-start justify-center px-5 py-24 sm:px-8 lg:px-12">
        <p className="font-mono text-xs tabular-nums text-muted-foreground">
          404
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-foreground sm:text-4xl">
          Page not found
        </h1>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
          The page you&apos;re looking for doesn&apos;t exist or has moved.
        </p>
        <div className="mt-7 flex items-center gap-3">
          <Link
            href="/"
            className="squircle inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-[opacity,transform] duration-150 hover:opacity-90 active:scale-[0.96]"
          >
            <ArrowLeft className="size-4" strokeWidth={1.75} />
            Back home
          </Link>
          <Link
            href="/portfolio"
            className="squircle inline-flex items-center rounded-full border border-border bg-card px-5 py-2.5 text-sm font-medium text-foreground transition-[border-color,transform] duration-150 hover:border-foreground/30 active:scale-[0.96]"
          >
            Portfolio
          </Link>
        </div>
      </section>
      <SiteFooter variant="static" />
    </>
  );
}
