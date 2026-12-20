import type { CSSProperties } from "react";
import { productCycle } from "@/lib/product-cycle";

const CENTER = 300;
const VIEWBOX_SIZE = 600;
const OUTER_RING_RADIUS = 286;
const ORBIT_RADIUS = 156;
const DASHED_RING_RADIUS = 128;
const CENTER_DISC_RADIUS = 88;
const LABEL_RADIUS = 218;

const PHASE_COUNT = productCycle.length;
const PHASE_STEP = (Math.PI * 2) / PHASE_COUNT;
const START_ANGLE = -Math.PI / 2;
const TICKS_PER_PHASE = 6;
const TICK_COUNT = PHASE_COUNT * TICKS_PER_PHASE;

const ticks = Array.from({ length: TICK_COUNT }, (_, index) => {
  const angle = START_ANGLE + index * (PHASE_STEP / TICKS_PER_PHASE);
  const isMajor = index % TICKS_PER_PHASE === 0;
  const inner = isMajor
    ? OUTER_RING_RADIUS - 12
    : OUTER_RING_RADIUS - 6;

  return {
    key: index,
    isMajor,
    x1: (CENTER + inner * Math.cos(angle)).toFixed(2),
    y1: (CENTER + inner * Math.sin(angle)).toFixed(2),
    x2: (CENTER + OUTER_RING_RADIUS * Math.cos(angle)).toFixed(2),
    y2: (CENTER + OUTER_RING_RADIUS * Math.sin(angle)).toFixed(2),
  };
});

const ARC_END_ANGLE = START_ANGLE + PHASE_STEP * 2;
const ARC_END = {
  x: CENTER + ORBIT_RADIUS * Math.cos(ARC_END_ANGLE),
  y: CENTER + ORBIT_RADIUS * Math.sin(ARC_END_ANGLE),
};

const DIAGONAL_OFFSET = ORBIT_RADIUS * Math.SQRT1_2;

const phaseStops = productCycle.map((phase, index) => {
  const angle = START_ANGLE + index * PHASE_STEP;

  return {
    key: phase.index,
    x: (CENTER + ORBIT_RADIUS * Math.cos(angle)).toFixed(2),
    y: (CENTER + ORBIT_RADIUS * Math.sin(angle)).toFixed(2),
  };
});

const phases = productCycle.map((phase, index) => {
  const angle = START_ANGLE + index * PHASE_STEP;

  return {
    ...phase,
    left: `${(((CENTER + LABEL_RADIUS * Math.cos(angle)) / VIEWBOX_SIZE) * 100).toFixed(3)}%`,
    top: `${(((CENTER + LABEL_RADIUS * Math.sin(angle)) / VIEWBOX_SIZE) * 100).toFixed(3)}%`,
  };
});

const phaseNames = productCycle.map((phase) => phase.title.toLowerCase());
const phaseList = `${phaseNames.slice(0, -1).join(", ")} and ${phaseNames.at(-1)}`;

/**
 * Blueprint-style schematic for the hero: a seven-phase product cycle
 * wrapped around the 07 monogram.
 */
