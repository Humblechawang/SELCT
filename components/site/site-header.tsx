"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { NAV_LINKS } from "@/lib/content";
import { Logo } from "./logo";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const close = () => mq.matches && setOpen(false);
    mq.addEventListener("change", close);
    return () => mq.removeEventListener("change", close);
  }, []);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-paper/85 pt-[env(safe-area-inset-top)] backdrop-blur-md">
        <div className="container-x flex h-[var(--header-h)] items-center justify-between">
          <a
            href="#top"
            aria-label="SELCT, back to top"
            className="flex items-center"
          >
            <Logo tone="black" priority className="w-[4.5rem] md:w-[5.25rem]" />
          </a>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-8 lg:flex"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-mute transition-colors hover:text-ink"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#early-access"
              className="hidden min-h-11 items-center rounded-full bg-ink px-5 text-sm font-medium text-paper transition-colors hover:bg-ink-2 sm:inline-flex"
            >
              Follow development
            </a>
            <button
              type="button"
              className="inline-flex size-12 items-center justify-center rounded-full border border-line text-ink lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
      </header>
      {open && <MobileNav onNavigate={() => setOpen(false)} />}
    </>
  );
}

function MobileNav({ onNavigate }: { onNavigate: () => void }) {
  return (
    <nav
      id="mobile-nav"
      aria-label="Mobile"
      className="fixed inset-x-0 bottom-0 top-[calc(var(--header-h)+env(safe-area-inset-top))] z-40 animate-in fade-in-0 slide-in-from-top-2 overflow-y-auto overscroll-contain bg-paper duration-200 lg:hidden"
    >
      <ul className="container-x flex flex-col py-2">
        {NAV_LINKS.map((link) => (
          <li key={link.href} className="border-b border-line">
            <a
              href={link.href}
              onClick={onNavigate}
              className="group flex min-h-16 items-center justify-between text-2xl font-medium tracking-tight active:text-mute"
            >
              {link.label}
              <ArrowUpRight
                aria-hidden="true"
                className="size-5 text-mute transition-transform group-active:translate-x-0.5 group-active:-translate-y-0.5"
              />
            </a>
          </li>
        ))}
        <li className="pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-6">
          <a
            href="#early-access"
            onClick={onNavigate}
            className="inline-flex min-h-14 w-full items-center justify-center rounded-full bg-ink px-6 text-base font-medium text-paper active:bg-ink-2"
          >
            Follow development
          </a>
          <p className="mt-4 text-center text-sm text-mute">
            SELCT is in development and not yet available.
          </p>
        </li>
      </ul>
    </nav>
  );
}
