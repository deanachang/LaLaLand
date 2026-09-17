// src/hooks/useScrollProgress.ts
import { useEffect, useRef, useState } from "react";

export function useScrollProgress<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [progress, setProgress] = useState(0); // 0 to 1

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const handleScroll = () => {
      const rect = el.getBoundingClientRect();
      const wrapperHeight = el.offsetHeight;
      const viewportHeight = window.innerHeight;

      // scrollable distance = wrapper height minus one viewport
      // (that's how far you can scroll while it stays pinned)
      const scrollableDistance = wrapperHeight - viewportHeight;
      if (scrollableDistance <= 0) return;

      // how far we've scrolled into the wrapper
      const scrolled = -rect.top;
      const raw = scrolled / scrollableDistance;
      const clamped = Math.min(1, Math.max(0, raw));

      setProgress(clamped);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return { ref, progress };
}