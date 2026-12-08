import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

// Plugins sirf ek baar yahin register honge
gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

// Jin users ne "reduce motion" on kiya hai unke liye animation chalegi hi nahi
export function withMotion(fn) {
  const mm = gsap.matchMedia();
  mm.add("(prefers-reduced-motion: no-preference)", fn);
  return mm;
}

export { gsap, ScrollTrigger, SplitText, useGSAP };
