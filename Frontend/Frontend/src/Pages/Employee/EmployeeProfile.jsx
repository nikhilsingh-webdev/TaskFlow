import { useState } from "react";
import { User, Mail, Lock } from "lucide-react";
import Avatar from "../../Component/AdminComponent/Avatar";
import InputField from "../../Component/AuthComponent/InputField";
import { employees, tasks } from "../../Data/adminData";
import { useAuth } from "../../Context/AuthContext";

export default function EmployeeProfile() {
  const { user } = useAuth();
  const [name, setName] = useState(user.name);
  const [passwords, setPasswords] = useState({ current: "", next: "", confirm: "" });

  // Demo stats (baad mein API se)
  const me = employees.find((e) => e.email === user.email);
  const mine = tasks.filter((t) => t.assigneeId === me?.id);
  const done = mine.filter((t) => t.status === "DONE").length;

  const handlePassword = (e) => setPasswords({ ...passwords, [e.target.name]: e.target.value });

  const handleSave = (e) => {
    e.preventDefault();
    // TODO: yahan apna logic likho (name update + password change API)
  };

  return (
    <div className="page grid gap-6 lg:grid-cols-3">
      {/* Left: profile card */}
      <div className="rounded-2xl border border-slate-100 bg-white p-6 text-center shadow-sm">
        <div className="flex justify-center">
          <Avatar name={user.name} size="h-24 w-24" text="text-3xl" />
        </div>
        <h2 className="mt-4 text-lg font-bold text-slate-900">{user.name}</h2>
        <p className="text-sm text-slate-500">{user.email}</p>
        <span className="mt-3 inline-block rounded-md bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-600">
          {user.role === "ADMIN" ? "Admin" : "Employee"}
        </span>

        <div className="mt-6 grid grid-cols-2 divide-x divide-slate-100 rounded-xl bg-slate-50 py-4">
          <div>
            <p className="text-xl font-bold text-slate-900">{mine.length}</p>
            <p className="text-xs text-slate-500">Tasks</p>
          </div>
          <div>
            <p className="text-xl font-bold text-slate-900">{done}</p>
            <p className="text-xs text-slate-500">Completed</p>
          </div>
        </div>
      </div>

      {/* Right: edit form */}
      <form onSubmit={handleSave} className="space-y-6 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm lg:col-span-2">
        <div>
          <h2 className="font-semibold text-slate-900">Edit Profile</h2>
          <div className="mt-4 space-y-4">
            <InputField icon={User} name="name" placeholder="Full name" value={name} onChange={(e) => setName(e.target.value)} />
            <InputField icon={Mail} type="email" name="email" value={user.email} disabled readOnly />
          </div>
        </div>

        <div>
          <h2 className="font-semibold text-slate-900">Change Password</h2>
          <div className="mt-4 space-y-4">
            <InputField icon={Lock} type="password" name="current" placeholder="Current password" value={passwords.current} onChange={handlePassword} />
            <InputField icon={Lock} type="password" name="next" placeholder="New password" value={passwords.next} onChange={handlePassword} />
            <InputField icon={Lock} type="password" name="confirm" placeholder="Confirm new password" value={passwords.confirm} onChange={handlePassword} />
          </div>
        </div>

        <div className="flex justify-end">
          <button type="submit" className="rounded-lg bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 active:scale-95">
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
}
