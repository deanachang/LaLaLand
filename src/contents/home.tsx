import { PinnedSection } from "../components/PinnedSection.tsx";
import { AnimatedLine } from "../components/AnimatedLine.tsx";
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
            <h2>This locks and animates as you scroll</h2>

            <AnimatedLine
              progress={progress}
              viewBox="0 0 400 200"
              d="M10,100 C100,10 300,190 390,100"
              stroke="#333"
              flowColor="#ff5a36"
              strokeWidth={3}
              className="w-full max-w-md"
            />
          </div>
        )}
      </PinnedSection>

      <p>Normal content continues after it releases...</p>
    </div>
  );
}
