import Link from "next/link";
import OziDocsSidebar from "@/components/site/OziDocsSidebar";
import { siteConfig } from "@/lib/site";

type TocItem = { id: string; label: string };

export default function DocsShell({
  section,
  title,
  description,
  eyebrow = "Documentation",
  toc = [],
  children,
}: {
  section: string;
  title: string;
  description: string;
  eyebrow?: string;
  toc?: TocItem[];
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto flex w-full max-w-[1440px]">
      <OziDocsSidebar section={section} />

      <div className="min-w-0 flex-1 px-5 py-10 lg:px-10 lg:py-12">
        <div className="mx-auto max-w-4xl">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs font-semibold text-indigo-600">
              {eyebrow} <span className="mx-2 text-slate-300">/</span>{" "}
              <span className="text-slate-500">{section}</span>
            </p>
            <a
              href={`${siteConfig.repository}/edit/master/README.md`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-slate-500 transition hover:text-indigo-600"
            >
              <i className="fas fa-pen mr-1.5" aria-hidden="true"></i>Improve this page
            </a>
          </div>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            {title}
          </h1>
          <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg">{description}</p>

          <article className="ozi-prose mt-10">{children}</article>

          <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6">
            <Link href="/" className="text-sm font-semibold text-slate-600 hover:text-indigo-600">
              <i className="fas fa-arrow-left mr-2" aria-hidden="true"></i>Back to oziScript
            </Link>
            <Link
              href="/releases"
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700"
            >
              See the latest release <i className="fas fa-arrow-right ml-2" aria-hidden="true"></i>
            </Link>
          </div>
        </div>
      </div>

      {toc.length > 0 && (
        <aside className="hidden w-56 flex-none border-l border-slate-200 xl:block">
          <div className="sticky top-16 max-h-[calc(100vh-4rem)] overflow-y-auto px-5 py-10 ozi-scrollbar">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              On this page
            </p>
            <ul className="mt-4 space-y-2.5">
              {toc.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="block text-sm text-slate-500 transition hover:text-indigo-600"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-bold text-slate-900">Need a hand?</p>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                Search the docs from the navbar or open an issue on GitHub.
              </p>
              <a
                href={siteConfig.issues}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex text-xs font-semibold text-indigo-600 hover:text-indigo-800"
              >
                Open an issue <i className="fas fa-arrow-up-right-from-square ml-1" aria-hidden="true"></i>
              </a>
            </div>
          </div>
        </aside>
      )}
    </div>
  );
}
