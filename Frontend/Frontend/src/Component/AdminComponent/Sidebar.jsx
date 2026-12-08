import { useRef } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { LayoutDashboard, FolderKanban, ListChecks, Users, LogOut, X } from "lucide-react";
import Logo from "../HomePageComponent/Logo";
import { gsap, useGSAP, withMotion } from "../../Utils/gsapSetup";
import { useAuth } from "../../Context/AuthContext";

const adminItems = [
  { to: "/admin", label: "Overview", icon: LayoutDashboard, end: true },
  { to: "/admin/projects", label: "Projects", icon: FolderKanban },
  { to: "/admin/tasks", label: "Tasks", icon: ListChecks },
  { to: "/admin/team", label: "Team", icon: Users },
];

export default function Sidebar({ open, onClose, items = adminItems }) {
  const nav = useRef(null);
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  // Menu items ek-ek karke left se aate hain
  useGSAP(
    () => {
      withMotion(() => {
        gsap.from(".nav-item", { x: -20, opacity: 0, duration: 0.5, stagger: 0.07, delay: 0.1, ease: "power3.out", clearProps: "all" });
      });
    },
    { scope: nav }
  );

  return (
    <>
      {/* Mobile overlay */}
      {open && <div onClick={onClose} className="fixed inset-0 z-30 bg-slate-900/40 lg:hidden" />}

      <aside
        ref={nav}
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-slate-100 bg-white transition-transform duration-300 lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-6 py-5">
          <Logo />
          <button onClick={onClose} className="text-slate-400 lg:hidden" aria-label="Close menu">
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 space-y-1 px-3">
          {items.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={onClose}
              className={({ isActive }) =>
                `nav-item flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                  isActive ? "bg-indigo-50 text-indigo-600" : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"
                }`
              }
            >
              <Icon size={19} /> {label}
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-slate-100 p-3">
          <button onClick={handleLogout} className="nav-item flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-slate-500 transition hover:bg-red-50 hover:text-red-600">
            <LogOut size={19} /> Logout
          </button>
        </div>
      </aside>
    </>
  );
}
