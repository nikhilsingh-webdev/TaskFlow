import { useRef } from "react";
import { ArrowRight, Play } from "lucide-react";
import HeroPreview from "./HeroPreview";
import Magnetic from "./Magnetic";
import { gsap, SplitText, useGSAP, withMotion } from "../../Utils/gsapSetup";

export default function Hero() {
  const root = useRef(null);

  useGSAP(
    () => {
      withMotion(() => {
        // Heading ke words alag-alag animate honge
        const split = SplitText.create(root.current.querySelector(".hero-title"), { type: "words" });

        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.from(".hero-badge", { y: 20, opacity: 0, duration: 0.6 })
          .from(split.words, { y: 40, opacity: 0, duration: 0.7, stagger: 0.08 }, "-=0.3")
          .from(".hero-text", { y: 20, opacity: 0, duration: 0.6 }, "-=0.4")
          .from(".hero-buttons", { y: 20, opacity: 0, duration: 0.6 }, "-=0.4")
          .from(".hero-preview", { x: 60, opacity: 0, scale: 0.95, duration: 1 }, "-=0.8")
          // Kanban preview ke cards upar se girte hain
          .from(".mini-card", { y: -30, opacity: 0, duration: 0.5, stagger: 0.08, ease: "back.out(1.5)" }, "-=0.4");

        // Scroll karne pe preview thoda upar sarakta hai (parallax)
        gsap.to(".hero-parallax", {
          y: -50,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:grid-cols-2 md:py-24">
      <div>
        <span className="hero-badge inline-block rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-600">
          Simple. Fast. Productive.
        </span>
        <h1 className="hero-title mt-5 text-4xl font-bold leading-tight text-slate-900 md:text-5xl">
          Manage your team's tasks effortlessly
        </h1>
        <p className="hero-text mt-5 max-w-md text-slate-500">
          TaskFlow helps teams stay organized, collaborate better, and get things done — all in one place.
        </p>
        <div className="hero-buttons mt-8 flex flex-wrap gap-3">
          <Magnetic>
            <a
              href="/register"
              className="flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 font-medium text-white hover:bg-indigo-700"
            >
              Get Started <ArrowRight size={16} />
            </a>
          </Magnetic>
          <button className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3 font-medium text-slate-700 hover:bg-slate-50">
            <Play size={16} /> Watch Demo
          </button>
        </div>
      </div>

      <div className="hero-preview">
        <div className="hero-parallax">
          <HeroPreview />
        </div>
      </div>
    </section>
  );
}
