import { Bell, Menu, Search, ChevronDown } from "lucide-react";
import Avatar from "./Avatar";
import { useAuth } from "../../Context/AuthContext";

export default function Topbar({ onMenu }) {
  const { user } = useAuth();
  return (
    <header className="sticky top-0 z-20 flex items-center gap-4 border-b border-slate-100 bg-white/90 px-6 py-3 backdrop-blur">
      <button onClick={onMenu} className="text-slate-600 lg:hidden" aria-label="Open menu">
        <Menu size={22} />
      </button>

      <div className="flex max-w-md flex-1 items-center gap-2 rounded-xl bg-slate-50 px-4 py-2.5 text-slate-400 focus-within:ring-2 focus-within:ring-indigo-100">
        <Search size={17} />
        <input
          placeholder="Search projects, tasks..."
          className="w-full bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
        />
      </div>

      <div className="ml-auto flex items-center gap-4">
        <button className="relative text-slate-500 hover:text-slate-800" aria-label="Notifications">
          <Bell size={20} />
          <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-red-500" />
        </button>
        <div className="flex items-center gap-2">
          <Avatar name={user.name} size="h-9 w-9" text="text-sm" />
          <div className="hidden text-left sm:block">
            <p className="text-sm font-semibold leading-tight text-slate-800">{user.name}</p>
            <p className="text-xs text-slate-400">{user.role === "OWNER" ? "Owner" : user.role === "ADMIN" ? "Admin" : "Employee"}</p>
          </div>
          <ChevronDown size={16} className="hidden text-slate-400 sm:block" />
        </div>
      </div>
    </header>
  );
}
