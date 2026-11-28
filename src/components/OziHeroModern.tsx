import Link from "next/link";
import { oziConfig } from "@/lib/ozi";

export default function OziHeroModern({
  title = "Welcome to oziScript",
  desc = "You are looking at the sample landing page.",
  cta = "Start Building",
  img = "/icons/android-chrome-192x192.png",
  ctaHref,
  docsHref = "https://github.com/datruth14/oziScript#readme",
}: {
  title?: string;
  desc?: string;
  cta?: string;
  img?: string;
  ctaHref?: string;
  docsHref?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-gradient-to-br from-sky-200/50 to-indigo-100/60 blur-3xl"
      ></div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-24 h-80 w-80 rounded-full bg-gradient-to-br from-indigo-100/60 to-transparent blur-3xl"
      ></div>

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-4 py-20 sm:py-24 md:grid-cols-2">
        <div className="ozi-fade-up text-center md:text-left">
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-500 shadow-sm">
            <span className="flex h-2 w-2">
              <span className="absolute inline-flex h-2 w-2 animate-ping rounded-full bg-sky-400 opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-sky-500"></span>
            </span>
            {oziConfig.name}
          </span>
          <h1 className="mb-5 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            <span className="bg-gradient-to-r from-sky-600 via-blue-600 to-indigo-600 bg-clip-text text-transparent">
              {title}
            </span>
          </h1>
          <p className="mb-8 text-lg leading-relaxed text-slate-600">{desc}</p>
          <div className="flex flex-wrap justify-center gap-3 md:justify-start">
            {ctaHref ? (
              <Link
                href={ctaHref}
                className="inline-flex items-center rounded-xl bg-gradient-to-r from-sky-600 via-blue-600 to-indigo-600 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:brightness-110"
              >
                {cta}
              </Link>
            ) : (
              <button
                type="button"
                className="rounded-xl bg-gradient-to-r from-sky-600 via-blue-600 to-indigo-600 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:brightness-110"
              >
                {cta}
              </button>
            )}
            <a
              href={docsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-xl border border-slate-200 bg-white px-7 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-slate-300 hover:shadow-md"
            >
              Documentation
            </a>
          </div>
        </div>

        <div className="ozi-fade-up relative hidden md:block">
          <div className="relative mx-auto w-72">
            <div className="rounded-[2.5rem] border-[10px] border-slate-900 bg-slate-900 shadow-2xl shadow-slate-900/25">
              <div className="overflow-hidden rounded-[1.75rem] bg-white">
                <div className="flex items-center justify-between bg-gradient-to-r from-sky-600 to-indigo-600 px-5 py-3.5 text-white">
                  <i className="fas fa-bolt text-xs"></i>
                  <span className="text-xs font-semibold">{oziConfig.name}</span>
                  <i className="fas fa-bell text-xs"></i>
                </div>
                <div className="space-y-3 p-4">
                  <div className="rounded-2xl bg-gradient-to-br from-sky-500 to-indigo-600 p-4 text-white">
                    <p className="text-[10px] font-semibold uppercase tracking-wider opacity-80">
                      Welcome back
                    </p>
                    <p className="mt-1 text-sm font-bold">Your dashboard is ready</p>
                  </div>
                  <div className="rounded-2xl bg-slate-50 p-3 ring-1 ring-slate-100">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={img} alt="app icon" className="h-8 w-8 rounded-xl" />
                    <p className="mt-2 text-xs font-semibold text-slate-800">{oziConfig.name}</p>
                    <div className="mt-2 h-1.5 w-3/4 rounded-full bg-slate-200">
                      <div className="h-1.5 w-2/3 rounded-full bg-gradient-to-r from-sky-500 to-indigo-500"></div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 rounded-2xl bg-white p-3 ring-1 ring-slate-100">
                    <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-sky-400 to-indigo-500"></div>
                    <div className="flex-1 space-y-1.5">
                      <div className="h-2 w-3/4 rounded-full bg-slate-200"></div>
                      <div className="h-2 w-1/2 rounded-full bg-slate-100"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute -right-4 top-16 w-40 rounded-2xl bg-white p-4 text-center shadow-xl shadow-slate-900/10 ring-1 ring-slate-100">
            <p className="text-xs font-medium text-slate-400">Screens</p>
            <p className="text-2xl font-extrabold text-slate-900">4</p>
            <div className="mt-2 h-1.5 rounded-full bg-slate-100">
              <div className="h-1.5 w-4/5 rounded-full bg-gradient-to-r from-sky-500 to-indigo-500"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
