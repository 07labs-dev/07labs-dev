const focusAreas = [
  "Product engineering",
  "SaaS applications",
  "Developer tools",
  "Applied AI",
] as const;

export function CapabilitiesStrip() {
  return (
    <section aria-label="Areas of focus" className="border-b border-line bg-sun">
      <div className="shell flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
        <p className="shrink-0 font-mono text-[10px] uppercase leading-none tracking-[0.18em] text-ink-muted">
          What we build
        </p>
        <ul className="flex flex-wrap items-center gap-x-6 gap-y-2.5 sm:gap-x-8 lg:gap-x-12">
          {focusAreas.map((area, index) => (
            <li
              key={area}
              className="flex items-baseline gap-2 text-[0.8125rem] font-medium tracking-[-0.005em] text-ink"
            >
              <span className="font-mono text-[10px] tracking-[0.08em] text-accent">
                {String(index + 1).padStart(2, "0")}
              </span>
              {area}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
