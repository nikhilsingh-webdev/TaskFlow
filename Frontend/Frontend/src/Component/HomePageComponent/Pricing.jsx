import SectionHeading from "./SectionHeading";
import PricingCard from "./PricingCard";
import Reveal from "./Reveal";
import { plans } from "../../Data/landingData";

export default function Pricing() {
  return (
    <section id="pricing" className="mx-auto max-w-6xl px-6 py-20">
      <SectionHeading
        badge="Pricing"
        title="Simple, transparent pricing"
        subtitle="Choose the plan that fits your team's needs. No hidden fees."
      />
      <Reveal className="grid gap-6 md:grid-cols-3">
        {plans.map((p) => <PricingCard key={p.name} {...p} />)}
      </Reveal>
    </section>
  );
}
