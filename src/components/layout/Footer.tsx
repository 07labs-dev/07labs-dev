import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { Wordmark } from "@/components/ui/Wordmark";
import { navigation, siteConfig } from "@/lib/site";
import { FooterWordmark } from "./FooterWordmark";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="on-dark overflow-x-clip bg-night text-night-ink">
      <div className="shell pt-16 sm:pt-20 lg:pt-24">
        <div className="grid grid-cols-12 gap-x-4 gap-y-10 border-b border-night-line pb-12 sm:gap-x-6 lg:gap-x-10 lg:pb-16">
          <div className="col-span-12 lg:col-span-5">
            <Link
              href="/#top"
              aria-label="07Labs — back to top"
              className="inline-block text-[1.85rem] leading-none text-night-ink"
            >
              <Wordmark markClassName="bg-accent-bright" />
            </Link>
            <p className="mt-5 max-w-[23rem] text-[0.95rem] leading-[1.65] text-night-muted">
              {siteConfig.description}
            </p>
            <p className="mt-6 flex items-center gap-2.5 font-mono text-[10px] uppercase leading-none tracking-[0.16em] text-night-muted">
              <span aria-hidden="true" className="status-dot text-accent-bright" />
              First products in development
            </p>
          </div>

          <nav
            aria-label="Footer"
            className="col-span-5 sm:col-span-3 lg:col-span-2 lg:col-start-7"
          >
            <h2 className="font-mono text-[10px] font-normal uppercase leading-none tracking-[0.18em] text-night-muted">
              Index
            </h2>
            <ul className="mt-5 space-y-3.5 text-sm">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-link text-night-ink/85 transition-colors hover:text-night-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="col-span-7 sm:col-span-6 lg:col-span-3 lg:col-start-10">
            <h2 className="font-mono text-[10px] font-normal uppercase leading-none tracking-[0.18em] text-night-muted">
              Connect
            </h2>
            <ul className="mt-5 space-y-3.5 text-sm">
              <li>
                <a
                  href={siteConfig.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link group inline-flex items-center gap-1.5 whitespace-nowrap text-night-ink/85 transition-colors hover:text-night-ink"
                >
                  <span className="sm:hidden">GitHub</span>
                  <span className="hidden sm:inline">{siteConfig.githubLabel}</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.url}
                  className="text-link text-night-ink/85 transition-colors hover:text-night-ink"
                >
                  {siteConfig.domain}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 py-6 font-mono text-[10px] uppercase leading-none tracking-[0.16em] text-night-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} 07Labs. All rights reserved.
          </p>
          <Link
            href="/#top"
            className="group inline-flex items-center gap-2 self-start text-night-ink transition-colors hover:text-accent-bright sm:self-auto"
          >
            Back to top
            <ArrowUp
              aria-hidden="true"
              className="size-3.5 transition-transform duration-200 group-hover:-translate-y-0.5"
            />
          </Link>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="select-none overflow-x-clip border-t border-night-line bg-paper-deep text-black"
      >
        <div className="shell">
          <FooterWordmark />
        </div>
      </div>
    </footer>
  );
}
