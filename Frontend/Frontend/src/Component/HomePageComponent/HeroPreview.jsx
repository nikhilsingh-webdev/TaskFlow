import { Search, Bell, Home, ListChecks, Users, Calendar, Settings, Layers } from "lucide-react";
import { previewColumns } from "../../Data/landingData";

const sideItems = [
  { icon: Home, label: "Home", active: true },
  { icon: ListChecks, label: "My Tasks" },
  { icon: Users, label: "Team" },
  { icon: Calendar, label: "Calendar" },
  { icon: Settings, label: "Settings" },
];

function MiniCard({ task }) {
  return (
    <div className="mini-card rounded-md bg-white p-2 shadow-sm">
      <div className={`mb-1.5 h-0.5 w-5 rounded ${task.bar}`} />
      <p className="text-[10px] font-semibold text-slate-800">{task.title}</p>
      <div className="mt-1.5 flex items-center gap-1 text-[8px] text-slate-500">
        <span className="grid h-3.5 w-3.5 place-items-center rounded-full bg-indigo-200 text-[6px] font-bold text-indigo-700">
          {task.user[0]}
        </span>
        {task.user}
      </div>
      <p className="mt-1 text-[8px] text-slate-400">{task.date}</p>
    </div>
  );
}

// Static mini dashboard (sirf dikhane ke liye, koi logic nahi)
export default function HeroPreview() {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-xl shadow-indigo-100">
      {/* top bar */}
      <div className="flex items-center gap-3 border-b border-slate-100 px-4 py-2.5">
        <span className="flex items-center gap-1 text-[11px] font-bold text-slate-900">
          <Layers size={12} className="text-indigo-600" /> TaskFlow
        </span>
        <div className="flex flex-1 items-center gap-1 rounded-md bg-slate-50 px-2 py-1 text-[9px] text-slate-400">
          <Search size={9} /> Search tasks...
        </div>
        <Bell size={11} className="text-slate-400" />
        <span className="text-[9px] font-medium text-slate-700">Alex Carter</span>
      </div>

      <div className="flex">
        {/* sidebar */}
        <aside className="hidden w-28 shrink-0 space-y-1 border-r border-slate-100 p-2 sm:block">
          {sideItems.map(({ icon: Icon, label, active }) => (
            <div key={label}
              className={`flex items-center gap-1.5 rounded-md px-2 py-1.5 text-[9px] ${
                active ? "bg-indigo-50 font-semibold text-indigo-600" : "text-slate-500"}`}>
              <Icon size={10} /> {label}
            </div>
          ))}
        </aside>

        {/* board */}
        <div className="flex-1 p-3">
          <div className="mb-2 flex items-center justify-between">
            <div>
              <p className="text-[11px] font-bold text-slate-900">My Team</p>
              <p className="text-[8px] text-slate-400">Project Alpha</p>
            </div>
            <span className="rounded bg-indigo-600 px-2 py-1 text-[8px] font-medium text-white">+ Add Task</span>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {previewColumns.map((col) => (
              <div key={col.title} className={`rounded-lg p-1.5 ${col.color}`}>
                <div className="mb-1.5 flex justify-between px-1 text-[9px] font-semibold text-slate-700">
                  {col.title} <span className="text-slate-400">{col.count}</span>
                </div>
                <div className="space-y-1.5">
                  {col.tasks.map((t) => <MiniCard key={t.title} task={t} />)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