export function HeroSchematic() {
  return (
    <figure
      className="schematic hero-enter relative w-full overflow-hidden border border-line bg-paper-light"
      style={{ "--enter-delay": "220ms" } as CSSProperties}
    >
      <figcaption className="sr-only">
        A technical schematic of the 07Labs product cycle: {phaseList}.
      </figcaption>

      {/* Top annotation bar */}
      <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3 font-mono text-[10px] uppercase leading-none tracking-[0.16em] text-ink-muted sm:px-5">
        <span>
          Fig. 01 <span className="text-ink">— Product cycle</span>
        </span>
        <span>System map</span>
      </div>

      <div className="relative aspect-square w-full overflow-hidden bg-paper-light">
        <div aria-hidden="true" className="blueprint-grid absolute inset-0" />

        <svg
          aria-hidden="true"
          viewBox="0 0 600 600"
          fill="none"
          className="absolute inset-0 size-full"
        >
          {/* Axes */}
          <g stroke="var(--color-ink)" strokeOpacity="0.09">
            <line
              x1="300"
              y1={CENTER - OUTER_RING_RADIUS}
              x2="300"
              y2={CENTER + OUTER_RING_RADIUS}
            />
            <line
              x1={CENTER - OUTER_RING_RADIUS}
              y1="300"
              x2={CENTER + OUTER_RING_RADIUS}
              y2="300"
            />
            <line
              x1={CENTER - DIAGONAL_OFFSET}
              y1={CENTER - DIAGONAL_OFFSET}
              x2={CENTER + DIAGONAL_OFFSET}
              y2={CENTER + DIAGONAL_OFFSET}
            />
            <line
              x1={CENTER + DIAGONAL_OFFSET}
              y1={CENTER - DIAGONAL_OFFSET}
              x2={CENTER - DIAGONAL_OFFSET}
              y2={CENTER + DIAGONAL_OFFSET}
            />
          </g>

          {/* Rings */}
          <circle
            cx="300"
            cy="300"
            r={OUTER_RING_RADIUS}
            stroke="var(--color-line)"
          />
          <circle
            cx="300"
            cy="300"
            r={ORBIT_RADIUS}
            stroke="var(--color-ink)"
            strokeOpacity="0.14"
          />
          <circle
            cx="300"
            cy="300"
            r={DASHED_RING_RADIUS}
            stroke="var(--color-ink)"
            strokeOpacity="0.12"
            strokeDasharray="2 7"
          />

          {/* Degree ticks: one major tick per phase, six subdivisions each */}
          <g stroke="var(--color-ink)">
            {ticks.map((tick) => (
              <line
                key={tick.key}
                x1={tick.x1}
                y1={tick.y1}
                x2={tick.x2}
                y2={tick.y2}
                strokeOpacity={tick.isMajor ? 0.5 : 0.24}
                strokeWidth={tick.isMajor ? 1.3 : 1}
              />
            ))}
          </g>

          {/* Phase stops around the orbit */}
          <g fill="var(--color-paper-light)" stroke="var(--color-ink)" strokeOpacity="0.32" strokeWidth="1.2">
            {phaseStops.map((stop) => (
              <circle key={stop.key} cx={stop.x} cy={stop.y} r="3.2" />
            ))}
          </g>

          {/* Accent arc marking the opening phases */}
          <path
            d={`M 300 ${CENTER - ORBIT_RADIUS} A ${ORBIT_RADIUS} ${ORBIT_RADIUS} 0 0 1 ${ARC_END.x} ${ARC_END.y}`}
            stroke="var(--color-accent)"
            strokeWidth="2.5"
          />
          <rect
            x={ARC_END.x - 4.5}
            y={ARC_END.y - 4.5}
            width="9"
            height="9"
            fill="var(--color-accent)"
            transform={`rotate(45 ${ARC_END.x} ${ARC_END.y})`}
          />

          {/* Centre disc */}
          <circle
            cx="300"
            cy="300"
            r={CENTER_DISC_RADIUS}
            fill="var(--color-paper-light)"
            stroke="var(--color-line)"
          />

          {/* Orbiting marker */}
          <g className="schematic-orbit">
            <circle
              cx="300"
              cy={CENTER - ORBIT_RADIUS}
              r="7"
              fill="var(--color-paper-light)"
              stroke="var(--color-accent)"
              strokeWidth="2"
            />
            <circle
              cx="300"
              cy={CENTER - ORBIT_RADIUS}
              r="2.5"
              fill="var(--color-accent)"
            />
          </g>
        </svg>

        {/* Phase labels arranged around the cycle */}
        {phases.map((phase) => (
          <span
            key={phase.index}
            className="schematic-label absolute -translate-x-1/2 -translate-y-1/2 items-baseline gap-1.5 whitespace-nowrap font-mono uppercase leading-none tracking-[0.16em]"
            style={{ left: phase.left, top: phase.top }}
          >
            <span className="text-accent">{phase.index}</span>
            <span className="text-ink">{phase.title}</span>
          </span>
        ))}

        {/* Monogram */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <span className="schematic-monogram font-display font-semibold tracking-[-0.085em] text-ink">
            07
          </span>
        </div>
      </div>

      {/* Bottom annotation bar */}
      <div className="flex items-center justify-between gap-3 border-t border-line px-4 py-3 font-mono text-[10px] uppercase leading-none tracking-[0.16em] text-ink-muted sm:px-5">
        <span>Problem → Product</span>
        <span className="flex items-center gap-2 text-ink">
          <span className="status-dot text-accent" aria-hidden="true" />
          In development
        </span>
      </div>
    </figure>
  );
}
