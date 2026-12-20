import type { CSSProperties } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { siteConfig } from "@/lib/site";
import { HeroSchematic } from "./HeroSchematic";

function enterDelay(ms: number) {
  return { "--enter-delay": `${ms}ms` } as CSSProperties;
}

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative border-b border-line bg-paper"
    >
      <div className="shell pb-16 pt-7 sm:pb-20 sm:pt-10 lg:pb-24 lg:pt-12">
        {/* Dateline */}
       
        <div className="mt-11 grid grid-cols-12 gap-x-4 gap-y-12 sm:mt-14 sm:gap-x-6 lg:mt-16 lg:gap-x-10">
          <div className="col-span-12 flex flex-col lg:col-span-7">
            <h1
              id="hero-heading"
              className="hero-enter font-display text-[clamp(2.5rem,12.5vw,4.6rem)] font-semibold leading-[0.92] tracking-[-0.055em] text-ink lg:text-[clamp(4.7rem,8.2vw,7.35rem)]"
              style={enterDelay(70)}
            >
              Engineering
              <br />
              <span className="pr-[0.04em] font-serif text-[1.06em] font-normal italic tracking-[-0.025em]">
                ideas
              </span>{" "}
              into
              <br />
              products.
            </h1>

            <p
              className="hero-enter mt-7 max-w-[35rem] text-[1.0625rem] leading-[1.65] text-ink-muted sm:mt-8 lg:text-[1.125rem]"
              style={enterDelay(150)}
            >
              07Labs is an independent product company. We build thoughtfully
              engineered software that solves real-world problems — combining
              solid engineering, intelligent systems, and close attention to
              the people who use it.
            </p>

            <div
              className="hero-enter mt-8 flex flex-col gap-3 sm:flex-row sm:items-center lg:mt-9"
              style={enterDelay(230)}
            >
              <ButtonLink
                href="#products"
                icon={ArrowDown}
                iconHoverClassName="group-hover:translate-y-0.5"
              >
                Explore our products
              </ButtonLink>
              <ButtonLink href="#contact" variant="outline" icon={ArrowUpRight}>
                Get in touch
              </ButtonLink>
            </div>

            <div
              className="hero-enter mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-5 font-mono text-[10px] uppercase leading-none tracking-[0.16em] text-ink-muted sm:text-[11px] lg:mt-12"
              style={enterDelay(310)}
            >
              <span className="flex items-center gap-2 text-ink">
                <span aria-hidden="true" className="status-dot text-accent" />
                First products in development
              </span>
              <a
                href={siteConfig.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link group inline-flex items-center gap-1.5 transition-colors duration-200 hover:text-ink"
              >
                Follow on GitHub
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </div>

          <div className="col-span-12 flex items-center lg:col-span-5">
            <div className="mx-auto w-full max-w-[560px] lg:max-w-none">
              <HeroSchematic />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
