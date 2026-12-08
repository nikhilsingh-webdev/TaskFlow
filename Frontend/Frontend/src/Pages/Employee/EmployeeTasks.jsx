import { useEffect, useRef, useState } from "react";
import { ListChecks, Clock, CheckCircle2, CalendarDays, Inbox } from "lucide-react";
import StatCard from "../../Component/AdminComponent/StatCard";
import ProgressBar from "../../Component/AdminComponent/ProgressBar";
import { PriorityBadge } from "../../Component/AdminComponent/Badges";

import { useAuth } from "../../Context/AuthContext";
import { formatDate } from "../../Utils/format";
import { gsap, useGSAP, withMotion } from "../../Utils/gsapSetup";

const tabs = [
  { key: "ALL", label: "All" },
  { key: "TODO", label: "To Do" },
  { key: "IN_PROGRESS", label: "In Progress" },
  { key: "DONE", label: "Done" },
];

const selectStyle = {
  TODO: "bg-slate-100 text-slate-700",
  IN_PROGRESS: "bg-indigo-50 text-indigo-700",
  DONE: "bg-green-50 text-green-700",
};

// Task ka "Overdue" / "Today" tag
const dueTag = (task) => {
  if (task.status === "DONE") return null;
  const today = new Date().setHours(0, 0, 0, 0);
  const due = new Date(task.workDate).setHours(0, 0, 0, 0);
  if (due < today) return { text: "Overdue", cls: "bg-red-50 text-red-600" };
  if (due === today) return { text: "Today", cls: "bg-amber-50 text-amber-600" };
  return null;
};

