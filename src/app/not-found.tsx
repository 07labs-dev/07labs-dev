import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SectionMarker } from "@/components/ui/SectionMarker";

export const metadata: Metadata = {
  title: "Page not found",
  description:
    "The page you are looking for is not here. Return to the 07Labs homepage.",
  alternates: { canonical: null },
  openGraph: null,
  twitter: null,
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="bg-paper py-20 sm:py-28 lg:py-36">
      <div className="shell">
        <SectionMarker index="404" label="Not found" aside="Off the map" />

        <div className="mt-10 max-w-[46rem] lg:mt-16">
          <h1 className="font-display text-[clamp(2.5rem,6.2vw,5.5rem)] font-semibold leading-[0.94] tracking-[-0.05em] text-ink">
            This page isn&rsquo;t{" "}
            <span className="pr-[0.03em] font-serif font-normal italic tracking-[-0.02em]">
              here.
            </span>
          </h1>
          <p className="mt-6 max-w-[32rem] text-[1.0625rem] leading-[1.65] text-ink-muted sm:text-[1.125rem]">
            The address may be mistyped, or the page may have moved. Head back
            to the homepage to explore 07Labs.
          </p>
          <div className="mt-8">
            <ButtonLink href="/" icon={ArrowRight}>
              Back to home
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
