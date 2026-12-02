import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { SiteFooter } from "@/components/ui/site-footer";
import { SiteHeader } from "@/components/ui/site-header";
import { assetUrl } from "@/lib/asset-url";
import { getAllPosts } from "@/lib/mdx";
import { projects } from "@/lib/portfolio";
import { siteConfig } from "@/lib/site";

const FEATURED_SLUGS = ["reflct", "node-banana", "easy-peasy-ease", "try-galaxy"];

function getProjectPreview(slug: string) {
  const project = projects.find((p) => p.slug === slug);
  if (!project) return null;

  const posterMap: Record<string, string> = {
    "node-banana": "/images/portfolio/posters/banana.jpg",
    "easy-peasy-ease": "/images/portfolio/posters/ezpz.jpg",
  };

  const previewSrc =
    project.poster ?? project.image ?? posterMap[project.slug] ?? null;

  return { project, previewSrc };
}

export default function Home() {
  const posts = getAllPosts();
  const featured = FEATURED_SLUGS.map(getProjectPreview).filter(
    (item): item is NonNullable<typeof item> => item !== null,
  );

  return (
    <>
      <SiteHeader />

      <div className="mx-auto max-w-6xl px-5 pt-14 pb-8 sm:px-8 sm:pt-20 lg:px-12 lg:pt-24">
        {/* Intro */}
        <header className="max-w-3xl">
          <h1 className="text-4xl font-semibold leading-[1.06] tracking-[-0.03em] text-foreground sm:text-5xl lg:text-[56px]">
            {siteConfig.name}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-[1.68] text-muted-foreground sm:mt-6 sm:text-[18px]">
            {siteConfig.home.description}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href="/portfolio"
              className="squircle group inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-[opacity,transform] duration-150 ease-out hover:opacity-90 active:scale-[0.96]"
            >
              View portfolio
              <ArrowUpRight
                className="size-4 transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                strokeWidth={1.75}
              />
            </Link>
          </div>
        </header>

        {/* Writing */}
        <section aria-labelledby="writing-heading" className="mt-20 sm:mt-24">
          <div className="flex items-baseline justify-between border-b border-border/80 pb-3.5">
            <h2
              id="writing-heading"
              className="text-sm font-medium tracking-[-0.01em] text-foreground"
            >
              Writing
            </h2>
            <span className="font-mono text-xs tabular-nums text-muted-foreground">
              {String(posts.length).padStart(2, "0")}
            </span>
          </div>

          <ul className="divide-y divide-border/60">
            {posts.map((post) => (
              <li key={post.slug}>
                <Link
                  href={`/${post.slug}`}
                  className="group grid grid-cols-1 gap-1.5 py-6 transition-colors duration-150 sm:grid-cols-[140px_minmax(0,1fr)_auto] sm:items-baseline sm:gap-6 sm:py-7"
                >
                  <time className="font-mono text-xs tabular-nums text-muted-foreground">
                    {post.date}
                  </time>
                  <div className="min-w-0">
                    <h3 className="text-lg font-medium tracking-[-0.015em] text-foreground transition-colors duration-150 group-hover:text-primary sm:text-[19px]">
                      {post.title}
                    </h3>
                    {post.summary && (
                      <p className="mt-1.5 line-clamp-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                        {post.summary}
                      </p>
                    )}
                  </div>
                  <ArrowUpRight
                    className="hidden size-4 shrink-0 text-muted-foreground/60 transition-[color,transform] duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary sm:block"
                    strokeWidth={1.75}
                  />
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* Selected Work Preview */}
        <section
          aria-labelledby="selected-work-heading"
          className="mt-20 sm:mt-28"
        >
          <div className="flex items-baseline justify-between border-b border-border/80 pb-3.5">
            <h2
              id="selected-work-heading"
              className="text-sm font-medium tracking-[-0.01em] text-foreground"
            >
              Selected work
            </h2>
            <Link
              href="/portfolio"
              className="group inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors duration-150 hover:text-foreground"
            >
              All {projects.length} projects
              <ArrowUpRight
                className="size-3.5 transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                strokeWidth={1.75}
              />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map(({ project, previewSrc }) => (
              <Link
                key={project.slug}
                href={`/portfolio/${project.slug}`}
                className="group flex flex-col gap-3"
              >
                <div
                  className={
                    "squircle media-ring relative aspect-[4/3] w-full overflow-hidden rounded-[20px] transition-transform duration-300 ease-out group-hover:-translate-y-0.5 " +
                    project.placeholderClass
                  }
                >
                  {previewSrc ? (
                    <Image
                      src={assetUrl(previewSrc)}
                      alt={project.imageAlt ?? project.title}
                      fill
                      sizes="(min-width: 1024px) 260px, (min-width: 640px) 48vw, 100vw"
                      unoptimized
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  ) : null}
                </div>

                <div className="flex flex-col gap-0.5 px-0.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="text-[15px] font-medium tracking-[-0.01em] text-foreground transition-colors duration-150 group-hover:text-primary">
                      {project.title}
                    </h3>
                    <span className="font-mono text-[11px] tabular-nums text-muted-foreground">
                      {project.year}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {project.meta}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>

      <SiteFooter variant="static" />
    </>
  );
}
