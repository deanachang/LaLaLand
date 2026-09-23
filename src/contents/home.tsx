import { PinnedSection } from "../components/PinnedSection.tsx";
import { Hero } from "../components/Hero.tsx";

export function Home() {
  return (
    <div>      
      <Hero />
      
      <p>Normal content up here, scrolls like usual...</p>

      <PinnedSection heightMultiplier={3}>
        {(progress) => (
          <div
            style={{
              opacity: progress,
              transform: `translateY(${(1 - progress) * 60}px) scale(${0.9 + progress * 0.1})`,
            }}
          >

          </div>
        )}
      </PinnedSection>

      <p>Normal content continues after it releases...</p>
    </div>
  );
}