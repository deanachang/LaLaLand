// src/pages/Home.tsx
import { PinnedSection } from "../components/PinnedSection.tsx";
import { Hero } from "../components/Hero.tsx";
import { Problem } from "../components/Problem";


export function Home() {
  return (
    <div>
      <Hero />
      <Problem />

      <PinnedSection heightMultiplier={3} className="theme-graft">
        <div className="container">
          <p>Every donor is a second chance at life. </p>
          <p>...But the body doesn’t always see it that way.</p>          
        </div>

      </PinnedSection>

      <PinnedSection heightMultiplier={3} className="theme-teal">
        <div className="container">
          <p>Cells in your body carry a tag, made of proteins called HLA.</p>
          <p>A marker that your immune system reads to distinguish what’s you and what isn’t.</p>

          <p>A donor organ wears a different one. It does the same job, but the tag doesn't match.</p>
          <p>The immune system notices.</p>

          <p>Immune cells moving to the new organ, inflammation builds, and the new organ's tissue comes under attack.</p>
          <p>THIS IS REJECTION.</p>
        </div>
      </PinnedSection>

      <PinnedSection heightMultiplier={3} className="theme-ink">
        <div>
          <p>...</p>
        </div>
      </PinnedSection>

      <p>Normal content continues after it releases...</p>
    </div>
  );
}