import { FeatureCard } from "./feature-card";
import { FEATURES } from "./feature-list";
import "./features.css";

export function Features() {
  return (
    <section id="features" aria-labelledby="features-title" className="landing-wrap features">
      <h2 id="features-title" className="sr-only">What Obsly does with a crash</h2>
      {FEATURES.map((feature, index) => (
        <FeatureCard key={feature.name} index={index} {...feature} />
      ))}
    </section>
  );
}
