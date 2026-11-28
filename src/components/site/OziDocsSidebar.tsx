"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { docsGroups } from "@/lib/site";

export default function OziDocsSidebar({ section }: { section: string }) {
  const pathname = usePathname();
  const groups = docsGroups[section] ?? docsGroups.docs;

  return (
    <aside className="hidden w-60 flex-none border-r border-slate-200 bg-white lg:block">
      <div className="sticky top-16 max-h-[calc(100vh-4rem)] overflow-y-auto px-4 py-8 ozi-scrollbar">
        <p className="px-3 text-[11px] font-bold uppercase tracking-wider text-slate-400">
          {section === "docs" ? "Documentation" : section}
        </p>
        <nav className="mt-4 space-y-6" aria-label="Documentation navigation">
          {groups.map((group) => (
            <div key={group.title}>
              <p className="px-3 text-xs font-bold text-slate-900">{group.title}</p>
              <ul className="mt-2 space-y-1">
                {group.items.map((item) => {
                  const base = item.href.split("#")[0];
                  const active = base === pathname;
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className={`block rounded-md px-3 py-1.5 text-sm transition ${
                          active
                            ? "border-l-2 border-indigo-600 bg-indigo-50 font-semibold text-indigo-700"
                            : "border-l-2 border-transparent text-slate-600 hover:border-slate-300 hover:text-slate-950"
                        }`}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
      </div>
    </aside>
  );
}
