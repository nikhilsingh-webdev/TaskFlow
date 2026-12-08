import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

// Icon + input + (password ke liye show/hide) + error message
export default function InputField({ icon: Icon, type = "text", error, ...rest }) {
  const [show, setShow] = useState(false);
  const isPassword = type === "password";

  return (
    <div>
      <div
        className={`flex h-12 items-center gap-3 rounded-lg border px-4 transition focus-within:ring-2 ${
          error
            ? "border-red-400 bg-red-50/50 focus-within:ring-red-100"
            : "border-slate-200 bg-white focus-within:border-indigo-500 focus-within:ring-indigo-100"
        }`}
      >
        <Icon size={18} className="shrink-0 text-slate-400" />
        <input
          type={isPassword && show ? "text" : type}
          className="h-full w-full bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
          {...rest}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShow(!show)}
            aria-label={show ? "Hide password" : "Show password"}
            className="text-slate-400 hover:text-slate-600"
          >
            {show ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>
      {error && <p className="mt-1.5 text-xs text-red-600">{error}</p>}
    </div>
  );
}
