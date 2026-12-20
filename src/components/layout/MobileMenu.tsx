"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Wordmark } from "@/components/ui/Wordmark";
import { siteConfig, type NavLink } from "@/lib/site";

type MobileMenuProps = {
  links: readonly NavLink[];
};

/** Returns the section id when a link points to a section on this page. */
function getSamePageTarget(href: string): string | null {
  if (!href.startsWith("/#")) return null;
  if (window.location.pathname !== "/") return null;
  const target = href.slice(2);
  return target.length > 0 ? target : null;
}

export function MobileMenu({ links }: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pendingTarget = useRef<string | null>(null);

  // Keep the native dialog in sync with React state and scroll after closing.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      if (!dialog.open) dialog.showModal();
      return;
    }

    if (dialog.open) dialog.close();

    const target = pendingTarget.current;
    if (!target) return;
    pendingTarget.current = null;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const frame = window.requestAnimationFrame(() => {
      document.getElementById(target)?.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "start",
      });
      window.history.replaceState(null, "", `/#${target}`);
    });

    return () => window.cancelAnimationFrame(frame);
  }, [open]);

  // Native close (Escape key, form method="dialog") should reset state.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const handleClose = () => setOpen(false);
    dialog.addEventListener("close", handleClose);
    return () => dialog.removeEventListener("close", handleClose);
  }, []);

  // Never leave the modal open when the layout switches to desktop nav.
  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)");
    const handleChange = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };
    query.addEventListener("change", handleChange);
    return () => query.removeEventListener("change", handleChange);
  }, []);

  function handleLinkClick(
    event: MouseEvent<HTMLAnchorElement>,
    href: string,
  ) {
    const target = getSamePageTarget(href);

    // Cross-page links (for example on the 404 page) navigate normally.
    if (!target) {
      setOpen(false);
      return;
    }

    event.preventDefault();
    pendingTarget.current = target;
    setOpen(false);
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls="mobile-menu"
        className="inline-flex h-11 items-center gap-2 border border-ink/20 px-3.5 text-[0.8125rem] font-medium tracking-[-0.005em] text-ink transition-colors duration-200 hover:border-ink hover:bg-ink hover:text-paper lg:hidden"
      >
        Menu
        <Menu aria-hidden="true" className="size-4" />
      </button>

      <dialog
        ref={dialogRef}
        id="mobile-menu"
        aria-label="Site navigation"
        className="mobile-menu lg:hidden"
      >
        <div className="flex min-h-dvh flex-col">
          <div className="shell sticky top-0 z-10 flex h-16 shrink-0 items-center justify-between border-b border-line bg-paper">
            <Link
              href="/#top"
              aria-label="07Labs — home"
              onClick={(event) => handleLinkClick(event, "/#top")}
              className="inline-flex min-h-11 items-center py-1.5 text-[1.55rem] leading-none text-ink"
            >
              <Wordmark />
            </Link>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="inline-flex size-11 items-center justify-center border border-ink/20 text-ink transition-colors duration-200 hover:border-ink hover:bg-ink hover:text-paper"
            >
              <X aria-hidden="true" className="size-5" />
            </button>
          </div>

          <div className="shell flex flex-1 flex-col justify-between gap-10 py-8">
            <nav aria-label="Mobile">
              <ul className="border-t border-line">
                {links.map((item, index) => (
                  <li key={item.href} className="border-b border-line">
                    <Link
                      href={item.href}
                      onClick={(event) => handleLinkClick(event, item.href)}
                      className="group flex items-baseline justify-between gap-4 py-5"
                    >
                      <span className="font-display text-[2.1rem] font-semibold leading-none tracking-[-0.045em] text-ink transition-[color,transform] duration-200 group-hover:translate-x-1 group-hover:text-accent">
                        {item.label}
                      </span>
                      <span className="font-mono text-[10px] leading-none tracking-[0.16em] text-ink-muted">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="space-y-5">
              <ButtonLink
                href="/#contact"
                icon={ArrowUpRight}
                onClick={(event) => handleLinkClick(event, "/#contact")}
                className="w-full"
              >
                Get in touch
              </ButtonLink>

              <div className="flex items-center justify-between gap-4 font-mono text-[10px] uppercase leading-none tracking-[0.16em] text-ink-muted">
                <a
                  href={siteConfig.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link group -my-3 inline-flex min-h-11 items-center gap-1.5 transition-colors hover:text-ink"
                >
                  GitHub
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
                <span>{siteConfig.domain}</span>
              </div>
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
