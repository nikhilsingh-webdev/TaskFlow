import { useRef } from "react";
import { gsap, useGSAP, withMotion } from "../../Utils/gsapSetup";

// Bar 0 se apni value tak fill hota hai
export default function ProgressBar({ value }) {
  const bar = useRef(null);

  useGSAP(
    () => {
      withMotion(() => {
        gsap.from(bar.current, {
          scaleX: 0,
          transformOrigin: "left center",
          duration: 1.1,
          ease: "power3.out",
          delay: 0.3,
          clearProps: "transform",
        });
      });
    },
    { scope: bar }
  );

  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
      <div ref={bar} className="h-full rounded-full bg-indigo-600" style={{ width: `${value}%` }} />
    </div>
  );
}
