"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { FlaskConical } from "lucide-react";

import { DemoThumbnail } from "@/components/portfolio/demo-thumbnail";
import { assetUrl } from "@/lib/asset-url";
import type { Project } from "@/lib/portfolio";
import { cn } from "@/lib/utils";

interface ProjectMediaProps {
  project: Project;
  /** Controlled playback state (e.g., from parent hover or active stage). */
  playing?: boolean;
  /** Enable automatic hover / touch-viewport playback inside this media box. */
  autoInteract?: boolean;
  /** Rounded corners on the outer frame. */
  radiusClass?: string;
  /** Inner radius for inset screenshots/videos (concentric = outer - padding). */
  innerRadiusClass?: string;
  /** Padding around inset media. */
  insetPaddingClass?: string;
  /** Sizes attribute for Next/Image. */
  sizes?: string;
  /** Show subtle scale micro-motion on group-hover for static/non-demo media. */
  hoverZoom?: boolean;
  className?: string;
}

export function ProjectMedia({
  project,
  playing: controlledPlaying,
  autoInteract = false,
  radiusClass = "rounded-[24px] sm:rounded-[28px]",
  innerRadiusClass = "rounded-[12px] sm:rounded-[14px]",
  insetPaddingClass = "p-3 sm:p-4",
  sizes = "(min-width: 1024px) 560px, 100vw",
  hoverZoom = false,
  className,
}: ProjectMediaProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const [internalPlaying, setInternalPlaying] = useState(false);

  const isAnimated = Boolean(project.video || project.thumbnailDemo);
  const isPlaying =
    controlledPlaying !== undefined ? controlledPlaying : internalPlaying;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (isPlaying) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [isPlaying, project.slug]);

  const setPlay = useCallback(
    (on: boolean) => {
      if (controlledPlaying !== undefined) return;
      setInternalPlaying(on);
    },
    [controlledPlaying],
  );

  useEffect(() => {
    if (!autoInteract || !isAnimated || controlledPlaying !== undefined) return;
    const target = videoRef.current ?? frameRef.current;
    if (!target) return;
    if (
      typeof window === "undefined" ||
      window.matchMedia("(hover: hover)").matches
    ) {
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => setPlay(entry.isIntersecting),
      { threshold: 0.45 },
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, [autoInteract, isAnimated, controlledPlaying, setPlay]);

  const onMouseEnter =
    autoInteract && isAnimated && controlledPlaying === undefined
      ? () => {
          if (window.matchMedia("(hover: hover)").matches) setPlay(true);
        }
      : undefined;

  const onMouseLeave =
    autoInteract && isAnimated && controlledPlaying === undefined
      ? () => {
          if (window.matchMedia("(hover: hover)").matches) setPlay(false);
        }
      : undefined;

  return (
    <div
      ref={frameRef}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className={cn(
        "squircle media-ring relative isolate w-full overflow-hidden",
        radiusClass,
        project.inset
          ? "bg-[linear-gradient(145deg,#F1EEE8_0%,#FAF8F4_100%)]"
          : "bg-card",
        className,
      )}
      style={{
        WebkitMaskImage: "-webkit-radial-gradient(white, black)",
        maskImage: "radial-gradient(white, black)",
      }}
    >
      {!project.inset && (
        <div
          className={cn(
            "absolute inset-0 h-full w-full",
            project.placeholderClass,
          )}
          aria-hidden="true"
        />
      )}

      {project.thumbnailDemo ? (
        <DemoThumbnail
          id={project.thumbnailDemo}
          playing={isPlaying}
          backdropClass={project.thumbnailClass ?? ""}
          frameClass={project.placeholderClass}
        />
      ) : project.video ? (
        project.inset ? (
          <div
            className={cn(
              "absolute inset-0 flex items-center justify-center",
              insetPaddingClass,
            )}
          >
            <video
              key={project.video}
              ref={videoRef}
              className={cn(
                "media-ring block h-auto max-h-full w-auto max-w-full object-cover shadow-md",
                innerRadiusClass,
              )}
              src={assetUrl(project.video)}
              poster={project.poster ? assetUrl(project.poster) : undefined}
              width={project.imageWidth ?? 1600}
              height={project.imageHeight ?? 900}
              muted
              loop
              playsInline
              preload="metadata"
              aria-hidden="true"
            />
          </div>
        ) : (
          <video
            key={project.video}
            ref={videoRef}
            className={cn(
              "absolute inset-0 h-full w-full object-cover",
              hoverZoom &&
                "transition-transform duration-500 ease-out group-hover:scale-[1.02]",
            )}
            src={assetUrl(project.video)}
            poster={project.poster ? assetUrl(project.poster) : undefined}
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
          />
        )
      ) : project.image ? (
        project.inset ? (
          <div
            className={cn(
              "absolute inset-0 flex items-center justify-center",
              insetPaddingClass,
            )}
          >
            <Image
              src={assetUrl(project.image)}
              alt={project.imageAlt ?? project.title}
              width={project.imageWidth ?? 1600}
              height={project.imageHeight ?? 900}
              sizes={sizes}
              unoptimized
              className={cn(
                "media-ring h-auto max-h-full w-auto max-w-full object-contain shadow-md",
                innerRadiusClass,
                hoverZoom &&
                  "transition-transform duration-500 ease-out group-hover:scale-[1.015]",
              )}
            />
          </div>
        ) : (
          <Image
            src={assetUrl(project.image)}
            alt={project.imageAlt ?? project.title}
            fill
            sizes={sizes}
            unoptimized
            className={cn(
              "object-cover",
              hoverZoom &&
                "transition-transform duration-500 ease-out group-hover:scale-[1.02]",
            )}
          />
        )
      ) : null}

      {project.thumbnailBadge === "lab" && (
        <span className="pointer-events-none absolute left-3.5 top-3.5 z-10 inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-background/88 px-2.5 py-1 text-[11px] font-medium text-foreground shadow-xs backdrop-blur-md">
          <FlaskConical className="size-3 text-primary" strokeWidth={1.75} />
          Lab
        </span>
      )}
    </div>
  );
}
