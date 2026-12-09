import { useRef, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Building2 } from "lucide-react";
import Sidebar from "../../Component/AdminComponent/Sidebar";
import Topbar from "../../Component/AdminComponent/Topbar";
import { gsap, useGSAP, withMotion } from "../../Utils/gsapSetup";

// Website owner ke menu items
const ownerItems = [{ to: "/owner", label: "Companies", icon: Building2, end: true }];

export default function OwnerLayout() {
  const [open, setOpen] = useState(false); // mobile sidebar
  const main = useRef(null);
  const { pathname } = useLocation();

  // Page badalne pe content halka sa fade-up hota hai
  useGSAP(
    () => {
      withMotion(() => {
        gsap.from(".page", { y: 14, opacity: 0, duration: 0.4, ease: "power2.out", clearProps: "all" });
      });
    },
    { scope: main, dependencies: [pathname], revertOnUpdate: true }
  );

  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar open={open} onClose={() => setOpen(false)} items={ownerItems} />
      <div className="lg:pl-64">
        <Topbar onMenu={() => setOpen(true)} />
        <main ref={main} className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
