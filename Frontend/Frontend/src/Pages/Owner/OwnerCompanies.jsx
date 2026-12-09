import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import { formatDate } from "../../Utils/format";

export default function OwnerCompanies() {
  const [companies, setCompanies] = useState([]);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  // Simple debounce: type karne ke 300ms baad hi API call hogi
  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(search), 300);
    return () => clearTimeout(t);
  }, [search]);

  useEffect(() => {
    const loadCompanies = async () => {
      setLoading(true);
      setError("");

      const headers = { Authorization: `Bearer ${localStorage.getItem("tf_token")}` };

      try {
        const url = `http://localhost:8080/api/owner/companies?search=${encodeURIComponent(debouncedSearch)}`;
        const res = await fetch(url, { headers });
        const data = await res.json();

        if (!res.ok) {
          setError(data?.message || "Companies load nahi ho payi");
          return;
        }
        setCompanies(data);
      } catch (err) {
        console.error(err);
        setError("Backend se connect nahi ho paya");
      } finally {
        setLoading(false);
      }
    };
    loadCompanies();
  }, [debouncedSearch]);

  return (
    <div className="page space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Companies</h1>
          <p className="text-sm text-slate-500">
            {companies.length} {companies.length === 1 ? "company" : "companies"} registered on TaskFlow.
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name or code"
            className="w-full rounded-lg border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm text-slate-700 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
          />
        </div>
      </div>

      {error && <p className="rounded-lg bg-red-50 px-4 py-2.5 text-sm text-red-600">{error}</p>}

      <div className="overflow-x-auto rounded-2xl border border-slate-100 bg-white shadow-sm">
        <div className="min-w-[820px]">
          <div className="grid grid-cols-[2fr_1.2fr_1.5fr_2fr_1fr_1.2fr] border-b border-slate-100 px-6 py-3 text-xs font-semibold uppercase tracking-wide text-slate-400">
            <span>Company</span>
            <span>Code</span>
            <span>Owner</span>
            <span>Owner Email</span>
            <span>Employees</span>
            <span>Registered On</span>
          </div>

          {loading ? (
            <p className="px-6 py-6 text-sm text-slate-500">Loading...</p>
          ) : companies.length === 0 ? (
            <p className="px-6 py-6 text-sm text-slate-400">No companies yet.</p>
          ) : (
            companies.map((c) => (
              <div
                key={c.id}
                className="grid grid-cols-[2fr_1.2fr_1.5fr_2fr_1fr_1.2fr] items-center border-b border-slate-50 px-6 py-4 text-sm transition last:border-0 hover:bg-slate-50"
              >
                <span className="font-medium text-slate-900">{c.name}</span>
                <span>
                  <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-xs font-semibold text-slate-700">
                    {c.companyCode}
                  </span>
                </span>
                <span className="font-medium text-slate-800">{c.ownerName}</span>
                <span className="text-slate-500">{c.ownerEmail}</span>
                <span className="font-medium text-slate-700">{c.employeeCount}</span>
                <span className="text-slate-500">{c.createdAt ? formatDate(c.createdAt) : "-"}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
