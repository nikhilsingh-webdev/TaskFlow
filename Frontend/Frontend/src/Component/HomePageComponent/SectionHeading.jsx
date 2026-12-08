import { useRef } from "react";
import { gsap, SplitText, useGSAP, withMotion } from "../../Utils/gsapSetup";

export default function SectionHeading({ badge, title, subtitle }) {
  const root = useRef(null);

  // Scroll pe: badge -> heading ke words -> subtitle
  useGSAP(
    () => {
      withMotion(() => {
        const split = SplitText.create(root.current.querySelector("h2"), { type: "words" });
        gsap
          .timeline({
            defaults: { ease: "power3.out" },
            scrollTrigger: { trigger: root.current, start: "top 85%", once: true },
          })
          .from(".sh-badge", { y: 15, opacity: 0, duration: 0.5 })
          .from(split.words, { y: 30, opacity: 0, duration: 0.6, stagger: 0.06 }, "-=0.2")
          .from(".sh-sub", { y: 15, opacity: 0, duration: 0.5 }, "-=0.3");
      });
    },
    { scope: root }
  );

  return (
    <div ref={root} className="mx-auto mb-12 max-w-2xl text-center">
      <span className="sh-badge inline-block rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-600">
        {badge}
      </span>
      <h2 className="mt-4 text-3xl font-bold text-slate-900">{title}</h2>
      <p className="sh-sub mt-2 text-slate-500">{subtitle}</p>
    </div>
  );
}
