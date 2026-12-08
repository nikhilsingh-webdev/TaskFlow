import { useRef } from "react";
import { stats } from "../../Data/landingData";
import { gsap, useGSAP, withMotion } from "../../Utils/gsapSetup";

export default function Stats() {
  const root = useRef(null);

  useGSAP(
    () => {
      const nums = root.current.querySelectorAll(".stat-num");
      const show = (el, v) => {
        el.textContent = v.toFixed(Number(el.dataset.decimals)) + el.dataset.suffix;
      };

      // Pehle final value daalo (reduced-motion users ke liye yahi dikhegi)
      nums.forEach((el) => show(el, Number(el.dataset.end)));

      withMotion(() => {
        const trigger = { trigger: root.current, start: "top 85%", once: true };

        // Numbers 0 se count honge
        nums.forEach((el) => {
          const counter = { v: 0 };
          show(el, 0);
          gsap.to(counter, {
            v: Number(el.dataset.end),
            duration: 1.8,
            ease: "power2.out",
            onUpdate: () => show(el, counter.v),
            scrollTrigger: trigger,
          });
        });

        gsap.from(".stat-item", {
          y: 30,
          opacity: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: trigger,
        });
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className="mx-auto max-w-6xl px-6">
      <div className="grid gap-8 rounded-2xl bg-indigo-50/60 p-8 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="stat-item">
            <p className="text-4xl font-bold text-indigo-600">
              <span
                className="stat-num"
                data-end={s.end}
                data-decimals={s.decimals}
                data-suffix={s.suffix}
              />
            </p>
            <p className="mt-1 font-semibold text-slate-800">{s.label}</p>
            <p className="mt-1 text-sm text-slate-500">{s.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
