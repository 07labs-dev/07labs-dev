import { cn } from "@/lib/cn";

type SectionMarkerProps = {
  index: string;
  label: string;
  aside?: string;
  /** Use on dark sections. */
  invert?: boolean;
  className?: string;
};

/** Numbered editorial rule that opens each section. */
export function SectionMarker({
  index,
  label,
  aside,
  invert = false,
  className,
}: SectionMarkerProps) {
  return (
    <div
      className={cn(
        "flex items-center gap-2.5 border-b pb-4 font-mono text-[11px] uppercase leading-none tracking-[0.18em]",
        invert ? "border-night-line" : "border-line",
        className,
      )}
    >
      <span className={invert ? "text-accent-bright" : "text-accent"}>
        {index}
      </span>
      <span aria-hidden="true" className={invert ? "text-night-line" : "text-line"}>
        /
      </span>
      <span className={invert ? "text-night-ink" : "text-ink"}>{label}</span>
      {aside ? (
        <span
          className={cn(
            "ml-auto hidden text-[10px] tracking-[0.16em] sm:inline",
            invert ? "text-night-muted" : "text-ink-muted",
          )}
        >
          {aside}
        </span>
      ) : null}
    </div>
  );
}
