import { useEffect, useState } from "react";
import { Plus, X } from "lucide-react";
import ProjectCard from "../../Component/AdminComponent/ProjectCard";
import Reveal from "../../Component/HomePageComponent/Reveal";

const emptyForm = { title: "", clientName: "", description: "", deadline: "" };

export default function AdminProjects() {
  const [projectList, setProjectList] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [loadError, setLoadError] = useState("");
  const [formError, setFormError] = useState("");

  const toUi = (p) => ({
    id: p.id,
    title: p.project_name,
    clientName: p.clientName,
    description: p.description,
    deadline: p.date,
    total_task: p.total_task ?? 0,
    completed_task: p.completed_task ?? 0,
    progress: p.total_task ? Math.round((p.completed_task / p.total_task) * 100) : 0,
    members: p.members ?? [],
  });

  const getStats = (p) => {
    const list = tasks.filter((t) => t.projectName === p.title);
    const done = list.filter((t) => t.status === "DONE").length;
    const progress = list.length ? Math.round((done / list.length) * 100) : 0;
    return { total_task: list.length, completed_task: done, progress };
  };

  const authHeaders = () => ({
    "Content-Type": "application/json",
    Authorization: `Bearer ${localStorage.getItem("tf_token")}`,
  });

  useEffect(() => {
    const loadProject = async () => {
      try {
        const res = await fetch("http://localhost:8080/api/project/getproject", { headers: authHeaders() });
        const data = await res.json().catch(() => null);

        if (!res.ok) {
          setLoadError(data?.message || "Error in fetching Data from database");
          return;
        }
        setProjectList(data.map(toUi));

        const resTask = await fetch("http://localhost:8080/getTask", { headers: authHeaders() });
        if (resTask.ok) setTasks(await resTask.json());
      } catch (error) {
        console.error(error);
        setLoadError("Server se connect nahi ho paya. Backend chal raha hai?");
      } finally {
        setLoading(false);
      }
    };
    loadProject();
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const closeForm = () => {
    setShowForm(false);
    setForm(emptyForm);
    setFormError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError("");
    setSaving(true);

    try {
      const res = await fetch("http://localhost:8080/api/project/newproject", {
        method: "POST",
        headers: authHeaders(),
        body: JSON.stringify({
          project_name: form.title.trim(),
          clientName: form.clientName.trim(),
          description: form.description.trim(),
          date: form.deadline,
        }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok) {
        setFormError(
          res.status === 403
            ? "Sirf admin project bana sakta hai"
            : data?.message || "Project nahi ban paya, dobara try karo"
        );
        return;
      }
      setProjectList([toUi(data), ...projectList]);
      closeForm();
    } catch (error) {
      console.error(error);
      setFormError("Project banate waqt error aaya");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="page space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Projects</h1>
          <p className="text-sm text-slate-500">One project per client work. Create tasks day by day inside each.</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 active:scale-95"
        >
          <Plus size={18} /> New Project
        </button>
      </div>

      {loadError && <p className="rounded-lg bg-red-50 px-4 py-2.5 text-sm text-red-600">{loadError}</p>}
      {loading && <p className="text-sm text-slate-500">Loading projects...</p>}

      <Reveal className="grid gap-6 md:grid-cols-2 xl:grid-cols-3" start="top 95%">
        {projectList.map((p) => (
          <ProjectCard key={p.id} project={{ ...p, ...getStats(p) }} />
        ))}
      </Reveal>

      {showForm && (
        <div onClick={closeForm} className="fixed inset-0 z-50 grid place-items-center bg-slate-900/50 p-4">
          <form
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleSubmit}
            className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-5 shadow-2xl sm:p-8"
          >
            <button
              type="button"
              onClick={closeForm}
              aria-label="Close"
              className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
            >
              <X size={20} />
            </button>

            <div className="pr-10">
              <h2 className="text-xl font-bold text-slate-900">Create New Project</h2>
              <p className="mt-1 text-sm text-slate-500">Add your client's work as a new project.</p>
            </div>

            <div className="mt-6 space-y-5">
              <div>
                <label htmlFor="title" className="mb-1.5 block text-sm font-medium text-slate-700">
                  Project name <span className="text-red-500">*</span>
                </label>
                <input
                  id="title"
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  placeholder="e.g. Sharma Traders Website"
                  className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
                  required
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="clientName" className="mb-1.5 block text-sm font-medium text-slate-700">
                    Client name <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="clientName"
                    name="clientName"
                    value={form.clientName}
                    onChange={handleChange}
                    placeholder="e.g. Sharma Traders"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="deadline" className="mb-1.5 block text-sm font-medium text-slate-700">
                    Deadline <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="deadline"
                    type="date"
                    name="deadline"
                    value={form.deadline}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-800 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="description" className="mb-1.5 block text-sm font-medium text-slate-700">
                  Description
                </label>
                <textarea
                  id="description"
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  placeholder="What work has the client asked for?"
                  rows={3}
                  className="w-full resize-none rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
                />
              </div>
            </div>

            {formError && <p className="mt-5 rounded-lg bg-red-50 px-4 py-2.5 text-sm text-red-600">{formError}</p>}

            <div className="mt-8 flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={closeForm}
                className="w-full rounded-lg border border-slate-200 px-5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 sm:w-auto"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="w-full rounded-lg bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 active:scale-95 disabled:opacity-60 sm:w-auto"
              >
                {saving ? "Creating..." : "Create Project"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}