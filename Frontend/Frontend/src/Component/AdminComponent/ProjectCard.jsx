import { CalendarDays, CheckSquare, MoreVertical } from "lucide-react";
import Avatar from "./Avatar";
import ProgressBar from "./ProgressBar";
import { formatDate } from "../../Utils/format";

export default function ProjectCard({ project }) {
  const { total_task, completed_task, progress, members } = project;

  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-slate-200/60">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="font-semibold text-slate-900">{project.title}</h3>
          <p className="mt-0.5 text-xs font-medium text-indigo-600">Client: {project.clientName}</p>
        </div>
        <button className="text-slate-400 hover:text-slate-700" aria-label="Project options">
          <MoreVertical size={18} />
        </button>
      </div>

      <p className="mt-3 min-h-10 text-sm text-slate-500">{project.description}</p>

      <div className="mt-5 flex items-center gap-3">
        <ProgressBar value={progress} />
        <span className="text-xs font-semibold text-slate-600">{progress}%</span>
      </div>

      <div className="mt-4 flex items-center gap-4 text-xs text-slate-500">
        <span className="flex items-center gap-1"><CheckSquare size={14} /> {completed_task} / {total_task} tasks</span>
        <span className="flex items-center gap-1"><CalendarDays size={14} /> Due {formatDate(project.deadline)}</span>
      </div>

      <div className="mt-4 flex -space-x-2">
        {members.map((m) => <Avatar key={m.id} name={m.name} />)}
      </div>
    </div>
  );
}