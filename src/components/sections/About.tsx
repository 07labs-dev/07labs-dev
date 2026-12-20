import { SectionMarker } from "@/components/ui/SectionMarker";
import { productCycle } from "@/lib/product-cycle";

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-line bg-paper py-20 sm:py-24 lg:py-32"
    >
      <div className="shell">
        <SectionMarker index="01" label="About" aside="Who we are" />

        <div className="mt-10 grid grid-cols-12 gap-x-4 gap-y-8 sm:gap-x-6 lg:mt-16 lg:gap-x-10">
          <div className="col-span-12 lg:col-span-6">
            <h2
              id="about-heading"
              className="reveal font-display text-[clamp(2.25rem,4.5vw,4.1rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-ink"
            >
              A product company built around{" "}
              <span className="pr-[0.03em] font-serif font-normal italic tracking-[-0.02em]">
                engineering discipline.
              </span>
            </h2>
          </div>

          <div className="reveal col-span-12 lg:col-span-5 lg:col-start-8">
            <p className="text-[1.0625rem] leading-[1.6] text-ink sm:text-[1.1875rem]">
              07Labs is an independent software company focused on turning
              well-defined problems into dependable products. We work across
              SaaS applications, developer tools, and AI-powered systems.
            </p>
            <p className="mt-5 text-[0.9875rem] leading-[1.7] text-ink-muted">
              We are an emerging company with a long-term view: discover the
              real problem first, design and build with discipline, validate
              before shipping, and keep improving after launch.
            </p>
          </div>
        </div>

        <div className="reveal mt-14 border-y border-line lg:mt-20">
          <ol className="grid grid-cols-1 gap-px bg-line sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7">
            {productCycle.map((phase) => (
              <li
                key={phase.index}
                className="bg-paper px-5 py-6 sm:px-6 sm:py-7 xl:px-5"
              >
                <p className="font-mono text-[11px] leading-none tracking-[0.16em] text-accent">
                  {phase.index}
                </p>
                <h3 className="mt-5 font-display text-[1.35rem] font-semibold leading-none tracking-[-0.03em] text-ink sm:text-[1.45rem] xl:text-[1.35rem]">
                  {phase.title}
                </h3>
                <p className="mt-2 font-serif text-[1.02rem] italic leading-[1.25] text-ink/80">
                  {phase.summary}
                </p>
                <p className="mt-3.5 text-[0.9rem] leading-[1.65] text-ink-muted">
                  {phase.description}
                </p>
              </li>
            ))}
            <li
              aria-hidden="true"
              className="hidden bg-paper px-5 py-6 sm:flex sm:flex-col sm:justify-between sm:px-6 sm:py-7 xl:hidden"
            >
              <p className="font-mono text-[10px] uppercase leading-none tracking-[0.16em] text-ink-muted">
                Continuous cycle
              </p>
              <p className="mt-8 font-display text-[1.2rem] font-semibold leading-[1.1] tracking-[-0.03em] text-ink-muted">
                Back to <span className="text-accent">01</span> —{" "}
                <span className="font-serif font-normal italic text-ink">
                  and around again.
                </span>
              </p>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
