"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/", label: "Writing" },
  { href: "/portfolio", label: "Portfolio" },
];

export function SiteHeader({ className }: { className?: string }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) => {
    if (href === "/") {
      return (
        pathname === "/" ||
        (!pathname.startsWith("/portfolio") && !pathname.startsWith("/lab"))
      );
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full transition-[background-color,border-color] duration-200 ease-out",
        scrolled
          ? "border-b border-border/70 bg-background/88 backdrop-blur-md"
          : "border-b border-transparent bg-background/70 backdrop-blur-sm",
        className,
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
        <Link
          href="/"
          className="group inline-flex items-center gap-2.5 text-[15px] font-medium tracking-[-0.015em] text-foreground transition-colors duration-150 hover:text-primary"
        >
          <span
            aria-hidden="true"
            className="size-1.5 rounded-full bg-primary transition-transform duration-200 ease-out group-hover:scale-125"
          />
          <span>{siteConfig.name}</span>
        </Link>

        <nav aria-label="Primary" className="flex items-center gap-1 sm:gap-1.5">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "rounded-full px-3 py-1.5 text-sm transition-[color,background-color,transform] duration-150 ease-out active:scale-[0.96]",
                  active
                    ? "bg-foreground/[0.06] font-medium text-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