export default function EmployeeTasks() {
  const root = useRef(null);
  const { user } = useAuth();
  const [tab, setTab] = useState("ALL");

  const [mytask, setMytask] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadmyTask = async () => {
      try {
        const res = await fetch('http://localhost:8080/getmytask', {
          headers: { Authorization: `Bearer ${localStorage.getItem("tf_token")}` },
        });
        const data = await res.json();
       setMytask(data)
        if (!res.ok) {
          setError(data?.message || "No Task is assigne to you ");
          return;
        }
         
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    }
    loadmyTask();
  }, []);

  // const handleStatusChange = async() => {

  //   setMytask((prev) => prev.map((t) => (t.id === id ? { ...t, status } : t)));
  // };
  
    const handleStatusChange = async(id, status) => {
      try {
        const res = await fetch(`http://localhost:8080/tasks/${id}/status`, {
          method: "PATCH",
          headers: {
            "Content-Type" : "application/json",
            Authorization : `Bearer ${localStorage.getItem("tf_token")}`
          },
          body: JSON.stringify({status})
        });

        if (!res.ok) {
      const data = await res.json().catch(() => null);
      setError(data?.message || "Status update nahi ho paya");
      return;
    }
       
        setMytask((prev) => prev.map((t) => (t.id === id ? {...t, status} : t)));
      } catch (error) {
        console.log(error);
      }
    };


  const count = (status) => mytask.filter((t) => t.status === status).length;
  const done = count("DONE");
  const progress = mytask.length ? Math.round((done / mytask.length) * 100) : 0;
  const visible = tab === "ALL" ? mytask : mytask.filter((t) => t.status === tab);

  // Cards aur rows sequence mein aate hain (tab badalne pe rows dobara)
  useGSAP(
    () => {
      withMotion(() => {
        gsap.from(".stat-card", { y: 24, opacity: 0, duration: 0.6, stagger: 0.1, ease: "power3.out", clearProps: "all" });
      });
    },
    { scope: root }
  );
  useGSAP(
    () => {
      withMotion(() => {
        gsap.from(".task-row", { y: 14, opacity: 0, duration: 0.4, stagger: 0.05, ease: "power3.out", clearProps: "all" });
      });
    },
    { scope: root, dependencies: [tab, loading] }
  );

  return (
    <div ref={root} className="page space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Hi, {user.name.split(" ")[0]} 👋</h1>
        <p className="text-sm text-slate-500">Here are the tasks assigned to you. Update the status as you work.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard icon={ListChecks} label="Assigned to me" end={mytask.length} note="Total tasks" tone="indigo" />
        <StatCard icon={Clock} label="In Progress" end={count("IN_PROGRESS")} note="Currently working on" tone="amber" />
        <StatCard icon={CheckCircle2} label="Completed" end={done} note="Marked as Done" tone="green" />
      </div>

      {mytask.length > 0 && (
        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
          <div className="mb-2 flex items-center justify-between text-sm">
            <span className="font-medium text-slate-800">Your overall progress</span>
            <span className="text-xs font-semibold text-slate-600">{progress}%</span>
          </div>
          <ProgressBar value={progress} />
        </div>
      )}

      {/* Filter tabs */}
      {error && <p className="rounded-lg bg-red-50 px-4 py-2.5 text-sm text-red-600">{error}</p>}
      {loading && <p className="text-sm text-slate-500">Loading tasks...</p>}
      <div className="flex flex-wrap gap-2">
        {tabs.map((t) => {
          const total = t.key === "ALL" ? mytask.length : count(t.key);
          const active = tab === t.key;
          return (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition ${active ? "bg-indigo-600 text-white shadow" : "bg-white text-slate-600 hover:bg-slate-100"
                }`}
            >
              {t.label}{" "}
              <span className={`ml-1 rounded-full px-1.5 text-xs ${active ? "bg-white/20" : "bg-slate-100"}`}>{total}</span>
            </button>
          );
        })}
      </div>

      {/* Task list */}
      <div className="overflow-x-auto rounded-2xl border border-slate-100 bg-white shadow-sm">
        <div className="min-w-[720px]">
          <div className="grid grid-cols-[2.5fr_1.5fr_1fr_1fr_1.3fr] border-b border-slate-100 px-6 py-3 text-xs font-semibold uppercase tracking-wide text-slate-400">
            <span>Task</span><span>Project</span><span>Priority</span><span>Work date</span><span>Status</span>
          </div>

          {visible.map((t) => {
            const tag = dueTag(t);
            return (
              <div
                key={t.id}
                className="task-row grid grid-cols-[2.5fr_1.5fr_1fr_1fr_1.3fr] items-center border-b border-slate-50 px-6 py-4 text-sm last:border-0 hover:bg-slate-50/70"
              >
                <div className="pr-4">
                  <p className="font-medium text-slate-900">{t.title}</p>
                  <p className="mt-0.5 line-clamp-1 text-xs text-slate-400">{t.description}</p>
                </div>
                <span className="pr-4 text-slate-600">{t.projectName}</span>
                <span><PriorityBadge priority={t.priority} /></span>
                <span className="flex flex-col items-start gap-1 text-slate-600">
                  <span className="flex items-center gap-1"><CalendarDays size={14} /> {formatDate(t.workDate)}</span>
                  {tag && <span className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${tag.cls}`}>{tag.text}</span>}
                </span>
                <select
                  value={t.status}
                  onChange={(e) => handleStatusChange(t.id, e.target.value)}
                  aria-label={`Status of ${t.title}`}
                  className={`w-full max-w-36 cursor-pointer rounded-lg border-0 px-3 py-2 text-xs font-semibold outline-none ring-1 ring-slate-200 focus:ring-2 focus:ring-indigo-300 ${selectStyle[t.status]}`}
                >
                  <option value="TODO">To Do</option>
                  <option value="IN_PROGRESS">In Progress</option>
                  <option value="DONE">Done</option>
                </select>
              </div>
            );
          })}

          {visible.length === 0 && (
            <div className="flex flex-col items-center gap-2 py-14 text-slate-400">
              <Inbox size={32} />
              <p className="text-sm">
                {mytask.length === 0 ? "No tasks assigned to you yet." : "No tasks in this tab."}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
