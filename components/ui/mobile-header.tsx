"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";

import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

type Anchor = {
  href: string;
  label: string;
  level: number;
};

interface MobileHeaderProps {
  anchors: Anchor[];
}

export function MobileHeader({ anchors }: MobileHeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const lastScrollY = useRef(0);

  useEffect(() => {
    function handleScroll() {
      const currentScrollY = window.scrollY;
      const scrollingDown = currentScrollY > lastScrollY.current;
      const scrollDelta = Math.abs(currentScrollY - lastScrollY.current);

      if (scrollDelta > 5) {
        if (!scrollingDown || currentScrollY < 100) {
          setIsVisible(true);
        } else if (scrollingDown && currentScrollY > 100) {
          setIsVisible(false);
          setIsOpen(false);
        }
        lastScrollY.current = currentScrollY;
      }

      setIsScrolled(currentScrollY > 16);
    }

    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 lg:hidden",
        "transition-[transform,background-color,border-color] duration-200 ease-out",
        isVisible ? "translate-y-0" : "-translate-y-full",
        isScrolled
          ? "border-b border-border/70 bg-background/92 backdrop-blur-md"
          : "border-b border-transparent bg-background/80 backdrop-blur-sm",
      )}
    >
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex h-14 items-center justify-between gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[15px] font-medium tracking-[-0.015em] text-foreground transition-colors duration-150 hover:text-primary"
          >
            <span aria-hidden="true" className="size-1.5 rounded-full bg-primary" />
            <span>{siteConfig.name}</span>
          </Link>

          <div className="flex items-center gap-2">
            <Link
              href="/portfolio"
              className="rounded-full px-2.5 py-1 text-xs font-medium text-muted-foreground transition-colors duration-150 hover:text-foreground"
            >
              Portfolio
            </Link>

            {anchors.length > 0 && (
              <div className="relative" ref={dropdownRef}>
                <button
                  type="button"
                  onClick={() => setIsOpen(!isOpen)}
                  className={cn(
                    "flex items-center gap-1 rounded-full border border-border/80 bg-card px-3 py-1.5 text-xs font-medium transition-[color,background-color,transform] duration-150 active:scale-[0.96]",
                    isOpen
                      ? "border-foreground/30 text-foreground"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                  aria-expanded={isOpen}
                  aria-haspopup="true"
                >
                  <span>Sections</span>
                  <ChevronDown
                    className={cn(
                      "size-3.5 transition-transform duration-150",
                      isOpen && "rotate-180",
                    )}
                    strokeWidth={1.75}
                  />
                </button>

                <div
                  className={cn(
                    "squircle absolute right-0 top-full mt-2 w-64 origin-top-right",
                    "rounded-[18px] border border-border/80 bg-popover/96 shadow-lg backdrop-blur-md",
                    "transition-[opacity,transform] duration-150 ease-out",
                    isOpen
                      ? "translate-y-0 scale-100 opacity-100"
                      : "pointer-events-none -translate-y-1.5 scale-[0.97] opacity-0",
                  )}
                >
                  <nav className="max-h-[60vh] overflow-y-auto p-1.5">
                    {anchors.map((item) => (
                      <a
                        key={item.href}
                        href={item.href}
                        onClick={() => setIsOpen(false)}
                        className={cn(
                          "block rounded-[10px] px-3 py-2 text-sm text-muted-foreground transition-colors duration-150 hover:bg-muted/70 hover:text-foreground",
                          item.level === 3 && "pl-6 text-[13px]",
                          item.level === 4 && "pl-9 text-[12px]",
                        )}
                      >
                        {item.label}
                      </a>
                    ))}
                  </nav>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
