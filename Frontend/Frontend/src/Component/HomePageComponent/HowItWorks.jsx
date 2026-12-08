import { ChevronRight } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { steps } from "../../Data/landingData";

export default function HowItWorks() {
  return (
    <section className="bg-slate-50 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          badge="How It Works"
          title="Get started in 3 simple steps"
          subtitle="From signup to productivity — it only takes a few minutes."
        />
        <Reveal className="grid gap-8 md:grid-cols-3" stagger={0.18}>
          {steps.map((s, i) => (
            <div
              key={s.title}
              className="group relative rounded-2xl border border-slate-100 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-100"
            >
              {/* Upar: number aur icon */}
              <div className="flex items-center justify-between">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-indigo-600 font-semibold text-white transition duration-300 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-indigo-300">
                  {i + 1}
                </span>
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-indigo-50 text-indigo-600 transition duration-300 group-hover:bg-indigo-600 group-hover:text-white">
                  <s.icon size={20} />
                </span>
              </div>

              <h3 className="mt-5 font-semibold text-slate-900">{s.title}</h3>
              <p className="mt-1 text-sm text-slate-500">{s.text}</p>

              {/* Cards ke beech dashed line aur arrow (last card pe nahi) */}
              {i < steps.length - 1 && (
                <>
                  <div className="absolute -right-8 top-1/2 hidden w-8 border-t-2 border-dashed border-indigo-200 md:block" />
                  <span className="absolute -right-4.5 top-1/2 z-10 hidden h-6 w-6 -translate-y-1/2 place-items-center rounded-full border border-indigo-100 bg-white text-indigo-500 md:grid">
                    <ChevronRight size={14} />
                  </span>
                </>
              )}
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}