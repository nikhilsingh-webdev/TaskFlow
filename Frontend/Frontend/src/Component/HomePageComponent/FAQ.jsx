import { useState } from "react";
import SectionHeading from "./SectionHeading";
import FAQItem from "./FAQItem";
import Reveal from "./Reveal";
import { faqs } from "../../Data/landingData";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0); // pehla question khula rahe

  return (
    <section id="faq" className="mx-auto max-w-3xl px-6 py-20">
      <SectionHeading
        badge="FAQ"
        title="Frequently asked questions"
        subtitle="Find answers to common questions about TaskFlow."
      />
      <Reveal className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm" y={20} stagger={0.08}>
        {faqs.map((f, i) => (
          <FAQItem
            key={f.q}
            {...f}
            isOpen={openIndex === i}
            onToggle={() => setOpenIndex(openIndex === i ? null : i)}
          />
        ))}
      </Reveal>
    </section>
  );
}
