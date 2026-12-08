import Logo from "./Logo";
import { footerColumns, socials } from "../../Data/landingData";

export default function Footer() {
  return (
    <footer className="border-t border-slate-100 bg-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 md:grid-cols-[2fr_1fr_1fr_1fr]">
        <div>
          <Logo size="text-lg" />
          <p className="mt-3 text-sm text-slate-500">Organize. Collaborate. Get things done.</p>
          <div className="mt-4 flex gap-3">
            {socials.map(({ name, icon: Icon, href }) => (
              <a
                key={name}
                href={href}
                aria-label={name}
                className="grid h-8 w-8 place-items-center rounded-full bg-slate-100 text-slate-600 hover:bg-indigo-100 hover:text-indigo-600"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        {footerColumns.map((col) => (
          <div key={col.title}>
            <h4 className="mb-3 text-sm font-semibold text-slate-900">{col.title}</h4>
            <ul className="space-y-2 text-sm text-slate-500">
              {col.links.map((l) => (
                <li key={l}><a href="#" className="hover:text-indigo-600">{l}</a></li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <p className="border-t border-slate-100 py-5 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} TaskFlow. All rights reserved.
      </p>
    </footer>
  );
}
