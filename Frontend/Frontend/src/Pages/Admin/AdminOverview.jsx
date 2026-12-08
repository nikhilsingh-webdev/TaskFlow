import { useEffect, useRef, useState } from "react";
import { FolderKanban, ListTodo, CheckCircle2, AlertTriangle } from "lucide-react";
import StatCard from "../../Component/AdminComponent/StatCard";
import ProgressBar from "../../Component/AdminComponent/ProgressBar";
import Avatar from "../../Component/AdminComponent/Avatar";
import { useAuth } from "../../Context/AuthContext";
import { gsap, useGSAP, withMotion } from "../../Utils/gsapSetup";

const statusText = {
  TODO: "To Do",
  IN_PROGRESS: "In Progress",
  DONE: "Done",
};

export default function AdminOverview() {
  const root = useRef(null);
  const { user } = useAuth();
  const [error, setError] = useState("");
  const [project, setProject] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      const headers = { Authorization: `Bearer ${localStorage.getItem("tf_token")}` };
      try {
        const resProject = await fetch("http://localhost:8080/api/project/getproject", { headers });
        const resTask = await fetch("http://localhost:8080/getTask", { headers });

        if (!resProject.ok || !resTask.ok) {
          setError("Due to some issue Data is Not Loading");
          return;
        }
        setProject(await resProject.json());
        setTasks(await resTask.json());
      } catch (error) {
        console.log(error);
        setError("Due to some issue it is not connected to server");
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  const today = new Date().setHours(0, 0, 0, 0);
  const done = tasks.filter((t) => t.status === "DONE").length;
  const overdue = tasks.filter(
    (t) => t.status !== "DONE" && new Date(t.workDate).setHours(0, 0, 0, 0) < today
  ).length;

  const getProjectStats = (p) => {
    const list = tasks.filter((t) => t.projectName === p.project_name);
    const finished = list.filter((t) => t.status === "DONE").length;
    const progress = list.length ? Math.round((finished / list.length) * 100) : 0;
    return { done: finished, total: list.length, progress };
  };

  const recent = [...tasks].sort((a, b) => b.id - a.id).slice(0, 6);

  useGSAP(
    () => {
      withMotion(() => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.from(".stat-card", { y: 24, opacity: 0, duration: 0.6, stagger: 0.1, clearProps: "all" })
          .from(".panel", { y: 24, opacity: 0, duration: 0.6, stagger: 0.12, clearProps: "all" }, "-=0.3")
          .from(".activity-item", { x: 20, opacity: 0, duration: 0.4, stagger: 0.08, clearProps: "all" }, "-=0.3");
      });
    },
    { scope: root, dependencies: [loading] }
  );

  const date = new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });

  return (
    <div ref={root} className="page space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Welcome back, {user.name.split(" ")[0]} 👋</h1>
        <p className="text-sm text-slate-500">{date} · Here's what's happening across your projects.</p>
      </div>

      {error && <p className="rounded-lg bg-red-50 px-4 py-2.5 text-sm text-red-600">{error}</p>}
      {loading && <p className="text-sm text-slate-500">Loading...</p>}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={FolderKanban} label="Total Projects" end={project.length} note="Currently running" tone="indigo" />
        <StatCard icon={ListTodo} label="Active Tasks" end={tasks.length - done} note="To Do + In Progress" tone="amber" />
        <StatCard icon={CheckCircle2} label="Completed" end={done} note="Tasks marked Done" tone="green" />
        <StatCard icon={AlertTriangle} label="Overdue" end={overdue} note="Past work date" tone="red" />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <section className="panel rounded-2xl border border-slate-100 bg-white p-6 shadow-sm lg:col-span-2">
          <h2 className="font-semibold text-slate-900">Project Progress</h2>
          <div className="mt-5 space-y-5">
            {project.map((p) => {
              const { done, total, progress } = getProjectStats(p);
              return (
                <div key={p.id}>
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span className="font-medium text-slate-800">{p.project_name}</span>
                    <span className="text-xs text-slate-500">{done}/{total} tasks · {progress}%</span>
                  </div>
                  <ProgressBar value={progress} />
                </div>
              );
            })}
          </div>
        </section>

        <section className="panel rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
          <h2 className="font-semibold text-slate-900">Recent Activity</h2>
          <ul className="mt-5 space-y-4">
            {recent.map((t) => (
              <li key={t.id} className="activity-item flex gap-3">
                <Avatar name={t.assigneeName || "?"} />
                <div>
                  <p className="text-sm text-slate-600">
                    <span className="font-semibold text-slate-800">{t.assigneeName}</span> ko "{t.title}" assign hai
                  </p>
                  <p className="text-xs text-slate-400">{statusText[t.status]} · {t.projectName}</p>
                </div>
              </li>
            ))}
            {!loading && recent.length === 0 && (
              <p className="text-sm text-slate-400">Abhi koi activity nahi hai.</p>
            )}
          </ul>
        </section>
      </div>
    </div>
  );
}