import { SectionMarker } from "@/components/ui/SectionMarker";

const principles = [
  {
    step: "01",
    lead: "Built with",
    emphasis: "purpose.",
    description:
      "Every product starts with a real problem and a clear reason to exist. If it doesn't make something meaningfully better, it doesn't get built.",
  },
  {
    step: "02",
    lead: "Designed for",
    emphasis: "people.",
    description:
      "Complexity stays in the system, not in the interface. We design software that feels obvious from the first interaction.",
  },
  {
    step: "03",
    lead: "Engineered to",
    emphasis: "scale.",
    description:
      "Simple foundations, deliberate trade-offs, and code we're not afraid to change — so products can grow without breaking.",
  },
  {
    step: "04",
    lead: "Always",
    emphasis: "experimenting.",
    description:
      "We ship, measure, learn, and refine. Experimentation isn't a phase; it's how good products stay good.",
  },
] as const;

export function Philosophy() {
  return (
    <section
      id="philosophy"
      aria-labelledby="philosophy-heading"
      className="border-b border-line bg-paper py-20 sm:py-24 lg:py-32"
    >
      <div className="shell">
        <SectionMarker index="03" label="Philosophy" aside="How we build" />

        <div className="mt-10 grid grid-cols-12 gap-x-4 gap-y-12 sm:gap-x-6 lg:mt-16 lg:gap-x-10">
          <div className="col-span-12 lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <h2
                id="philosophy-heading"
                className="reveal font-display text-[clamp(2.25rem,4.5vw,4.1rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-ink"
              >
                Principles we{" "}
                <span className="pr-[0.03em] font-serif font-normal italic tracking-[-0.02em]">
                  ship by.
                </span>
              </h2>
              <p className="reveal mt-6 max-w-[24rem] text-[1.0625rem] leading-[1.65] text-ink-muted sm:text-[1.125rem]">
                Good products come from consistent decisions. These are the four
                we return to at every stage of building 07Labs.
              </p>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-6 lg:col-start-7">
            <ol className="border-t border-line">
              {principles.map((principle) => (
                <li
                  key={principle.step}
                  className="reveal border-b border-line py-7 sm:py-9"
                >
                  <article className="grid grid-cols-12 gap-x-4 gap-y-3">
                    <p className="col-span-2 pt-1.5 font-mono text-[11px] leading-none tracking-[0.16em] text-accent sm:col-span-1">
                      {principle.step}
                    </p>
                    <div className="col-span-10 sm:col-span-11">
                      <h3 className="font-display text-[clamp(1.85rem,3.1vw,2.8rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-ink">
                        {principle.lead}{" "}
                        <span className="pr-[0.03em] font-serif font-normal italic tracking-[-0.015em]">
                          {principle.emphasis}
                        </span>
                      </h3>
                      <p className="mt-3 max-w-[31rem] text-[0.95rem] leading-[1.65] text-ink-muted sm:text-base">
                        {principle.description}
                      </p>
                    </div>
                  </article>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
