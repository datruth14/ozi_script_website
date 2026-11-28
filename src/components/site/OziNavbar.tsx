"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { mainNav, searchEntries, siteConfig } from "@/lib/site";

export default function OziNavbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [docsOpen, setDocsOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onPointerDown = (event: PointerEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setSearchOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSearchOpen(false);
        setDocsOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return searchEntries.slice(0, 5);
    return searchEntries
      .filter((entry) =>
        `${entry.title} ${entry.description} ${entry.section}`.toLowerCase().includes(needle),
      )
      .slice(0, 7);
  }, [query]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  const navClass = (href: string) =>
    `rounded-md px-3 py-2 text-sm font-medium transition ${
      isActive(href)
        ? "bg-indigo-50 text-indigo-700"
        : "text-slate-700 hover:bg-slate-100 hover:text-slate-950"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center gap-3 px-4 lg:px-8">
        <Link
          href="/"
          onClick={() => {
            setMobileOpen(false);
            setDocsOpen(false);
            setSearchOpen(false);
          }}
          className="flex flex-none items-center gap-2"
          aria-label="oziScript home"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-sky-500 to-indigo-600 text-white shadow-sm">
            <i className="fas fa-bolt text-sm" aria-hidden="true"></i>
          </span>
          <span className="text-lg font-extrabold tracking-tight text-slate-950">
            {siteConfig.brand}
          </span>
        </Link>

        <nav className="hidden flex-1 items-center gap-1 lg:flex" aria-label="Main navigation">
          <div className="relative">
            <button
              type="button"
              aria-expanded={docsOpen}
              aria-haspopup="true"
              onClick={() => setDocsOpen((open) => !open)}
              className={`${navClass("/docs")} inline-flex items-center gap-1`}
            >
              Docs
              <i
                className={`fas fa-chevron-down text-[10px] transition ${docsOpen ? "rotate-180" : ""}`}
                aria-hidden="true"
              ></i>
            </button>
            {docsOpen && (
              <div className="absolute left-0 top-11 w-56 rounded-xl border border-slate-200 bg-white p-2 shadow-xl shadow-slate-900/10">
                {mainNav[0].children?.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setDocsOpen(false)}
                    className="block rounded-lg px-3 py-2 text-sm text-slate-700 transition hover:bg-indigo-50 hover:text-indigo-700"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
          {mainNav.slice(1, 6).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setDocsOpen(false)}
              className={navClass(item.href)}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div ref={searchRef} className="relative ml-auto hidden md:block">
          <label className="sr-only" htmlFor="site-search">
            Search oziScript docs
          </label>
          <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-slate-500 focus-within:border-indigo-300 focus-within:bg-white">
            <i className="fas fa-magnifying-glass text-xs" aria-hidden="true"></i>
            <input
              id="site-search"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setSearchOpen(true);
              }}
              onFocus={() => setSearchOpen(true)}
              onKeyDown={(event) => {
                if (event.key === "Enter" && results[0]) {
                  event.preventDefault();
                  router.push(results[0].href);
                  setSearchOpen(false);
                }
              }}
              placeholder="Search"
              className="w-36 bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400 xl:w-48"
            />
            <kbd className="hidden rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[10px] text-slate-400 xl:inline">
              /
            </kbd>
          </div>
          {searchOpen && (
            <div className="absolute right-0 top-11 w-80 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl shadow-slate-900/10">
              <p className="border-b border-slate-100 px-4 py-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                {query.trim() ? "Search results" : "Popular pages"}
              </p>
              {results.length ? (
                <ul className="max-h-80 overflow-y-auto py-1">
                  {results.map((entry) => (
                    <li key={entry.href}>
                      <Link
                        href={entry.href}
                        onClick={() => setSearchOpen(false)}
                        className="block px-4 py-2.5 transition hover:bg-indigo-50"
                      >
                        <span className="block text-sm font-semibold text-slate-900">
                          {entry.title}
                        </span>
                        <span className="mt-0.5 block text-xs text-slate-500">
                          {entry.description}
                        </span>
                        <span className="mt-1 block text-[10px] font-bold uppercase tracking-wide text-indigo-500">
                          {entry.section}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="px-4 py-4 text-sm text-slate-500">No pages found. Try “widget”.</p>
              )}
            </div>
          )}
        </div>

        <a
          href={siteConfig.repository}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 md:inline-flex md:items-center md:gap-2"
        >
          <i className="fab fa-github" aria-hidden="true"></i>
          <span className="hidden xl:inline">GitHub</span>
        </a>

        <button
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((open) => !open)}
          className="ml-auto inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-700 transition hover:bg-slate-100 md:hidden"
        >
          <i className={mobileOpen ? "fas fa-xmark" : "fas fa-bars"} aria-hidden="true"></i>
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-3 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {mainNav.map((item) => (
              <div key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`block rounded-lg px-3 py-2 text-sm font-semibold ${
                    isActive(item.href)
                      ? "bg-indigo-50 text-indigo-700"
                      : "text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  {item.label}
                </Link>
                {item.children && (
                  <div className="ml-4 border-l border-slate-200 py-1 pl-3">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        onClick={() => setMobileOpen(false)}
                        className="block rounded-lg px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-50 hover:text-indigo-700"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <a
              href={siteConfig.repository}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-1 block rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white"
            >
              <i className="fab fa-github mr-2" aria-hidden="true"></i>View on GitHub
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
