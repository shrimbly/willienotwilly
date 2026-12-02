import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Plus } from "lucide-react";

import { SiteFooter } from "@/components/ui/site-footer";
import { SiteHeader } from "@/components/ui/site-header";
import { BlurFade } from "@/components/ui/blur-fade";
import { DemoSlot } from "@/components/portfolio/demo-slot";
import { HeroEmbed } from "@/components/portfolio/hero-embed";
import { assetUrl } from "@/lib/asset-url";
import { projects, getProjectBySlug } from "@/lib/portfolio";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project" };
  return {
    title: project.title,
    description: project.blurb,
  };
}

function CtaLink({
  href,
  className,
  children,
}: {
  href: string;
  className: string;
  children: React.ReactNode;
}) {
  return href.startsWith("/") ? (
    <Link href={href} className={className}>
      {children}
    </Link>
  ) : (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {children}
    </a>
  );
}

// From 640 to 767px the container is always 608px wide, so this caps the tall
// phone-shaped demo frames at 4/5 and keeps a whole tile inside a tablet window.
const TABLET_FRAME_CAP = "sm:max-md:max-h-[760px]";

/**
 * A link that shows on focus and jumps past a demo's controls. Until then it
 * sits just above the frame, where the frame's overflow clips it.
 */
function SkipDemo({ to, label }: { to: string; label: string }) {
  return (
    <a
      href={`#${to}`}
      className="absolute top-3 left-3 z-50 -translate-y-[calc(100%+1rem)] rounded-full bg-background px-3 py-1.5 text-sm text-foreground opacity-0 shadow-lg focus:translate-y-0 focus:opacity-100"
    >
      Skip demo: {label}
    </a>
  );
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const projectIndex = projects.findIndex((p) => p.slug === slug);
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const nextProject = projects[(projectIndex + 1) % projects.length];
  const externalReady = project.href && project.href !== "#";
  const isInternalHref = project.href.startsWith("/");
  const ctaLabel = project.ctaLabel ?? "Visit project";

  return (
    <>
      <SiteHeader />

      <section className="mx-auto max-w-6xl px-5 pt-10 pb-8 sm:px-8 sm:pt-14 lg:px-12 lg:pt-16">
        <div className="flex flex-col gap-12 sm:gap-16 lg:gap-20">
          <div>
            <Link
              href="/portfolio"
              className="group inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors duration-150 hover:text-foreground"
            >
              <ArrowLeft
                className="size-3.5 transition-transform duration-150 group-hover:-translate-x-0.5"
                strokeWidth={1.75}
              />
              Portfolio
            </Link>
          </div>

          <header className="flex flex-col gap-8">
            <div className="flex flex-col gap-5">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                <span className="capitalize">{project.category}</span>
                <span aria-hidden="true" className="text-border">
                  /
                </span>
                <span className="font-mono tabular-nums">{project.year}</span>
              </div>
              <h1 className="text-4xl font-semibold leading-[1.04] tracking-[-0.03em] text-foreground sm:text-5xl lg:text-[56px]">
                {project.title}
              </h1>
              <p className="max-w-2xl text-base leading-[1.68] text-muted-foreground sm:text-[18px]">
                {project.description}
              </p>
            </div>

            <div className="flex flex-col gap-6 border-y border-border/75 py-5 sm:flex-row sm:items-center sm:justify-between">
              <dl className="flex flex-wrap gap-x-10 gap-y-4">
                {project.stats.map((s) => (
                  <div key={s.label} className="flex flex-col gap-1">
                    <dt className="text-xs text-muted-foreground">{s.label}</dt>
                    <dd className="text-sm font-medium text-foreground sm:text-[15px]">
                      {s.value}
                    </dd>
                  </div>
                ))}
              </dl>

              {externalReady && (
                <CtaLink
                  href={project.href}
                  className="squircle group inline-flex w-full shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-[opacity,transform] duration-150 ease-out hover:opacity-90 active:scale-[0.96] sm:w-auto"
                >
                  {ctaLabel}
                  <ArrowUpRight
                    className="size-4 transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    strokeWidth={1.75}
                  />
                </CtaLink>
              )}
            </div>
          </header>

          <BlurFade delay={60} duration={650} yOffset={14}>
            <div className="flex flex-col gap-3">
              {project.inset && (project.heroImage || project.image) ? (
                <div className="squircle media-ring relative w-full overflow-hidden rounded-[28px] bg-[linear-gradient(145deg,#F1EEE8_0%,#FAF8F4_100%)] p-5 sm:rounded-[34px] sm:p-10">
                  <Image
                    src={assetUrl(project.heroImage ?? project.image!)}
                    alt={project.imageAlt ?? project.title}
                    width={project.imageWidth ?? 1600}
                    height={project.imageHeight ?? 900}
                    sizes="(min-width: 1024px) 1152px, 100vw"
                    unoptimized
                    className="media-ring block h-auto w-full rounded-[14px] shadow-md sm:rounded-[18px]"
                    priority
                  />
                </div>
              ) : project.heroDemo ? (
                <div
                  data-demo={project.heroDemo}
                  className={`squircle media-ring relative aspect-[var(--demo-aspect-mobile)] w-full overflow-hidden rounded-[28px] ${TABLET_FRAME_CAP} md:aspect-video sm:rounded-[34px] ${project.placeholderClass}`}
                  style={
                    {
                      ["--demo-aspect-mobile" as string]:
                        project.heroDemoMobileAspect ?? "16/9",
                    } as React.CSSProperties
                  }
                >
                  <SkipDemo to="highlights" label={project.title} />
                  <DemoSlot id={project.heroDemo} eager />
                </div>
              ) : (
                <div className="squircle media-ring relative aspect-video w-full overflow-hidden rounded-[28px] bg-card sm:rounded-[34px]">
                  <div
                    className={`absolute inset-0 h-full w-full ${project.placeholderClass}`}
                    aria-hidden="true"
                  />
                  {project.heroEmbed ? (
                    <HeroEmbed
                      src={project.heroEmbed}
                      title={`${project.title} — hero video`}
                    />
                  ) : project.heroVideo || project.video ? (
                    <video
                      className="absolute inset-0 h-full w-full object-cover"
                      src={assetUrl(project.heroVideo ?? project.video!)}
                      poster={
                        project.heroPoster
                          ? assetUrl(project.heroPoster)
                          : project.poster
                            ? assetUrl(project.poster)
                            : undefined
                      }
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      aria-hidden="true"
                    />
                  ) : project.heroImage || project.image ? (
                    <Image
                      src={assetUrl(project.heroImage ?? project.image!)}
                      alt={project.imageAlt ?? project.title}
                      fill
                      sizes="(min-width: 1024px) 1152px, 100vw"
                      unoptimized
                      className="object-cover"
                      priority
                    />
                  ) : null}
                </div>
              )}

              {project.heroCredit && (
                <p className="px-1 text-xs text-muted-foreground">
                  {project.heroCredit.prefix && (
                    <>{project.heroCredit.prefix} </>
                  )}
                  <a
                    href={project.heroCredit.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-foreground underline decoration-border underline-offset-4 transition-colors duration-150 hover:text-primary hover:decoration-primary"
                  >
                    {project.heroCredit.label}
                    <ArrowUpRight className="size-3" strokeWidth={1.75} />
                  </a>
                </p>
              )}
            </div>
          </BlurFade>

          {project.highlights.length > 0 && (
            <div
              id="highlights"
              tabIndex={-1}
              className="flex flex-col gap-16 outline-none sm:gap-24"
            >
              {project.highlights.map((h, i) => (
                <BlurFade key={h.title} delay={40} duration={650} yOffset={14}>
                  <div className="flex flex-col gap-5">
                    {h.demo ? (
                      <div
                        data-demo={h.demo}
                        className={`squircle media-ring relative aspect-[var(--demo-aspect-mobile)] w-full overflow-hidden rounded-[26px] ${TABLET_FRAME_CAP} md:aspect-[var(--demo-aspect)] sm:rounded-[30px] ${h.placeholderClass}`}
                        style={
                          {
                            ["--demo-aspect" as string]: h.aspect ?? "16/10",
                            ["--demo-aspect-mobile" as string]:
                              h.mobileAspect ?? h.aspect ?? "16/10",
                          } as React.CSSProperties
                        }
                      >
                        <SkipDemo to={`highlight-${i + 1}`} label={h.title} />
                        <DemoSlot id={h.demo} />
                      </div>
                    ) : h.phones && h.phones.length > 0 ? (
                      <div
                        className={`squircle media-ring relative w-full overflow-hidden rounded-[26px] sm:rounded-[30px] ${h.placeholderClass}`}
                      >
                        <div
                          className="grid grid-cols-3 gap-3 p-6 sm:gap-5 sm:p-8 sm:[grid-template-columns:var(--phone-cols)]"
                          style={
                            {
                              ["--phone-cols" as string]: `repeat(${h.phones.length}, minmax(0, 1fr))`,
                            } as React.CSSProperties
                          }
                        >
                          {h.phones.map((p, pidx) => (
                            <div
                              key={pidx}
                              className="squircle media-ring relative overflow-hidden rounded-[14px] bg-black/5 sm:rounded-[16px]"
                              style={{ aspectRatio: "9/19.5" }}
                            >
                              <Image
                                src={assetUrl(p.src)}
                                alt={p.alt ?? `${h.title} — ${pidx + 1}`}
                                fill
                                sizes="(min-width: 1024px) 180px, 30vw"
                                unoptimized
                                className="object-cover"
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                    ) : h.gallery && h.gallery.length > 0 ? (
                      <div
                        className={`squircle media-ring relative w-full overflow-hidden rounded-[26px] sm:rounded-[30px] ${h.placeholderClass}`}
                        style={{
                          aspectRatio: h.galleryAspect ?? h.aspect ?? "24/9",
                        }}
                      >
                        <div
                          className="absolute inset-0 grid"
                          style={
                            {
                              gridTemplateColumns: `repeat(${h.galleryCols ?? h.gallery.length}, minmax(0, 1fr))`,
                            } as React.CSSProperties
                          }
                        >
                          {h.gallery.map((g, gidx) => (
                            <div
                              key={gidx}
                              className="relative h-full w-full overflow-hidden"
                            >
                              <Image
                                src={assetUrl(g.src)}
                                alt={g.alt ?? `${h.title} — ${gidx + 1}`}
                                fill
                                sizes="(min-width: 1024px) 300px, 50vw"
                                unoptimized
                                className="object-cover"
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                    ) : h.logos && h.logos.length > 0 ? (
                      <div
                        className="squircle media-ring relative w-full overflow-hidden rounded-[26px] bg-white sm:rounded-[30px]"
                        style={{ aspectRatio: h.aspect ?? "16/9" }}
                      >
                        <div
                          className="absolute inset-0 grid grid-cols-2 sm:grid-cols-[var(--logo-cols)]"
                          style={
                            {
                              ["--logo-cols" as string]: `repeat(${h.logos.length}, minmax(0, 1fr))`,
                            } as React.CSSProperties
                          }
                        >
                          {h.logos.map((logo, lidx) => {
                            const isLastInRowMobile =
                              h.logos!.length % 2 === 1 &&
                              lidx === h.logos!.length - 1;
                            const lastRowStartMobile =
                              h.logos!.length -
                              (h.logos!.length % 2 === 1 ? 1 : 2);
                            const showMobileBorder = lidx < lastRowStartMobile;
                            const showDesktopBorder =
                              lidx < h.logos!.length - 1;
                            return (
                              <div
                                key={lidx}
                                className={
                                  "flex flex-col items-center justify-center gap-3 p-8 sm:gap-4 sm:p-12 " +
                                  (showDesktopBorder
                                    ? "sm:border-r sm:border-neutral-200 "
                                    : "") +
                                  (showMobileBorder
                                    ? "border-b border-neutral-200 sm:border-b-0 "
                                    : "") +
                                  (isLastInRowMobile
                                    ? "col-span-2 sm:col-span-1"
                                    : "")
                                }
                              >
                                {logo.kind === "more" ? (
                                  <span
                                    className={`flex items-center justify-center text-neutral-400 ${logo.sizeClass ?? "h-12"}`}
                                  >
                                    <Plus
                                      className="h-full w-auto"
                                      strokeWidth={1.5}
                                    />
                                  </span>
                                ) : (
                                  logo.src && (
                                    <Image
                                      src={assetUrl(logo.src)}
                                      alt={logo.alt}
                                      width={160}
                                      height={80}
                                      className={`max-w-[80%] ${logo.sizeClass ?? "h-12 w-auto"}`}
                                    />
                                  )
                                )}
                                <span className="font-mono text-[11px] uppercase tracking-widest text-neutral-500">
                                  {logo.alt}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    ) : h.media && h.media.length > 0 ? (
                      <div
                        className="grid grid-cols-1 gap-4 sm:grid-cols-[var(--media-cols)] sm:gap-6"
                        style={
                          {
                            ["--media-cols" as string]: h.media
                              .map((m) => {
                                const [w, hh] = m.aspect.split("/").map(Number);
                                return `${w / hh}fr`;
                              })
                              .join(" "),
                          } as React.CSSProperties
                        }
                      >
                        {h.media.map((m, idx) => (
                          <div
                            key={idx}
                            className="squircle media-ring relative w-full overflow-hidden rounded-[22px] bg-card sm:rounded-[26px]"
                            style={{ aspectRatio: m.aspect }}
                          >
                            <div
                              className={`absolute inset-0 h-full w-full ${h.placeholderClass}`}
                              aria-hidden="true"
                            />
                            <video
                              className="absolute inset-0 h-full w-full object-cover"
                              src={assetUrl(m.src)}
                              autoPlay
                              muted
                              loop
                              playsInline
                              preload="metadata"
                              aria-label={m.alt ?? h.title}
                            />
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div
                        className={
                          "squircle media-ring relative w-full overflow-hidden rounded-[26px] sm:rounded-[30px] " +
                          (h.inset
                            ? "bg-[linear-gradient(145deg,#F1EEE8_0%,#FAF8F4_100%)]"
                            : "bg-card")
                        }
                        style={{
                          aspectRatio: h.inset
                            ? undefined
                            : (h.aspect ?? "16/10"),
                        }}
                      >
                        {!h.inset && (
                          <div
                            className={`absolute inset-0 h-full w-full ${h.placeholderClass}`}
                            aria-hidden="true"
                          />
                        )}
                        {h.video ? (
                          <video
                            className="absolute inset-0 h-full w-full object-cover"
                            src={assetUrl(h.video)}
                            poster={h.poster ? assetUrl(h.poster) : undefined}
                            autoPlay
                            muted
                            loop
                            playsInline
                            preload="metadata"
                            aria-label={h.imageAlt ?? h.title}
                          />
                        ) : h.image ? (
                          h.inset ? (
                            <div className="flex w-full items-center justify-center p-6 sm:p-12">
                              <div
                                className={
                                  "media-ring relative w-full overflow-hidden rounded-[14px] shadow-md sm:rounded-[18px] " +
                                  (h.maxWidthClass ?? "")
                                }
                                style={{ aspectRatio: h.aspect ?? "16/10" }}
                              >
                                <Image
                                  src={assetUrl(h.image)}
                                  alt={h.imageAlt ?? h.title}
                                  fill
                                  sizes="(min-width: 1024px) 960px, 100vw"
                                  unoptimized
                                  className="object-contain"
                                />
                              </div>
                            </div>
                          ) : (
                            <Image
                              src={assetUrl(h.image)}
                              alt={h.imageAlt ?? h.title}
                              fill
                              sizes="(min-width: 1024px) 960px, 100vw"
                              unoptimized
                              className="object-cover"
                            />
                          )
                        ) : null}
                      </div>
                    )}

                    <div
                      id={`highlight-${i + 1}`}
                      tabIndex={-1}
                      className="flex flex-col gap-2 px-1 outline-none md:flex-row md:items-baseline md:justify-between md:gap-12"
                    >
                      <div className="flex items-baseline gap-3.5">
                        <span className="font-mono text-xs tabular-nums text-muted-foreground">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <h2 className="text-lg font-medium tracking-[-0.015em] text-foreground sm:text-xl">
                          {h.title}
                        </h2>
                      </div>
                      <p className="max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                        {h.caption}
                      </p>
                    </div>
                  </div>
                </BlurFade>
              ))}
            </div>
          )}

          {/* Bottom CTA + Next Project */}
          <div className="flex flex-col gap-8 border-t border-border/75 pt-10">
            {externalReady && (
              <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-col gap-0.5">
                  <span className="text-xs text-muted-foreground">
                    {isInternalHref ? "Read more" : "Explore live"}
                  </span>
                  <p className="text-lg font-medium tracking-[-0.015em] text-foreground">
                    {project.title}
                  </p>
                </div>
                <CtaLink
                  href={project.href}
                  className="squircle group inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-medium text-foreground transition-[border-color,background-color,color,transform] duration-150 ease-out hover:border-foreground hover:bg-foreground hover:text-background active:scale-[0.96]"
                >
                  {ctaLabel}
                  <ArrowUpRight
                    className="size-4 transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    strokeWidth={1.75}
                  />
                </CtaLink>
              </div>
            )}

            {nextProject && (
              <Link
                href={`/portfolio/${nextProject.slug}`}
                className="squircle group flex items-center justify-between gap-6 rounded-[22px] border border-border/75 bg-card px-6 py-5 transition-[border-color,background-color,transform] duration-200 ease-out hover:border-foreground/30 hover:bg-card/80 active:scale-[0.99] sm:px-8 sm:py-6"
              >
                <div className="flex flex-col gap-1">
                  <span className="text-xs text-muted-foreground">
                    Next project
                  </span>
                  <span className="text-lg font-medium tracking-[-0.015em] text-foreground transition-colors duration-150 group-hover:text-primary sm:text-xl">
                    {nextProject.title}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {nextProject.year} · {nextProject.meta}
                  </span>
                </div>
                <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-border/80 bg-background text-foreground transition-[border-color,background-color,color,transform] duration-200 ease-out group-hover:translate-x-0.5 group-hover:border-foreground group-hover:bg-foreground group-hover:text-background">
                  <ArrowRight className="size-4" strokeWidth={1.75} />
                </span>
              </Link>
            )}
          </div>
        </div>
      </section>

      <SiteFooter variant="static" />
    </>
  );
}
