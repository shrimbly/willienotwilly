"use client";

import { useEffect, useState } from "react";
import { Mail, X, Loader2, Check } from "lucide-react";

import { cn } from "@/lib/utils";

type SubscribeState = "idle" | "loading" | "success" | "error";

interface SubscribeButtonProps {
  className?: string;
  variant?: "compact" | "full";
}

export function SubscribeButton({
  className,
  variant = "compact",
}: SubscribeButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [state, setState] = useState<SubscribeState>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
        setState("idle");
        setErrorMessage("");
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;

    setState("loading");
    setErrorMessage("");

    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to subscribe");
      }

      setState("success");
      setEmail("");

      setTimeout(() => {
        setIsOpen(false);
        setState("idle");
      }, 1800);
    } catch (err) {
      setState("error");
      setErrorMessage(
        err instanceof Error ? err.message : "Something went wrong",
      );
    }
  }

  function handleClose() {
    setIsOpen(false);
    setState("idle");
    setEmail("");
    setErrorMessage("");
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className={cn(
          "inline-flex items-center gap-1.5 text-muted-foreground transition-colors duration-150 hover:text-foreground",
          className,
        )}
        aria-label="Subscribe to newsletter"
      >
        {variant === "compact" ? (
          <Mail className="size-4" strokeWidth={1.75} />
        ) : (
          <span>Subscribe</span>
        )}
      </button>

      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="subscribe-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 p-4 backdrop-blur-[6px]"
          onClick={handleClose}
        >
          <div
            className="squircle relative w-full max-w-sm rounded-[24px] border border-border/80 bg-card p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={handleClose}
              className="absolute right-4 top-4 inline-flex size-8 items-center justify-center rounded-full text-muted-foreground transition-[color,background-color,transform] duration-150 hover:bg-muted hover:text-foreground active:scale-[0.96]"
              aria-label="Close"
            >
              <X className="size-4" strokeWidth={1.75} />
            </button>

            <div className="mb-5 pr-8">
              <h2
                id="subscribe-dialog-title"
                className="text-lg font-semibold tracking-tight text-foreground"
              >
                Stay in the loop
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                Occasional notes when a new essay or project ships. No spam.
              </p>
            </div>

            {state === "success" ? (
              <div className="flex items-center gap-2.5 rounded-xl bg-muted/70 px-4 py-3.5 text-sm font-medium text-foreground">
                <Check className="size-4 text-primary" strokeWidth={2} />
                <span>You&apos;re subscribed.</span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3">
                <div>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@domain.com"
                    className={cn(
                      "w-full rounded-[12px] border bg-background px-3.5 py-2.5 text-sm text-foreground",
                      "placeholder:text-muted-foreground/60",
                      "transition-[border-color,box-shadow] duration-150 focus:border-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/20",
                      state === "error" ? "border-destructive" : "border-border",
                    )}
                    disabled={state === "loading"}
                    autoFocus
                  />
                  {state === "error" && errorMessage && (
                    <p className="mt-1.5 text-xs text-destructive">
                      {errorMessage}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={state === "loading" || !email.trim()}
                  className={cn(
                    "flex w-full items-center justify-center gap-2 rounded-[12px] bg-foreground px-4 py-2.5 text-sm font-medium text-background",
                    "transition-[opacity,transform] duration-150 ease-out hover:opacity-90 active:scale-[0.96]",
                    "disabled:cursor-not-allowed disabled:opacity-45",
                  )}
                >
                  {state === "loading" ? (
                    <>
                      <Loader2 className="size-4 animate-spin" />
                      <span>Subscribing…</span>
                    </>
                  ) : (
                    <span>Subscribe</span>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
