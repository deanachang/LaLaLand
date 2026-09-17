import { useEffect, useRef, useState } from "react";

interface AnimatedLineProps {
  /** 0 to 1, e.g. passed straight from PinnedSection's render prop */
  progress: number;
  /** SVG path "d" attribute — draw your line in any vector tool and paste it here */
  d: string;
  /** viewBox for the svg, e.g. "0 0 400 200" */
  viewBox: string;
  stroke?: string;
  strokeWidth?: number;
  /** color that flows along the line once it's fully drawn */
  flowColor?: string;
  className?: string;
}

/**
 * Renders an SVG path that "draws itself in" as `progress` goes 0 -> 1
 * (via stroke-dasharray/offset), then loops a colored gradient along the
 * line once progress reaches 1. No external libraries.
 */
export function AnimatedLine({
  progress,
  d,
  viewBox,
  stroke = "#333",
  strokeWidth = 3,
  flowColor = "#ff5a36",
  className,
}: AnimatedLineProps) {
  const pathRef = useRef<SVGPathElement>(null);
  const [length, setLength] = useState(0);
  const gradientId = useRef(`flow-${Math.random().toString(36).slice(2)}`).current;

  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  // Measure the path length once it's mounted (and if viewBox/d changes)
  useEffect(() => {
    if (pathRef.current) {
      setLength(pathRef.current.getTotalLength());
    }
  }, [d, viewBox]);

  const clamped = Math.min(1, Math.max(0, progress));
  const isDrawn = clamped >= 0.999;

  return (
    <svg viewBox={viewBox} className={className} style={{ overflow: "visible" }}>
      <defs>
        <linearGradient
          id={gradientId}
          gradientUnits="userSpaceOnUse"
          x1={-length * 0.3}
          y1="0"
          x2={-length * 0.1}
          y2="0"
        >
          <stop offset="0%" stopColor="transparent" />
          <stop offset="50%" stopColor={flowColor} />
          <stop offset="100%" stopColor="transparent" />
          {/* Moves the gradient window along the path's own length, so the
              pulse travels the full line regardless of its size/shape. */}
          {isDrawn && !prefersReducedMotion && (
            <animateTransform
              attributeName="gradientTransform"
              type="translate"
              from="0 0"
              to={`${length * 1.4} 0`}
              dur="2.5s"
              repeatCount="indefinite"
            />
          )}
        </linearGradient>
      </defs>

      <path
        ref={pathRef}
        d={d}
        fill="none"
        stroke={isDrawn ? `url(#${gradientId})` : stroke}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        style={{
          strokeDasharray: length,
          strokeDashoffset: length * (1 - clamped),
          transition: "stroke-dashoffset 0.05s linear",
        }}
      />
    </svg>
  );
}
