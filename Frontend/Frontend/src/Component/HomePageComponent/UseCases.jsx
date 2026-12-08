import { useCases } from "../../Data/landingData";

export default function UseCases() {
  return (
    <section id="usecases" className="bg-white py-20">
      <div className="mx-auto max-w-6xl px-6 text-center">
        <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-600">
          Use Cases
        </span>
        <h2 className="mt-4 text-3xl font-bold text-slate-900">Built for every kind of team</h2>
        <p className="mt-2 text-slate-500">Whatever your work looks like, TaskFlow fits right in.</p>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {useCases.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="rounded-2xl border border-slate-100 p-6 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-indigo-50 text-indigo-600">
                <Icon size={22} />
              </div>
              <h3 className="mt-4 font-semibold text-slate-900">{title}</h3>
              <p className="mt-2 text-sm text-slate-500">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}