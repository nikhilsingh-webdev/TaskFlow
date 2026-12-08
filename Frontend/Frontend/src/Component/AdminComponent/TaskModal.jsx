import { useEffect, useRef, useState } from "react";
import { X, Trash2 } from "lucide-react";
import { gsap, useGSAP, withMotion } from "../../Utils/gsapSetup";

const inputClass =
  "w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100";

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-slate-700">{label}</span>
      {children}
    </label>
  );
}

const emptyForm = {
  title: "",
  description: "",
  projectId: "",
  assigneeId: "",
  status: "TODO",
  priority: "MEDIUM",
  workDate: "",
};

export default function TaskModal({ task, onClose, onSaved, onDelete }) {
  const root = useRef(null);

  const [form, setForm] = useState(
    task
      ? {
        title: task.title ?? "",
        description: task.description ?? "",
        projectId: task.projectId ?? "",
        assigneeId: task.assigneeId ?? "",
        status: task.status ?? "TODO",
        priority: task.priority ?? "MEDIUM",
        workDate: task.workDate ?? "",
      }
      : emptyForm
  );
  const [projectList, setProjectList] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [formError, setFormError] = useState("");
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const { contextSafe } = useGSAP(
    () => {
      withMotion(() => {
        gsap.from(".modal-overlay", { opacity: 0, duration: 0.25 });
        gsap.from(".modal-panel", { y: 30, scale: 0.96, opacity: 0, duration: 0.35, ease: "power3.out" });
      });
    },
    { scope: root }
  );

  const close = contextSafe(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return onClose();
    gsap.to(".modal-panel", { y: 20, scale: 0.97, opacity: 0, duration: 0.2 });
    gsap.to(".modal-overlay", { opacity: 0, duration: 0.2, onComplete: onClose });
  });

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  useEffect(() => {
    const loadlist = async () => {
      const headers = { Authorization: `Bearer ${localStorage.getItem("tf_token")}` };
      try {
        const resProject = await fetch("http://localhost:8080/api/project/getproject", { headers });
        if (resProject.ok) setProjectList(await resProject.json());

        const resEmployee = await fetch("http://localhost:8080/api/admin/employees", { headers });
        if (resEmployee.ok) setEmployees(await resEmployee.json());
      } catch (error) {
        console.log(error);
      }
    };
    loadlist();
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    setFormError("");
    setSaving(true);
    try {
      const url = task
        ? `http://localhost:8080/edittask/${task.id}`
        : "http://localhost:8080/addTask";
        
      const res = await fetch(url, {
        method: task ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("tf_token")}`,
        },
        body: JSON.stringify({
          title: form.title.trim(),
          description: form.description.trim(),
          project: Number(form.projectId),
          assignee: Number(form.assigneeId),
          status: form.status,
          priority: form.priority,
          workDate: form.workDate,
        }),
      });

      const data = await res.json().catch(() => null);
      if (!res.ok) {
        setFormError(data?.message || `Task save nahi ho paya (status ${res.status})`);
        return;
      }

      onSaved(data);
      close();
    } catch (error) {
      console.log(error);
      setFormError("Server se connect nahi ho paya. Backend chal raha hai?");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Is task ko delete karna hai?")) return;
    setFormError("");
    try {
      const res = await fetch(`http://localhost:8080/tasks/${task.id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${localStorage.getItem("tf_token")}` },
      });

      if (!res.ok) {
        setFormError(`Task delete nahi ho paya (status ${res.status})`);
        return;
      }

      onDelete(task.id);
      close();
    } catch (error) {
      console.log(error);
      setFormError("Server se connect nahi ho paya. Backend chal raha hai?");
    }
  };

  return (
    <div ref={root} className="fixed inset-0 z-50 grid place-items-center p-4">
      <div onClick={close} className="modal-overlay absolute inset-0 bg-slate-900/50" />

      <form
        onSubmit={handleSave}
        className="modal-panel relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl"
      >
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900">{task ? "Edit Task" : "Create Task"}</h2>
          <button type="button" onClick={close} className="text-slate-400 hover:text-slate-700" aria-label="Close">
            <X size={20} />
          </button>
        </div>

        <div className="space-y-4">
          <Field label="Title">
            <input name="title" value={form.title} onChange={handleChange} className={inputClass} placeholder="Task title" required />
          </Field>
          <Field label="Description">
            <textarea name="description" value={form.description} onChange={handleChange} rows={3} className={inputClass} placeholder="What needs to be done?" />
          </Field>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Project">
              <select name="projectId" value={form.projectId} onChange={handleChange} className={inputClass} required>
                <option value="">Select project</option>
                {projectList.map((p) => (
                  <option key={p.id} value={p.id}>{p.project_name}</option>
                ))}
              </select>
            </Field>
            <Field label="Assign to">
              <select name="assigneeId" value={form.assigneeId} onChange={handleChange} className={inputClass} required>
                <option value="">Select employee</option>
                {employees.map((e) => (
                  <option key={e.id} value={e.id}>{e.name}</option>
                ))}
              </select>
            </Field>
            <Field label="Priority">
              <select name="priority" value={form.priority} onChange={handleChange} className={inputClass}>
                <option value="HIGH">High</option>
                <option value="MEDIUM">Medium</option>
                <option value="LOW">Low</option>
              </select>
            </Field>
            <Field label="Work date">
              <input type="date" name="workDate" value={form.workDate} onChange={handleChange} className={inputClass} required />
            </Field>
            <Field label="Status">
              <select name="status" value={form.status} onChange={handleChange} className={inputClass}>
                <option value="TODO">To Do</option>
                <option value="IN_PROGRESS">In Progress</option>
                <option value="DONE">Done</option>
              </select>
            </Field>
          </div>
        </div>

        {formError && (
          <p className="mt-4 rounded-lg bg-red-50 px-4 py-2.5 text-sm text-red-600">{formError}</p>
        )}

        <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
          {task ? (
            <button
              type="button"
              onClick={handleDelete}
              className="flex items-center gap-1.5 text-sm font-medium text-red-600 hover:text-red-700"
            >
              <Trash2 size={16} /> Delete
            </button>
          ) : (
            <span />
          )}
          <div className="flex gap-3">
            <button
              type="button"
              onClick={close}
              className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 active:scale-95 disabled:opacity-60"
            >
              {saving ? "Saving..." : "Save Task"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}