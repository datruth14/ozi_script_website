import Link from "next/link";
import { releaseSnapshot } from "@/lib/updates";
import { siteConfig } from "@/lib/site";

function externalProps(href: string) {
  return { href, target: "_blank", rel: "noopener noreferrer" };
}

const stats = [
  { label: "CI status", value: "Green", note: `on ${releaseSnapshot.commit}` },
  { label: "Coverage", value: releaseSnapshot.coverage, note: "80% CI gate" },
  {
    label: "Tests",
    value: `${releaseSnapshot.tests} / ${releaseSnapshot.assertions}`,
    note: "tests / assertions",
  },
  { label: "Defaults", value: "1 DB", note: "database.sql · CSRF on" },
];

export function ReleaseHighlights() {
  return (
    <section id="updates" className="border-y border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-[1440px] px-5 py-16 lg:px-8 lg:py-20">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-indigo-700">
              <i className="fas fa-bolt" aria-hidden="true"></i> Latest · {releaseSnapshot.date}
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
              Fresh from the GitHub-connected build
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              The framework you know, now ready for larger apps. Here is what changed in{" "}
              <a {...externalProps(releaseSnapshot.links.commit)} className="font-semibold text-indigo-600 hover:text-indigo-800">
                {releaseSnapshot.commit}
              </a>{" "}
              and the commits before it.
            </p>
          </div>
          <Link
            href="/updates"
            className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-indigo-300 hover:text-indigo-700"
          >
            Full updates <i className="fas fa-arrow-right text-xs" aria-hidden="true"></i>
          </Link>
        </div>

        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                {stat.label}
              </span>
              <strong className="mt-2 block text-2xl font-extrabold text-slate-950">
                {stat.value}
              </strong>
              <span className="mt-1 block text-xs text-slate-500">{stat.note}</span>
            </div>
          ))}
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {releaseSnapshot.changes.slice(0, 3).map((change) => (
            <article key={change.title} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                  <i className={change.icon} aria-hidden="true"></i>
                </span>
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                  {change.label}
                </span>
              </div>
              <h3 className="mt-4 text-lg font-bold text-slate-950">{change.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{change.body}</p>
            </article>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            href="/updates"
            className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
          >
            Read all updates <i className="fas fa-arrow-right text-xs" aria-hidden="true"></i>
          </Link>
          <a
            {...externalProps(releaseSnapshot.links.compare)}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
          >
            <i className="fas fa-code-branch" aria-hidden="true"></i> Review the commits
          </a>
        </div>
      </div>
    </section>
  );
}

export function ReleaseChangelog() {
  return (
    <>
      <section className="mx-auto max-w-[1440px] px-5 py-16 lg:px-8 lg:py-20">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
            Changelog
          </span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950">
            Everything in this build
          </h2>
          <p className="mt-4 leading-7 text-slate-600">
            These changes are live on the GitHub-connected deployment. Follow a link to see the
            exact code and usage notes in the repository.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {releaseSnapshot.changes.map((change, index) => (
            <article
              key={change.title}
              className="flex flex-col rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-indigo-600 text-white">
                  <i className={change.icon} aria-hidden="true"></i>
                </span>
                <div>
                  <span className="block text-xs font-bold uppercase tracking-wider text-indigo-600">
                    {change.label}
                  </span>
                  <span className="block text-xs text-slate-400">
                    Update {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
              </div>
              <h3 className="mt-5 text-xl font-bold text-slate-950">{change.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">{change.body}</p>
              <a
                {...externalProps(change.href)}
                className="mt-5 inline-flex items-center gap-2 self-start text-sm font-semibold text-indigo-600 transition hover:text-indigo-800"
              >
                {change.link} <i className="fas fa-arrow-up-right-from-square text-xs" aria-hidden="true"></i>
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 pb-20 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-8">
            <h3 className="text-xl font-bold text-emerald-950">
              <i className="fas fa-circle-check mr-2 text-emerald-600" aria-hidden="true"></i>
              Verified automatically
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-emerald-900/80">
              <li><i className="fas fa-check mr-2 text-emerald-600" aria-hidden="true"></i>PHP lint and helper smoke tests on every push</li>
              <li><i className="fas fa-check mr-2 text-emerald-600" aria-hidden="true"></i>PHPUnit against in-memory SQLite in CI</li>
              <li><i className="fas fa-check mr-2 text-emerald-600" aria-hidden="true"></i>80% coverage gate and HTTP route smoke test</li>
              <li><i className="fas fa-check mr-2 text-emerald-600" aria-hidden="true"></i>CSRF rejection and rate-limit checks</li>
            </ul>
            <a
              {...externalProps(releaseSnapshot.links.workflow)}
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
            >
              Open CI workflow <i className="fas fa-arrow-right text-xs" aria-hidden="true"></i>
            </a>
          </div>

          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-8">
            <h3 className="text-xl font-bold text-amber-950">
              <i className="fas fa-clipboard-check mr-2 text-amber-600" aria-hidden="true"></i>
              Still a human release gate
            </h3>
            <p className="mt-4 text-sm leading-6 text-amber-900/80">
              Native builds get a tools/config pre-flight automatically, but physical-device
              sign-off cannot be automated. Check the release checklist before tagging a production
              release.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                {...externalProps(siteConfig.releaseChecklist)}
                className="inline-flex items-center gap-2 rounded-lg bg-amber-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-amber-700"
              >
                Release checklist <i className="fas fa-arrow-right text-xs" aria-hidden="true"></i>
              </a>
              <a
                {...externalProps(siteConfig.nativeValidation)}
                className="inline-flex items-center gap-2 rounded-lg border border-amber-300 bg-white px-5 py-2.5 text-sm font-semibold text-amber-800 transition hover:bg-amber-100"
              >
                Device validation
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
