import { CheckCircle2 } from "lucide-react";

export default function PricingCard({ name, desc, price, features, popular }) {
  return (
    <div
      className={`relative h-full rounded-2xl bg-white p-6 transition duration-300 hover:-translate-y-1.5 hover:shadow-xl ${
        popular ? "border-2 border-indigo-600 shadow-lg shadow-indigo-100" : "border border-slate-200"
      }`}
    >
      {popular && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-indigo-600 px-3 py-1 text-xs font-medium text-white">
          Most Popular
        </span>
      )}
      <h3 className="font-semibold text-slate-900">{name}</h3>
      <p className="mt-1 min-h-10 text-sm text-slate-500">{desc}</p>
      <p className="mt-4 text-3xl font-bold text-slate-900">
        ${price} <span className="text-sm font-normal text-slate-400">/month</span>
      </p>
      <ul className="my-6 space-y-3">
        {features.map((f) => (
          <li key={f} className="flex items-center gap-2 text-sm text-slate-600">
            <CheckCircle2 size={16} className="text-indigo-600" /> {f}
          </li>
        ))}
      </ul>
      <a
        href="/register"
        className={`block rounded-lg py-2.5 text-center text-sm font-medium transition active:scale-95 ${
          popular
            ? "bg-indigo-600 text-white hover:bg-indigo-700"
            : "border border-slate-200 text-slate-700 hover:bg-slate-50"
        }`}
      >
        Get Started
      </a>
    </div>
  );
}
