// src/components/PinnedSection.tsx
import { CSSProperties, ReactNode } from "react";
import { useScrollProgress } from "../hooks/useScrollProgress";
import "./PinnedSection.css";

export interface PinnedRenderArgs {
  progress: number;   // 0 → 1 over the whole scroll budget
  isActive: boolean;  // true while the section is actually pinned
}

interface PinnedSectionProps {
  children: ReactNode | ((args: PinnedRenderArgs) => ReactNode);
  /** viewport-heights of scroll budget. 3 = 300vh */
  heightMultiplier?: number;
  /** any CSS colour or gradient for the pinned viewport */
  background?: string;
  /** inherited text colour for the content */
  color?: string;
  /** per-section theme class, e.g. "theme-teal" */
  className?: string;
  /** false = let content overflow the viewport (default true) */
  clip?: boolean;
  /** false = no flex centering, position your own scene (default true) */
  center?: boolean;
  id?: string;
  style?: CSSProperties;
}

export function PinnedSection({
  children,
  heightMultiplier = 3,
  background,
  color,
  className = "",
  clip = true,
  center = true,
  id,
  style,
}: PinnedSectionProps) {
  const { ref, progress } = useScrollProgress<HTMLDivElement>();
  const p = Math.min(1, Math.max(0, progress));
  const isActive = p > 0 && p < 1;

  const innerClass = [
    "pinned-inner",
    clip ? "is-clipped" : "",
    center ? "is-centered" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <section
      id={id}
      ref={ref}
      className="pinned-wrapper"
      style={{
        height: `${heightMultiplier * 100}svh`,
        ...(background ? { ["--pin-bg" as string]: background } : {}),
        ...(color ? { ["--pin-fg" as string]: color } : {}),
        ...style,
      }}
    >
      <div
        className={innerClass}
        data-active={isActive || undefined}
        style={{ ["--progress" as string]: p }}
      >
        {typeof children === "function" ? children({ progress: p, isActive }) : children}
      </div>
    </section>
  );
}