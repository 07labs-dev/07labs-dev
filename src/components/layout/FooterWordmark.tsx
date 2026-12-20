"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { Wordmark } from "@/components/ui/Wordmark";

/** Uneven, human-like cadence in milliseconds for each keystroke. */
const KEYSTROKE_DELAYS = [480, 230, 350, 170, 220, 180] as const;
/** Backspace cadence (last character first), slightly quicker than typing. */
const DELETE_DELAYS = [170, 120, 180, 120, 150, 140] as const;
const HOLD_FULL_MS = 2800;
const HOLD_EMPTY_MS = 800;
const TOTAL_CHARS = KEYSTROKE_DELAYS.length;

type Phase =
  | "static"
  | "armed"
  | "typing"
  | "holding"
  | "deleting"
  | "waiting";

const useIsomorphicLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * Closing footer wordmark. Renders the complete logo in the static HTML, then
 * progressively enhances it: once the footer scrolls into view it starts from
 * an empty line and types "07Labs" live, holds, deletes it backwards, then
 * types it again in a loop — with a cursor that sits directly after the last
 * visible character.
 */
export function FooterWordmark() {
  const [phase, setPhase] = useState<Phase>("static");
  const [visibleCount, setVisibleCount] = useState<number>(TOTAL_CHARS);
  const rootRef = useRef<HTMLDivElement>(null);

  // Arm the typewriter before first paint so there is no flash of the full mark.
  // Reduced-motion visitors keep the complete static logo.
  useIsomorphicLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setVisibleCount(0);
    setPhase("armed");
  }, []);

  // Start typing when the closing wordmark actually enters the viewport.
  useEffect(() => {
    if (phase !== "armed") return;
    const el = rootRef.current;
    if (!el) return;

    if (typeof IntersectionObserver === "undefined") {
      const timer = window.setTimeout(() => setPhase("typing"), 0);
      return () => window.clearTimeout(timer);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        setPhase("typing");
      },
      { threshold: 0.3 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [phase]);

  // Live typing loop: type -> hold -> delete -> pause -> type again.
  useEffect(() => {
    const timers: number[] = [];
    const schedule = (callback: () => void, delay: number) => {
      timers.push(window.setTimeout(callback, delay));
    };

    if (phase === "typing") {
      let elapsed = 0;
      for (const [index, delay] of KEYSTROKE_DELAYS.entries()) {
        elapsed += delay;
        schedule(() => {
          setVisibleCount(index + 1);
          if (index === TOTAL_CHARS - 1) setPhase("holding");
        }, elapsed);
      }
    } else if (phase === "holding") {
      schedule(() => setPhase("deleting"), HOLD_FULL_MS);
    } else if (phase === "deleting") {
      let elapsed = 0;
      for (const [index, delay] of DELETE_DELAYS.entries()) {
        elapsed += delay;
        schedule(() => {
          setVisibleCount(TOTAL_CHARS - 1 - index);
          if (index === TOTAL_CHARS - 1) setPhase("waiting");
        }, elapsed);
      }
    } else if (phase === "waiting") {
      schedule(() => setPhase("typing"), HOLD_EMPTY_MS);
    }

    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [phase]);

  return (
    <div
      ref={rootRef}
      className="footer-wordmark pt-6 sm:pt-8"
      data-phase={phase}
    >
      <span className="footer-wordmark-stage">
        <span className="footer-wordmark-ghost" aria-hidden="true">
          <Wordmark showMark={false} />
        </span>
        <span className="footer-wordmark-live">
          <Wordmark
            typewriter
            showMark={false}
            visibleCount={visibleCount}
          />
        </span>
      </span>
    </div>
  );
}
