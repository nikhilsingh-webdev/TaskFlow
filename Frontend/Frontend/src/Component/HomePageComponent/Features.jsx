import SectionHeading from "./SectionHeading";
import FeatureCard from "./FeatureCard";
import Reveal from "./Reveal";
import { features } from "../../Data/landingData";

export default function Features() {
  return (
    <section id="features" className="mx-auto max-w-6xl px-6 py-20">
      <SectionHeading
        badge="Features"
        title="Everything you need to stay productive"
        subtitle="Powerful features, simple design, built for modern teams."
      />
      <Reveal className="grid gap-6 md:grid-cols-3">
        {features.map((f) => <FeatureCard key={f.title} {...f} />)}
      </Reveal>
    </section>
  );
}
