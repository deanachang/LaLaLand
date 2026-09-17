// src/components/PinnedSection.tsx
import { ReactNode } from "react";
import { useScrollProgress } from "../hooks/useScrollProgress";
import "./PinnedSection.css";

interface PinnedSectionProps {
  children: (progress: number) => ReactNode;
  heightMultiplier?: number; // how many viewport-heights of scroll budget, e.g. 3 = 300vh
}

export function PinnedSection({ children, heightMultiplier = 3 }: PinnedSectionProps) {
  const { ref, progress } = useScrollProgress<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className="pinned-wrapper"
      style={{ height: `${heightMultiplier * 100}vh` }}
    >
      <div className="pinned-inner">{children(progress)}</div>
    </div>
  );
}