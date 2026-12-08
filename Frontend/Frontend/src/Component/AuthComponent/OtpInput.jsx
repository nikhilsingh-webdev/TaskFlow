import { useEffect, useRef } from "react";

export default function OtpInput({ value, onChange, error, length = 6 }) {
  const refs = useRef([]);
  const digits = Array.from({ length }, (_, i) => value[i] || "");

  const focusBox = (i) => refs.current[i]?.focus();

  useEffect(() => {
    focusBox(0);
  }, []);

  const removeAt = (i) => {
    const arr = value.split("");
    arr.splice(i, 1);
    onChange(arr.join(""));
  };

  const handleChange = (e, i) => {
    const digit = e.target.value.replace(/\D/g, "").slice(-1);

    if (!digit) {
      if (e.target.value === "" && value[i]) removeAt(i);
      return;
    }

    const pos = Math.min(i, value.length);
    const arr = value.split("");
    arr[pos] = digit;
    onChange(arr.join("").slice(0, length));
    if (pos < length - 1) focusBox(pos + 1);
  };

  const handleKeyDown = (e, i) => {
    if (e.key === "Backspace") {
      e.preventDefault();
      if (value[i]) {
        removeAt(i);
      } else if (i > 0) {
        removeAt(i - 1);
        focusBox(i - 1);
      }
    } else if (e.key === "ArrowLeft" && i > 0) {
      focusBox(i - 1);
    } else if (e.key === "ArrowRight" && i < length - 1) {
      focusBox(i + 1);
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, length);
    if (!pasted) return;
    onChange(pasted);
    focusBox(Math.min(pasted.length, length - 1));
  };

  return (
    <div>
      <div className="flex justify-between gap-2 sm:gap-3" onPaste={handlePaste}>
        {digits.map((d, i) => (
          <input
            key={i}
            ref={(el) => (refs.current[i] = el)}
            type="text"
            inputMode="numeric"
            autoComplete="off"
            value={d}
            onChange={(e) => handleChange(e, i)}
            onKeyDown={(e) => handleKeyDown(e, i)}
            onFocus={(e) => e.target.select()}
            aria-label={`OTP digit ${i + 1}`}
            className={`h-12 w-11 rounded-lg border bg-white text-center text-xl font-semibold text-slate-800 outline-none transition focus:ring-4 sm:h-14 sm:w-12 ${
              error
                ? "border-red-400 focus:border-red-500 focus:ring-red-100"
                : "border-slate-300 focus:border-indigo-500 focus:ring-indigo-100"
            }`}
          />
        ))}
      </div>
      {error && <p className="mt-2 text-sm text-red-500">{error}</p>}
    </div>
  );
}