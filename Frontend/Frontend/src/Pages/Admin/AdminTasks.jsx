import { useEffect, useRef, useState } from "react";
import { Plus } from "lucide-react";
import TaskCard from "../../Component/AdminComponent/TaskCard";
import TaskModal from "../../Component/AdminComponent/TaskModal";
import { projects } from "../../Data/adminData";
import { gsap, useGSAP, withMotion } from "../../Utils/gsapSetup";

const columns = [
  { status: "TODO", title: "To Do", bg: "bg-slate-100/70" },
  { status: "IN_PROGRESS", title: "In Progress", bg: "bg-indigo-50/70" },
  { status: "DONE", title: "Done", bg: "bg-green-50/70" },
];

export default function AdminTasks() {
  const root = useRef(null);
  const [projectId, setProjectId] = useState("all");
  const [modal, setModal] = useState({ open: false, task: null });
  const [task, setTask] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadTask = async () => {
      try {
        const res = await fetch('http://localhost:8080/getTask', {
          headers: { Authorization: `Bearer ${localStorage.getItem("tf_token")}` },
        });
        const data = await res.json();
        if (!res.ok) {
          setError(data?.message || "Task is not found");
        }
        setTask(data);
      } catch (error) {
        console.log("Database connection failed", error)
      } finally {
        setLoading(false)
      }
    }
    loadTask();
  }, [])


  const visible = projectId === "all" ? task : task.filter((t) => t.projectId === Number(projectId));

  // Cards ek-ek karke aate hain (project filter badalne pe dobara)
  useGSAP(
    () => {
      withMotion(() => {
        gsap.from(".task-card", { y: 18, opacity: 0, duration: 0.45, stagger: 0.04, ease: "power3.out", clearProps: "all" });
      });
    },
    { scope: root, dependencies: [projectId] }
  );

  return (
    <div ref={root} className="page space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Tasks</h1>
          <p className="text-sm text-slate-500">Assign work to employees and track status.</p>
        </div>
        <div className="flex items-center gap-3">
          <select
            value={projectId}
            onChange={(e) => setProjectId(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-700 outline-none focus:border-indigo-500"
          >
            <option value="all">All projects</option>
            {projects.map((p) => <option key={p.id} value={p.id}>{p.title}</option>)}
          </select>
          <button
            onClick={() => setModal({ open: true, task: null })}
            className="flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 active:scale-95"
          >
            <Plus size={18} /> Add Task
          </button>
        </div>
      </div>

      {error && <p className="rounded-lg bg-red-50 px-4 py-2.5 text-sm text-red-600">{error}</p>}
      {loading && <p className="text-sm text-slate-500">Loading tasks...</p>}

      <div className="grid gap-5 lg:grid-cols-3">
        {columns.map((col) => {
          const list = visible.filter((t) => t.status === col.status);
          return (
            <div key={col.status} className={`rounded-2xl p-4 ${col.bg}`}>
              <div className="mb-3 flex items-center gap-2">
                <h3 className="font-semibold text-slate-800">{col.title}</h3>
                <span className="rounded-full bg-white px-2 py-0.5 text-xs font-medium text-slate-500">{list.length}</span>
              </div>
              <div className="space-y-3">
                {list.map((t) => (
                  <TaskCard key={t.id} task={t} onClick={() => setModal({ open: true, task: t })} />
                ))}
                {list.length === 0 && <p className="py-6 text-center text-sm text-slate-400">No tasks here</p>}
              </div>
            </div>
          );
        })}
      </div>

      {modal.open && (
        <TaskModal
          task={modal.task}
          onClose={() => setModal({ open: false, task: null })}
          onSaved={(saved) => 
            setTask((prev) => 
              prev.some((t) => t.id === saved.id ) ? prev.map((t) => (t.id === saved.id ? saved:t)): [...prev, saved])}
          onDelete={(id) => setTask((prev) => prev.filter((t) => t.id !== id))}
        />
      )}
    </div>
  );
}
