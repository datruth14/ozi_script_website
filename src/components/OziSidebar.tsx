"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { oziConfig } from "@/lib/ozi";

const links = [
  {
    text: "Dashboard",
    href: "/dashboard",
    icon: "fas fa-gauge-high w-5 text-center",
  },
  { text: "Home", href: "/", icon: "fas fa-home w-5 text-center" },
  {
    text: "Updates",
    href: "/updates",
    icon: "fas fa-clock-rotate-left w-5 text-center",
  },
  { text: "Widgets", href: "/widget", icon: "fas fa-box-open w-5 text-center" },
  { text: "API /ping", href: "/api/ping", icon: "fas fa-database w-5 text-center" },
];

export default function OziSidebar({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [close]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <div className="flex min-h-screen bg-slate-100">
      <aside
        id="ozi-sidebar"
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col bg-slate-900 text-slate-300 transition-transform duration-200 ${
          open ? "" : "-translate-x-full"
        } lg:translate-x-0`}
      >
        <div className="flex items-center justify-between border-b border-slate-800 px-5 py-4">
          <Link href="/" className="font-extrabold tracking-tight text-white">
            <i className="fas fa-bolt mr-1"></i>
            {oziConfig.brand}
          </Link>
          <button
            type="button"
            aria-label="Close menu"
            onClick={close}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-800 hover:text-white lg:hidden"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
          {links.map((link) => {
            const isActive = pathname === link.href;
            const linkClass = isActive
              ? "bg-indigo-600 text-white"
              : "text-slate-400 hover:bg-slate-800 hover:text-white";
            return (
              <Link
                key={link.href + link.text}
                href={link.href}
                onClick={close}
                className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${linkClass}`}
              >
                <i className={link.icon}></i>
                {link.text}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-slate-800 px-5 py-3 text-xs text-slate-500">
          <i className="fas fa-bolt mr-1"></i>
          {oziConfig.brand} &middot; v{oziConfig.version}
        </div>
      </aside>

      <div
        id="ozi-sidebar-backdrop"
        onClick={close}
        className={`fixed inset-0 z-30 bg-slate-900/50 lg:hidden ${open ? "" : "hidden"}`}
      ></div>

      <main className="relative z-0 min-w-0 flex-1 lg:pl-64">
        <div className="sticky top-0 z-20 flex items-center gap-3 border-b border-slate-200 bg-white/80 px-4 py-3 backdrop-blur lg:hidden">
          <button
            type="button"
            aria-label="Open menu"
            onClick={() => setOpen(true)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-700 transition hover:bg-slate-100"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <span className="font-semibold text-slate-900">
            <i className="fas fa-bolt mr-1"></i>
            {oziConfig.brand}
          </span>
        </div>

        <div className="mx-auto max-w-5xl px-4 py-8">{children}</div>
      </main>
    </div>
  );
}
