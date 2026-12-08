import { useRef } from "react";
import { gsap, useGSAP, withMotion } from "../../Utils/gsapSetup";

const tones = {
  indigo: "bg-indigo-50 text-indigo-600",
  green: "bg-green-50 text-green-600",
  amber: "bg-amber-50 text-amber-600",
  red: "bg-red-50 text-red-600",
};

export default function StatCard({ icon: Icon, label, end, note, tone = "indigo" }) {
  const root = useRef(null);

  // Number 0 se end tak count hota hai
  useGSAP(
    () => {
      const el = root.current.querySelector(".stat-value");
      el.textContent = String(end); // reduced-motion users ke liye final value
      withMotion(() => {
        const counter = { v: 0 };
        el.textContent = "0";
        gsap.to(counter, {
          v: end,
          duration: 1.2,
          delay: 0.2,
          ease: "power2.out",
          onUpdate: () => (el.textContent = String(Math.round(counter.v))),
        });
      });
    },
    { scope: root, dependencies: [end] }
  );

  return (
    <div
      ref={root}
      className="stat-card rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-slate-200/60"
    >
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500">{label}</p>
        <span className={`grid h-10 w-10 place-items-center rounded-xl ${tones[tone]}`}>
          <Icon size={20} />
        </span>
      </div>
      <p className="stat-value mt-3 text-3xl font-bold text-slate-900" />
      <p className="mt-1 text-xs text-slate-400">{note}</p>
    </div>
  );
}
