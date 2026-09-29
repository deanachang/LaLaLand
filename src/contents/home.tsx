// src/pages/Home.tsx
import { PinnedSection } from "../components/PinnedSection.tsx";
import { Hero } from "../components/Hero.tsx";


export function Home() {
  return (
    <div>
      <Hero />

      <PinnedSection heightMultiplier={3} className="theme-graft">
        <p>Every donor is a second chance at life. </p>
        <p>...But the body doesn’t always see it that way </p>
      </PinnedSection>

      <PinnedSection heightMultiplier={3} className="theme-teal">
        <p>next part</p>
      </PinnedSection>

      <PinnedSection heightMultiplier={3} className="theme-ink">
        <p>next part</p>
      </PinnedSection>

      <p>Normal content continues after it releases...</p>
    </div>
  );
}