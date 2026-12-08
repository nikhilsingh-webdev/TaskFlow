import { CalendarDays } from "lucide-react";
import Avatar from "./Avatar";
import { PriorityBadge } from "./Badges";

import { formatDate } from "../../Utils/format";

export default function TaskCard({ task, onClick }) {

  return (
    <button
      onClick={onClick}
      className="task-card w-full rounded-xl border border-slate-100 bg-white p-4 text-left shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-indigo-100 hover:shadow-md"
    >
      <p className="text-[11px] font-medium text-indigo-600">{task.projectName}</p>
      <h4 className="mt-1 text-sm font-semibold text-slate-900">{task.title}</h4>
      <div className="mt-2"><PriorityBadge priority={task.priority} /></div>
      <div className="mt-3 flex items-center justify-between text-xs text-slate-500">
        <span className="flex items-center gap-1"><CalendarDays size={13} /> {formatDate(task.workDate)}</span>
        {task.assigneeName && (
          <span className="flex items-center gap-1.5">
            <Avatar name={task.assigneeName} size="h-6 w-6" text="text-[10px]" /> {task.assigneeName.split(" ")[0]}
          </span>
        )}
      </div>
    </button>
  );
}
