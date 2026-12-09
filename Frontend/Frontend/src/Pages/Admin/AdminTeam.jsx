import { Copy } from "lucide-react";
import Avatar from "../../Component/AdminComponent/Avatar";
import Reveal from "../../Component/HomePageComponent/Reveal";
import { employees, tasks } from "../../Data/adminData";
import { useEffect, useState } from "react";

export default function AdminTeam() {

  const[team, setTeam] = useState([]);
  const[company, setCompany] = useState(null);
  const[copied, setCopied] = useState(false);
  const[error, setError] = useState("");
  const[loading, setLoading] = useState(true);

  useEffect(() => {
    const loadteam = async() => {
 
      const headers = {Authorization: `Bearer ${localStorage.getItem("tf_token")}`};

      try {
        const employees = await fetch('http://localhost:8080/api/admin/employees', { headers });
        const data = await employees.json();

        if(!employees.ok){
          setError(data?.message || "user Are not fetch by database");
          return;
        }
        setTeam(data);

        // Company code share karne ke liye admin ki apni company
        const companyRes = await fetch('http://localhost:8080/api/admin/company', { headers });
        if(companyRes.ok){
          setCompany(await companyRes.json());
        }
      } catch (error) {
        setError("failed to connect with backend", error);
      } finally {
        setLoading(false);
      }
    }
    loadteam();
  }, []);

  const handleCopy = async () => {
    if(!company?.companyCode) return;
    try {
      await navigator.clipboard.writeText(company.companyCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="page space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Team</h1>
          <p className="text-sm text-slate-500">Your employees and their current workload.</p>
        </div>
      
      </div>

      <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Company code</p>
        <div className="mt-2 flex items-center gap-3">
          <span className="rounded-lg bg-slate-100 px-3 py-1.5 font-mono text-lg font-bold tracking-widest text-slate-800">
            {company?.companyCode || "..."}
          </span>
          <button
            type="button"
            onClick={handleCopy}
            className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 active:scale-95"
          >
            <Copy size={16} /> {copied ? "Copied" : "Copy"}
          </button>
        </div>
        <p className="mt-2 text-sm text-slate-500">
          Share this code with your employees so they can join {company?.name || "your company"}.
        </p>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-100 bg-white shadow-sm">
        <div className="min-w-[640px]">
          <div className="grid grid-cols-[2fr_1fr_1fr_1fr] border-b border-slate-100 px-6 py-3 text-xs font-semibold uppercase tracking-wide text-slate-400">
            <span>Employee</span><span>Role</span><span>Active tasks</span><span>Completed</span>
          </div>
          <Reveal y={16} stagger={0.07} start="top 95%">
            {team.map((e) => {
              const mine = tasks.filter((t) => t.assigneeId === e.id);
              const active = mine.filter((t) => t.status !== "DONE").length;
              return (
                <div
                  key={e.id}
                  className="grid grid-cols-[2fr_1fr_1fr_1fr] items-center border-b border-slate-50 px-6 py-4 text-sm transition last:border-0 hover:bg-slate-50"
                >
                  <div className="flex items-center gap-3">
                    <Avatar name={e.name} size="h-10 w-10" text="text-sm" />
                    <div>
                      <p className="font-medium text-slate-900">{e.name}</p>
                      <p className="text-xs text-slate-400">{e.email}</p>
                    </div>
                  </div>
                  <span><span className="rounded-md bg-indigo-50 px-2 py-0.5 text-xs font-medium text-indigo-600">Employee</span></span>
                  <span className="font-medium text-slate-700">{active}</span>
                  <span className="font-medium text-slate-700">{mine.length - active}</span>
                </div>
              );
            })}
          </Reveal>
        </div>
      </div>
    </div>
  );
}
