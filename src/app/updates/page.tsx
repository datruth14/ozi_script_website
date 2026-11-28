import type { Metadata } from "next";
import Link from "next/link";
import { ReleaseChangelog, ReleaseHighlights } from "@/components/ReleaseUpdates";
import { releaseSnapshot } from "@/lib/updates";

export const metadata: Metadata = {
  title: "Latest updates",
  description:
    "What changed in the latest oziScript framework build: large-app services, security, one database, CI coverage and production release checks.",
};

export default function UpdatesPage() {
  return (
    <>
      <section className="border-b border-slate-200 bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-white">
        <div className="mx-auto max-w-[1440px] px-5 py-16 lg:px-8 lg:py-20">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-indigo-300">
            Documentation / Updates
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl">
            What&apos;s new in oziScript
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-300">
            The latest framework build is large-app ready without changing the simple widget
            workflow. Snapshot {releaseSnapshot.date} · commit{" "}
            <code className="text-indigo-300">{releaseSnapshot.commit}</code>.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-bold text-slate-900 transition hover:bg-blue-50"
            >
              <i className="fas fa-arrow-left text-xs" aria-hidden="true"></i> Back to the tour
            </Link>
            <Link
              href="/releases"
              className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Release process
            </Link>
          </div>
        </div>
      </section>

      <ReleaseHighlights />
      <ReleaseChangelog />
    </>
  );
}
