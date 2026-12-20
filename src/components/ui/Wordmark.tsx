import { cn } from "@/lib/cn";

type WordmarkProps = {
  /** Sets font-size and color; the rest scales in em units. */
  className?: string;
  markClassName?: string;
  showMark?: boolean;
  /** Terminal-style treatment: renders a blinking block cursor after the text. */
  typewriter?: boolean;
  /** Number of glyphs to show in typewriter mode (defaults to all). */
  visibleCount?: number;
};

const DIGITS = ["0", "7"] as const;
const NAME = ["L", "a", "b", "s"] as const;
const TOTAL_CHARS = DIGITS.length + NAME.length;

function TypedChar({ char }: { char: string }) {
  return <span className="wordmark-char">{char}</span>;
}

/**
 * Typographic 07Labs wordmark: a tight grotesque "07", an italic serif
 * "Labs", and a small square that acts like a full stop.
 */
export function Wordmark({
  className,
  markClassName = "bg-accent",
  showMark = true,
  typewriter = false,
  visibleCount = TOTAL_CHARS,
}: WordmarkProps) {
  if (typewriter) {
    const count = Math.max(0, Math.min(visibleCount, TOTAL_CHARS));
    const digits = DIGITS.slice(0, count);
    const name = NAME.slice(0, Math.max(0, count - DIGITS.length));
    const markVisible = showMark && count === TOTAL_CHARS;

    return (
      <span
        className={cn(
          "inline-flex items-baseline whitespace-nowrap leading-none text-black",
          className,
        )}
      >
        {digits.length > 0 ? (
          <span className="wordmark-07 font-display font-black tracking-[-0.07em]">
            {digits.map((char) => (
              <TypedChar key={char} char={char} />
            ))}
          </span>
        ) : null}
        {name.length > 0 ? (
          <span className="wordmark-labs ml-[0.045em] font-serif font-black italic tracking-[-0.025em]">
            {name.map((char) => (
              <TypedChar key={char} char={char} />
            ))}
          </span>
        ) : null}
        {markVisible ? (
          <span
            aria-hidden="true"
            className={cn(
              "wordmark-mark ml-[0.16em] inline-block size-[0.15em] shrink-0 -translate-y-[0.02em]",
              markClassName,
            )}
          />
        ) : null}
        <span aria-hidden="true" className="terminal-cursor" />
      </span>
    );
  }

  return (
    <span
      className={cn(
        "inline-flex items-baseline whitespace-nowrap leading-none",
        className,
      )}
    >
      <span className="wordmark-07 font-display font-semibold tracking-[-0.07em]">
        07
      </span>
      <span className="wordmark-labs ml-[0.045em] font-serif font-medium italic tracking-[-0.025em]">
        Labs
      </span>
      {showMark ? (
        <span
          aria-hidden="true"
          className={cn(
            "wordmark-mark ml-[0.16em] inline-block size-[0.15em] shrink-0 -translate-y-[0.02em]",
            markClassName,
          )}
        />
      ) : null}
    </span>
  );
}
