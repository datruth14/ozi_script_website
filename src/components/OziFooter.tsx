import Link from "next/link";
import { siteConfig } from "@/lib/site";

const columns = [
  {
    title: "Develop",
    links: [
      { label: "Documentation", href: "/docs" },
      { label: "Components", href: "/components" },
      { label: "APIs", href: "/apis" },
      { label: "Architecture", href: "/architecture" },
    ],
  },
  {
    title: "Participate",
    links: [
      { label: "Contributing", href: "/contributing" },
      { label: "Community", href: "/community" },
      { label: "Issues", href: siteConfig.issues, external: true },
      { label: "Releases", href: "/releases" },
    ],
  },
  {
    title: "Find us",
    links: [
      { label: "GitHub", href: siteConfig.repository, external: true },
      { label: "oziDependencies", href: siteConfig.dependencies, external: true },
      { label: "CI workflow", href: siteConfig.ci, external: true },
      { label: "Updates", href: "/updates" },
    ],
  },
  {
    title: "Explore more",
    links: [
      { label: "Showcase", href: "/showcase" },
      { label: "Blog", href: "/blog" },
      { label: "Widget catalog", href: "/components#catalog" },
      { label: "CLI guide", href: "/docs#cli" },
    ],
  },
];

export default function OziFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-[1440px] px-5 py-12 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div>
            <Link href="/" className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-sky-500 to-indigo-600 text-white">
                <i className="fas fa-bolt text-sm" aria-hidden="true"></i>
              </span>
              <span className="text-lg font-extrabold tracking-tight text-slate-950">
                {siteConfig.brand}
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-6 text-slate-500">
              {siteConfig.description}. PHP cores, dependency widgets and one familiar workflow.
            </p>
            <div className="mt-5 flex gap-3">
              <a
                href={siteConfig.repository}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="oziScript on GitHub"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition hover:border-indigo-300 hover:text-indigo-600"
              >
                <i className="fab fa-github" aria-hidden="true"></i>
              </a>
              <a
                href={siteConfig.ci}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="oziScript CI workflow"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition hover:border-indigo-300 hover:text-indigo-600"
              >
                <i className="fas fa-circle-check" aria-hidden="true"></i>
              </a>
            </div>
          </div>

          {columns.map((column) => (
            <div key={column.title}>
              <p className="text-sm font-bold text-slate-900">{column.title}</p>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.href + link.label}>
                    {link.external ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-slate-500 transition hover:text-indigo-600"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="text-sm text-slate-500 transition hover:text-indigo-600"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-slate-200 pt-6 text-xs text-slate-600 sm:flex-row sm:items-center">
          <p>
            &copy; {year} oziScript Framework · Built with oziDependency widgets and PHP cores.
          </p>
          <p>
            Version {siteConfig.version} ·{" "}
            <a
              href={siteConfig.releaseChecklist}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-indigo-600"
            >
              Release checklist
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
