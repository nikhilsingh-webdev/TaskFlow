import { useRef } from "react";
import { gsap, useGSAP, withMotion } from "../../Utils/gsapSetup";

// Scroll pe screen mein aate hi iske direct children ek-ek karke upar se aate hain
export default function Reveal({ children, className = "", y = 40, stagger = 0.12, start = "top 85%" }) {
  const ref = useRef(null);

  useGSAP(
    () => {
      withMotion(() => {
        gsap.from(ref.current.children, {
          y,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger,
          clearProps: "all", // animation ke baad inline styles hata do (hover classes chalein)
          scrollTrigger: { trigger: ref.current, start, once: true },
        });
      });
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
