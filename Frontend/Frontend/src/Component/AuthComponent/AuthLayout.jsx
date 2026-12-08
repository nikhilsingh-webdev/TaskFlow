import { useRef } from "react";
import Logo from "../HomePageComponent/Logo";
import { gsap, useGSAP, withMotion } from "../../Utils/gsapSetup";

// Login aur Register dono ka common card (logo + title + subtitle + niche link)
export default function AuthLayout({ title, subtitle, children, footerText, footerLinkText, footerHref }) {
  const root = useRef(null);

  // Card halka sa upar se aata hai
  useGSAP(
    () => {
      withMotion(() => {
        gsap.from(".auth-card", { y: 30, opacity: 0, duration: 0.7, ease: "power3.out" });
      });
    },
    { scope: root }
  );

  return (
    <div ref={root} className="grid min-h-screen place-items-center bg-slate-50 px-4 py-10">
      <div className="auth-card w-full max-w-md rounded-2xl bg-white px-8 py-10 shadow-xl shadow-slate-200/60 sm:px-10">
        <div className="flex justify-center">
          <Logo />
        </div>

        <h1 className="mt-8 text-center text-2xl font-bold text-slate-900">{title}</h1>
        <p className="mx-auto mt-2 max-w-xs text-center text-sm text-slate-500">{subtitle}</p>

        <div className="mt-8">{children}</div>

        {/* "or" divider */}
        <div className="my-6 flex items-center gap-4 text-sm text-slate-400">
          <span className="h-px flex-1 bg-slate-200" />
          or
          <span className="h-px flex-1 bg-slate-200" />
        </div>

        <p className="text-center text-sm text-slate-500">
          {footerText}{" "}
          <a href={footerHref} className="font-medium text-indigo-600 hover:text-indigo-700">
            {footerLinkText}
          </a>
        </p>
      </div>
    </div>
  );
}
