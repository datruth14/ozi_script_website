import Link from "next/link";
import { releaseSnapshot } from "@/lib/updates";

function externalProps(href: string) {
  return { href, target: "_blank", rel: "noopener noreferrer" };
}

export function ReleaseHighlights() {
  return (
    <section id="updates" className="border-y border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-indigo-700">
              <i className="fas fa-bolt"></i> Latest &middot; {releaseSnapshot.date}
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Fresh from the GitHub-connected build
            </h2>
            <p className="mt-3 max-w-2xl text-slate-500">
              The framework you know, now ready for larger apps. Here is what changed in{" "}
              <a
                {...externalProps(releaseSnapshot.links.commit)}
                className="font-semibold text-indigo-600 hover:text-indigo-800"
              >
                {releaseSnapshot.commit}
              </a>{" "}
              and the commits before it.
            </p>
          </div>
          <Link
            href="/updates"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-indigo-300 hover:text-indigo-700"
          >
            Full updates <i className="fas fa-arrow-right"></i>
          </Link>
        </div>

        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <a
            {...externalProps(releaseSnapshot.links.workflow)}
            className="rounded-2xl border border-emerald-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              CI status
            </span>
            <strong className="mt-2 block text-2xl font-extrabold text-emerald-600">Green</strong>
            <span className="mt-1 block text-xs text-slate-500">
              on {releaseSnapshot.commit}
            </span>
          </a>
          <a
            {...externalProps(releaseSnapshot.links.workflow)}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Coverage
            </span>
            <strong className="mt-2 block text-2xl font-extrabold text-indigo-600">
              {releaseSnapshot.coverage}
            </strong>
            <span className="mt-1 block text-xs text-slate-500">80% CI gate</span>
          </a>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Tests
            </span>
            <strong className="mt-2 block text-2xl font-extrabold text-slate-900">
              {releaseSnapshot.tests} / {releaseSnapshot.assertions}
            </strong>
            <span className="mt-1 block text-xs text-slate-500">tests / assertions</span>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Defaults
            </span>
            <strong className="mt-2 block text-2xl font-extrabold text-slate-900">1 DB</strong>
            <span className="mt-1 block text-xs text-slate-500">
              database.sql &amp; CSRF on
            </span>
          </div>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {releaseSnapshot.changes.slice(0, 3).map((change) => (
            <article
              key={change.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                  <i className={change.icon}></i>
                </span>
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                  {change.label}
                </span>
              </div>
              <h3 className="mt-4 text-lg font-bold text-slate-900">{change.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-500">{change.body}</p>
            </article>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            href="/updates"
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
          >
            Read all updates <i className="fas fa-arrow-right"></i>
          </Link>
          <a
            {...externalProps(releaseSnapshot.links.compare)}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
          >
            <i className="fas fa-code-branch"></i> Review the commits
          </a>
        </div>
      </div>
    </section>
  );
}

export function ReleaseChangelog() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
            Changelog
          </span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900">
            Everything in this build
          </h2>
          <p className="mt-3 text-slate-500">
            These changes are live on the GitHub-connected deployment. Follow a link to see the
            exact code and usage notes in the repository.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {releaseSnapshot.changes.map((change, index) => (
            <article
              key={change.title}
              className="flex flex-col rounded-3xl border border-slate-200/80 bg-white p-6 shadow-md shadow-slate-900/5 transition hover:-translate-y-1 hover:shadow-xl sm:p-7"
            >
              <div className="flex items-center gap-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 to-indigo-600 text-white shadow-sm">
                  <i className={change.icon}></i>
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

              <h3 className="mt-5 text-xl font-bold text-slate-900">{change.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-500">{change.body}</p>

              <a
                {...externalProps(change.href)}
                className="mt-5 inline-flex items-center gap-2 self-start text-sm font-semibold text-indigo-600 transition hover:text-indigo-800"
              >
                {change.link} <i className="fas fa-arrow-up-right-from-square text-xs"></i>
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-20">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-emerald-200 bg-emerald-50/70 p-7 sm:p-9">
            <h3 className="text-xl font-bold text-emerald-900">
              <i className="fas fa-circle-check mr-2"></i>Verified automatically
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-emerald-900/80">
              <li>
                <i className="fas fa-check mr-2 text-emerald-600"></i>PHP lint and helper smoke
                tests on every push
              </li>
              <li>
                <i className="fas fa-check mr-2 text-emerald-600"></i>PHPUnit against in-memory
                SQLite in CI
              </li>
              <li>
                <i className="fas fa-check mr-2 text-emerald-600"></i>80% coverage gate and HTTP
                route smoke test
              </li>
              <li>
                <i className="fas fa-check mr-2 text-emerald-600"></i>CSRF rejection and
                rate-limit checks
              </li>
            </ul>
            <a
              {...externalProps(releaseSnapshot.links.workflow)}
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
            >
              Open CI workflow <i className="fas fa-arrow-right"></i>
            </a>
          </div>

          <div className="rounded-3xl border border-amber-200 bg-amber-50/70 p-7 sm:p-9">
            <h3 className="text-xl font-bold text-amber-900">
              <i className="fas fa-clipboard-check mr-2"></i>Still a human release gate
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-amber-900/80">
              Native builds get a tools/config pre-flight automatically, but physical-device
              sign-off cannot be automated. Check the release checklist before tagging a
              production release.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                {...externalProps(releaseSnapshot.links.releaseNotes)}
                className="inline-flex items-center gap-2 rounded-xl bg-amber-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-amber-700"
              >
                Release checklist <i className="fas fa-arrow-right"></i>
              </a>
              <a
                {...externalProps(releaseSnapshot.links.deviceValidation)}
                className="inline-flex items-center gap-2 rounded-xl border border-amber-300 bg-white px-5 py-2.5 text-sm font-semibold text-amber-800 transition hover:bg-amber-100"
              >
                Device validation
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-3 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
          >
            <i className="fas fa-arrow-left"></i> Back to the framework tour
          </Link>
          <a
            {...externalProps(releaseSnapshot.links.repository)}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
          >
            <i className="fab fa-github"></i> View on GitHub
          </a>
        </div>
      </section>
    </>
  );
}
