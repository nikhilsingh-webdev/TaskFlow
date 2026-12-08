const colors = [
  "bg-indigo-100 text-indigo-700",
  "bg-emerald-100 text-emerald-700",
  "bg-amber-100 text-amber-700",
  "bg-rose-100 text-rose-700",
  "bg-sky-100 text-sky-700",
];

// Photo ki jagah naam ke initials
export default function Avatar({ name, size = "h-8 w-8", text = "text-xs" }) {
  const initials = name.split(" ").map((n) => n[0]).join("").slice(0, 2);
  const color = colors[name.length % colors.length];
  return (
    <span className={`grid shrink-0 place-items-center rounded-full font-semibold ring-2 ring-white ${size} ${text} ${color}`}>
      {initials}
    </span>
  );
}
