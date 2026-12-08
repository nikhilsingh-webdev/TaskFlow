import { useRef } from "react";
import { gsap, useGSAP } from "../../Utils/gsapSetup";

// Cursor ke paas aane pe child (button) halka sa uski taraf khinchta hai
export default function Magnetic({ children, strength = 0.35 }) {
  const ref = useRef(null);

  useGSAP(
    () => {
      const el = ref.current;
      // Touch devices pe hover nahi hota, to skip
      if (!window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;

      const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "elastic.out(1, 0.5)" });
      const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "elastic.out(1, 0.5)" });

      const onMove = (e) => {
        const r = el.getBoundingClientRect();
        xTo((e.clientX - (r.left + r.width / 2)) * strength);
        yTo((e.clientY - (r.top + r.height / 2)) * strength);
      };
      const onLeave = () => {
        xTo(0);
        yTo(0);
      };

      el.addEventListener("mousemove", onMove);
      el.addEventListener("mouseleave", onLeave);
      return () => {
        el.removeEventListener("mousemove", onMove);
        el.removeEventListener("mouseleave", onLeave);
      };
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className="inline-block">
      {children}
    </div>
  );
}
