import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { LayoutDashboard, LogOut, Menu, X } from "lucide-react";
import Logo from "./Logo";
import { navLinks } from "../../Data/landingData";
import { useAuth } from "../../Context/AuthContext";
import { roleHome } from "../../Utils/roles";

// Logged-in user ke liye: naam ke pehle letter wala gola + dropdown
function UserMenu({ user, onLogout }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  // Bahar click karne pe dropdown band
  useEffect(() => {
    const close = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  const toggleMenu = () => setOpen(!open);

  const closeMenu = () => setOpen(false);

  const handleLogout = () => {
    setOpen(false);
    onLogout();
  };

  return (
    <div ref={ref} className="relative">
      <button
        onClick={toggleMenu}
        aria-label="Account menu"
        className="grid h-10 w-10 place-items-center rounded-full bg-indigo-600 text-sm font-semibold text-white ring-2 ring-indigo-100 transition hover:ring-indigo-300"
      >
        {user.name[0].toUpperCase()}
      </button>

      {open && (
        <div className="absolute right-0 mt-3 w-56 rounded-xl border border-slate-100 bg-white p-2 shadow-xl">
          <div className="border-b border-slate-100 px-3 py-2">
            <p className="truncate text-sm font-semibold text-slate-800">{user.name}</p>
            <p className="truncate text-xs text-slate-400">{user.email}</p>
          </div>
          <Link
            to={roleHome[user.role]}
            onClick={closeMenu}
            className="mt-1 flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-slate-50"
          >
            <LayoutDashboard size={16} /> Dashboard
          </Link>
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-red-600 hover:bg-red-50"
          >
            <LogOut size={16} /> Logout
          </button>
        </div>
      )}
    </div>
  );
}

// "/login" jaise links ke liye Link, "#features" jaise ke liye <a> + scroll
function NavItem({ href, children, onClick }) {
  const cls = "hover:text-indigo-600";

  // "#" wale link pe click karne par section tak scroll karo
  const handleScroll = (e) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    if (onClick) onClick();
  };

  return href.startsWith("/") ? (
    <Link to={href} onClick={onClick} className={cls}>{children}</Link>
  ) : (
    <a href={href} onClick={handleScroll} className={cls}>{children}</a>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();

  // Login ho chuka hai to "Login" link ki zaroorat nahi
  const links = user ? navLinks.filter((l) => l.label !== "Login") : navLinks;

  const toggleMobileMenu = () => setOpen(!open);

  const closeMobileMenu = () => setOpen(false);

  const handleMobileLogout = () => {
    setOpen(false);
    logout();
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Logo />

        {/* Desktop */}
        <div className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
          {links.map((l) => (
            <NavItem key={l.label} href={l.href}>{l.label}</NavItem>
          ))}

          {user ? (
            <UserMenu user={user} onLogout={logout} />
          ) : (
            <Link to="/register" className="rounded-lg bg-indigo-600 px-5 py-2.5 text-white hover:bg-indigo-700">
              Sign up
            </Link>
          )}
        </div>

        {/* Mobile toggle */}
        <button className="md:hidden" onClick={toggleMobileMenu} aria-label="Toggle menu">
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="flex flex-col gap-4 border-t border-slate-100 px-6 py-4 text-sm font-medium text-slate-600 md:hidden">
          {links.map((l) => (
            <NavItem key={l.label} href={l.href} onClick={closeMobileMenu}>{l.label}</NavItem>
          ))}

          {user ? (
            <>
              <Link to={roleHome[user.role]} onClick={closeMobileMenu}>Dashboard ({user.name})</Link>
              <button onClick={handleMobileLogout} className="text-left text-red-600">
                Logout
              </button>
            </>
          ) : (
            <Link to="/register" onClick={closeMobileMenu} className="rounded-lg bg-indigo-600 px-5 py-2.5 text-center text-white">
              Sign up
            </Link>
          )}
        </div>
      )}
    </header>
  );
}