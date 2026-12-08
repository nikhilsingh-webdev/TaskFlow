import { ArrowRight } from "lucide-react";
import Reveal from "./Reveal";
import Magnetic from "./Magnetic";

export default function CTA() {
  return (
    <section className="mx-auto max-w-6xl px-6 pb-20">
      <Reveal y={30}>
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-indigo-600 px-10 py-10 md:flex-row md:items-center">
          <div>
            <h2 className="text-2xl font-bold text-white">Ready to boost your team's productivity?</h2>
            <p className="mt-1 text-sm text-indigo-100">
              Join thousands of teams using TaskFlow to get more done.
            </p>
          </div>
          <Magnetic>
            <a
              href="/register"
              className="flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-medium text-indigo-600 hover:bg-indigo-50"
            >
              Get Started <ArrowRight size={16} />
            </a>
          </Magnetic>
        </div>
      </Reveal>
    </section>
  );
}
