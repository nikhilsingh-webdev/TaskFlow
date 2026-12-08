import { Layers } from "lucide-react";

export default function Logo({ size = "text-xl" }) {
  return (
    <a href="/" className={`flex items-center gap-2 font-bold text-slate-900 ${size}`}>
      <span className="grid h-8 w-8 place-items-center rounded-lg bg-indigo-600 text-white">
        <Layers size={18} />
      </span>
      TaskFlow
    </a>
  );
}
