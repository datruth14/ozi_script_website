import Link from "next/link";
import { siteConfig } from "@/lib/site";

/** React port of the oziDependencies fab() widget. */
export default function OziFloatingAction() {
  return (
    <div className="fixed bottom-5 right-5 z-40 flex items-center gap-2 md:bottom-7 md:right-7">
      <Link
        href="/docs#quickstart"
        className="hidden rounded-full border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 shadow-lg shadow-slate-900/10 transition hover:border-indigo-300 hover:text-indigo-600 sm:inline-flex sm:items-center sm:gap-2"
      >
        <i className="fas fa-rocket text-indigo-600" aria-hidden="true"></i>
        Get started
      </Link>
      <a
        href={siteConfig.repository}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Open oziScript on GitHub"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0C5ED7] text-white shadow-lg shadow-blue-700/30 transition hover:-translate-y-0.5 hover:bg-blue-700"
      >
        <i className="fab fa-github text-lg" aria-hidden="true"></i>
      </a>
    </div>
  );
}
