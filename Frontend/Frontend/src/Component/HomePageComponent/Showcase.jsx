import { useRef } from "react";
import { CheckCircle2 } from "lucide-react";
import HeroPreview from "./HeroPreview";
import { showcasePoints } from "../../Data/landingData";
import { gsap, useGSAP, withMotion } from "../../Utils/gsapSetup";

export default function Showcase() {
  const root = useRef(null);

  // Left text left se, preview right se aata hai, phir cards girte hain
  useGSAP(
    () => {
      withMotion(() => {
        gsap
          .timeline({
            defaults: { ease: "power3.out" },
            scrollTrigger: { trigger: root.current, start: "top 75%", once: true },
          })
          .from(".sc-left", { x: -50, opacity: 0, duration: 0.8 })
          .from(".sc-right", { x: 50, opacity: 0, duration: 0.8 }, "<0.1")
          .from(".sc-point", { x: -20, opacity: 0, duration: 0.5, stagger: 0.12 }, "-=0.4")
          .from(".mini-card", { y: -20, opacity: 0, duration: 0.4, stagger: 0.05, ease: "back.out(1.5)" }, "-=0.6");
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-2">
      <div className="sc-left">
        <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-600">
          Built for modern teams
        </span>
        <h2 className="mt-4 text-3xl font-bold leading-tight text-slate-900">
          A single workspace for all your work
        </h2>
        <p className="mt-4 max-w-md text-slate-500">
          From planning to delivery, TaskFlow keeps your team organized, focused, and moving forward.
          Less chaos, more progress.
        </p>
        <ul className="mt-6 space-y-3">
          {showcasePoints.map((p) => (
            <li key={p} className="sc-point flex items-center gap-3 text-sm text-slate-600">
              <CheckCircle2 className="text-indigo-600" size={20} /> {p}
            </li>
          ))}
        </ul>
      </div>
      <div className="sc-right">
        <HeroPreview />
      </div>
    </section>
  );
}
