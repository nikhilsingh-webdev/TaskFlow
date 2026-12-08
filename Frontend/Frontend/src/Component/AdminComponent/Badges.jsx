const priorityStyle = {
  HIGH: "bg-red-50 text-red-600",
  MEDIUM: "bg-amber-50 text-amber-600",
  LOW: "bg-green-50 text-green-600",
};
const statusStyle = {
  TODO: ["To Do", "bg-slate-100 text-slate-600"],
  IN_PROGRESS: ["In Progress", "bg-indigo-50 text-indigo-600"],
  DONE: ["Done", "bg-green-50 text-green-600"],
};

export function PriorityBadge({ priority }) {
  const label = priority[0] + priority.slice(1).toLowerCase();
  return <span className={`rounded-md px-2 py-0.5 text-xs font-medium ${priorityStyle[priority]}`}>{label}</span>;
}

export function StatusBadge({ status }) {
  const [label, style] = statusStyle[status];
  return <span className={`rounded-md px-2 py-0.5 text-xs font-medium ${style}`}>{label}</span>;
}
